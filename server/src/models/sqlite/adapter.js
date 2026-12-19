const crypto = require('crypto');

const generateObjectId = () => crypto.randomBytes(12).toString('hex');

const getNestedValue = (obj, path) => {
  if (!obj || !path) return undefined;
  if (Object.prototype.hasOwnProperty.call(obj, path)) return obj[path];
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length; i++) {
    if (cur == null) return undefined;
    const part = parts[i];
    if (Array.isArray(cur)) {
      const rest = parts.slice(i).join('.');
      return cur.map(item => getNestedValue(item, rest));
    }
    cur = cur[part];
  }
  return cur;
};

const setNestedValue = (obj, path, value) => {
  const parts = path.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i];
    if (cur[key] == null || typeof cur[key] !== 'object') {
      cur[key] = {};
    } else {
      cur[key] = Array.isArray(cur[key]) ? [...cur[key]] : { ...cur[key] };
    }
    cur = cur[key];
  }
  cur[parts[parts.length - 1]] = value;
};

const normalizeId = (val) => (val == null ? val : String(val));

const matchValue = (actual, expected) => {
  if (expected && typeof expected === 'object' && !(expected instanceof Date) && !(expected instanceof RegExp) && !Array.isArray(expected)) {
    const ops = Object.keys(expected);
    if (ops.some(k => k.startsWith('$'))) {
      if ('$in' in expected) {
        const list = (expected.$in || []).map(normalizeId);
        if (Array.isArray(actual)) {
          return actual.some(v => list.includes(normalizeId(v)));
        }
        return list.includes(normalizeId(actual));
      }
      if ('$nin' in expected) {
        const list = (expected.$nin || []).map(normalizeId);
        if (Array.isArray(actual)) {
          return !actual.some(v => list.includes(normalizeId(v)));
        }
        return !list.includes(normalizeId(actual));
      }
      if ('$ne' in expected) {
        return normalizeId(actual) !== normalizeId(expected.$ne);
      }
      if ('$gt' in expected && !(actual > expected.$gt)) return false;
      if ('$gte' in expected && !(actual >= expected.$gte)) return false;
      if ('$lt' in expected && !(actual < expected.$lt)) return false;
      if ('$lte' in expected && !(actual <= expected.$lte)) return false;
      if ('$regex' in expected) {
        const re = expected.$regex instanceof RegExp
          ? expected.$regex
          : new RegExp(expected.$regex, expected.$options || '');
        return re.test(String(actual ?? ''));
      }
      return true;
    }
  }

  if (expected instanceof RegExp) {
    return expected.test(String(actual ?? ''));
  }

  if (Array.isArray(actual)) {
    return actual.some(item => matchValue(item, expected));
  }

  if (expected === null || expected === undefined) {
    return actual === null || actual === undefined;
  }

  return String(actual) === String(expected) || actual === expected;
};

const matchesFilter = (doc, filter) => {
  if (!filter || Object.keys(filter).length === 0) return true;
  for (const [key, val] of Object.entries(filter)) {
    if (key === '$or') {
      if (!Array.isArray(val) || !val.some(sub => matchesFilter(doc, sub))) return false;
      continue;
    }
    if (key === '$and') {
      if (!Array.isArray(val) || !val.every(sub => matchesFilter(doc, sub))) return false;
      continue;
    }
    const lookupKey = key === '_id' ? 'id' : key;
    const actual = getNestedValue(doc, lookupKey);
    if (!matchValue(actual, val)) return false;
  }
  return true;
};

const applySort = (docs, sortSpec) => {
  if (!sortSpec) return docs;
  const entries = [];
  if (typeof sortSpec === 'string') {
    for (const part of sortSpec.trim().split(/\s+/)) {
      if (!part) continue;
      if (part.startsWith('-')) entries.push([part.slice(1), -1]);
      else entries.push([part, 1]);
    }
  } else if (typeof sortSpec === 'object') {
    for (const [k, v] of Object.entries(sortSpec)) {
      entries.push([k, v === -1 || v === 'desc' ? -1 : 1]);
    }
  }
  if (entries.length === 0) return docs;

  return [...docs].sort((a, b) => {
    for (const [field, dir] of entries) {
      const key = field === '_id' ? 'id' : field;
      const av = getNestedValue(a, key);
      const bv = getNestedValue(b, key);
      if (av === bv) continue;
      if (av == null) return 1 * dir;
      if (bv == null) return -1 * dir;
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
    }
    return 0;
  });
};

const toPlainRecord = (row) => {
  if (!row) return null;
  const plain = typeof row.get === 'function' ? row.get({ plain: true }) : { ...row };
  plain._id = plain.id;
  return plain;
};

const wrapDocument = (SeqModel, row) => {
  if (!row) return null;
  const plain = toPlainRecord(row);

  const doc = {
    ...plain,
    _id: plain.id,
    id: plain.id,
    toObject() {
      const out = { ...this };
      delete out.save;
      delete out.toObject;
      delete out.toJSON;
      return out;
    },
    toJSON() {
      return this.toObject();
    },
    async save() {
      const data = this.toObject();
      delete data._id;
      const id = data.id || generateObjectId();
      data.id = id;
      const [instance, created] = await SeqModel.upsert(data, { returning: true });
      const updated = toPlainRecord(instance || (await SeqModel.findByPk(id)));
      Object.assign(this, updated);
      this._id = updated.id;
      this.id = updated.id;
      return this;
    },
  };
  return doc;
};

const applyUpdateOps = (current, update) => {
  const next = { ...current };
  const applyAssigns = (obj) => {
    for (const [k, v] of Object.entries(obj)) {
      if (k === '_id' || k === 'id') continue;
      if (k.includes('.')) {
        setNestedValue(next, k, v);
      } else {
        next[k] = v;
      }
    }
  };

  if (update.$set) applyAssigns(update.$set);
  if (update.$push) {
    for (const [k, v] of Object.entries(update.$push)) {
      const arr = Array.isArray(getNestedValue(next, k)) ? [...getNestedValue(next, k)] : [];
      if (v && typeof v === 'object' && Array.isArray(v.$each)) {
        arr.push(...v.$each);
      } else {
        arr.push(v);
      }
      setNestedValue(next, k, arr);
    }
  }
  if (update.$pull) {
    for (const [k, v] of Object.entries(update.$pull)) {
      const arr = Array.isArray(getNestedValue(next, k)) ? getNestedValue(next, k) : [];
      setNestedValue(next, k, arr.filter(item => !matchValue(item, v)));
    }
  }
  if (update.$inc) {
    for (const [k, v] of Object.entries(update.$inc)) {
      const cur = Number(getNestedValue(next, k) || 0);
      setNestedValue(next, k, cur + Number(v));
    }
  }

  const plainKeys = {};
  for (const [k, v] of Object.entries(update)) {
    if (!k.startsWith('$')) plainKeys[k] = v;
  }
  applyAssigns(plainKeys);
  return next;
};

const buildSqlWhere = (SeqModel, filter) => {
  if (!filter || typeof filter !== 'object') return {};
  const where = {};
  const attrs = SeqModel.rawAttributes || {};
  for (const [k, v] of Object.entries(filter)) {
    if (k.startsWith('$') || k.includes('.')) continue;
    const col = k === '_id' ? 'id' : k;
    if (!attrs[col]) continue;
    // Only push down scalar equality on non-JSON columns
    const typeKey = attrs[col].type?.key;
    if (typeKey === 'JSON') continue;
    if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
      where[col] = col === 'id' && v != null ? String(v) : v;
    }
  }
  return where;
};

function createSQLiteModel(SeqModel) {
  function Model(data = {}) {
    const id = data._id ? String(data._id) : data.id ? String(data.id) : generateObjectId();
    const instance = SeqModel.build({ ...data, id });
    return wrapDocument(SeqModel, instance);
  }

  Model._seq = SeqModel;

  Model.find = (filter = {}) => {
    let sortSpec = null;
    let skipCount = 0;
    let limitCount = null;
    let isLean = false;

    const query = {
      sort(s) { sortSpec = s; return query; },
      skip(n) { skipCount = Number(n) || 0; return query; },
      limit(n) { limitCount = Number(n); return query; },
      select() { return query; },
      populate() { return query; },
      lean() { isLean = true; return query; },
      async exec() {
        const where = buildSqlWhere(SeqModel, filter);
        const rows = await SeqModel.findAll({ where });
        let docs = rows.map(toPlainRecord).filter(d => matchesFilter(d, filter));
        if (sortSpec) docs = applySort(docs, sortSpec);
        if (skipCount > 0) docs = docs.slice(skipCount);
        if (limitCount != null && limitCount >= 0) docs = docs.slice(0, limitCount);
        return isLean ? docs : docs.map(d => wrapDocument(SeqModel, d));
      },
      then(resolve, reject) {
        return query.exec().then(resolve, reject);
      },
      catch(reject) {
        return query.exec().catch(reject);
      },
    };
    return query;
  };

  Model.findOne = (filter = {}) => {
    let isLean = false;
    const query = {
      lean() { isLean = true; return query; },
      select() { return query; },
      populate() { return query; },
      async exec() {
        const where = buildSqlWhere(SeqModel, filter);
        const rows = await SeqModel.findAll({ where });
        const found = rows.map(toPlainRecord).find(d => matchesFilter(d, filter));
        if (!found) return null;
        return isLean ? found : wrapDocument(SeqModel, found);
      },
      then(resolve, reject) {
        return query.exec().then(resolve, reject);
      },
      catch(reject) {
        return query.exec().catch(reject);
      },
    };
    return query;
  };

  Model.findById = (id) => {
    let isLean = false;
    const query = {
      lean() { isLean = true; return query; },
      select() { return query; },
      populate() { return query; },
      async exec() {
        if (!id) return null;
        const row = await SeqModel.findByPk(String(id));
        if (!row) return null;
        const plain = toPlainRecord(row);
        return isLean ? plain : wrapDocument(SeqModel, plain);
      },
      then(resolve, reject) {
        return query.exec().then(resolve, reject);
      },
      catch(reject) {
        return query.exec().catch(reject);
      },
    };
    return query;
  };

  Model.create = async (data) => {
    if (Array.isArray(data)) {
      return Model.insertMany(data);
    }
    const id = data._id ? String(data._id) : data.id ? String(data.id) : generateObjectId();
    const row = await SeqModel.create({ ...data, id });
    return wrapDocument(SeqModel, row);
  };

  Model.insertMany = async (docs = []) => {
    const prepared = docs.map(d => ({
      ...d,
      id: d._id ? String(d._id) : d.id ? String(d.id) : generateObjectId(),
    }));
    const rows = await SeqModel.bulkCreate(prepared);
    return rows.map(r => wrapDocument(SeqModel, r));
  };

  Model.findByIdAndUpdate = async (id, update, options = {}) => {
    if (!id) return null;
    const row = await SeqModel.findByPk(String(id));
    if (!row) return null;
    const current = toPlainRecord(row);
    const updatedData = applyUpdateOps(current, update);
    delete updatedData._id;
    await row.update(updatedData);
    return wrapDocument(SeqModel, row);
  };

  Model.findOneAndUpdate = async (filter, update, options = {}) => {
    const rows = await SeqModel.findAll();
    const foundRow = rows.find(r => matchesFilter(toPlainRecord(r), filter));
    if (!foundRow) {
      if (options.upsert) {
        const base = {};
        for (const [k, v] of Object.entries(filter || {})) {
          if (!k.startsWith('$') && (typeof v !== 'object' || v === null)) {
            base[k === '_id' ? 'id' : k] = v;
          }
        }
        const merged = applyUpdateOps(base, update);
        return Model.create(merged);
      }
      return null;
    }
    const updatedData = applyUpdateOps(toPlainRecord(foundRow), update);
    delete updatedData._id;
    await foundRow.update(updatedData);
    return wrapDocument(SeqModel, foundRow);
  };

  Model.updateMany = async (filter, update) => {
    const rows = await SeqModel.findAll();
    let modified = 0;
    for (const row of rows) {
      const plain = toPlainRecord(row);
      if (matchesFilter(plain, filter)) {
        const updatedData = applyUpdateOps(plain, update);
        delete updatedData._id;
        await row.update(updatedData);
        modified++;
      }
    }
    return { modifiedCount: modified };
  };

  Model.findByIdAndDelete = async (id) => {
    if (!id) return null;
    const row = await SeqModel.findByPk(String(id));
    if (!row) return null;
    const plain = toPlainRecord(row);
    await row.destroy();
    return wrapDocument(SeqModel, plain);
  };

  Model.deleteMany = async (filter = {}) => {
    if (!filter || Object.keys(filter).length === 0) {
      const count = await SeqModel.destroy({ where: {} });
      return { deletedCount: count };
    }
    const rows = await SeqModel.findAll();
    let deleted = 0;
    for (const row of rows) {
      if (matchesFilter(toPlainRecord(row), filter)) {
        await row.destroy();
        deleted++;
      }
    }
    return { deletedCount: deleted };
  };

  Model.countDocuments = async (filter = {}) => {
    const where = buildSqlWhere(SeqModel, filter);
    const hasOnlySqlWhere = Object.keys(filter).every((k) => {
      const col = k === '_id' ? 'id' : k;
      return col in where;
    });
    if (hasOnlySqlWhere) {
      return SeqModel.count({ where });
    }
    const rows = await SeqModel.findAll({ where });
    return rows.map(toPlainRecord).filter(d => matchesFilter(d, filter)).length;
  };

  return Model;
}

module.exports = { createSQLiteModel, generateObjectId };
