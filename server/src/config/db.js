const path = require('path');
const { Sequelize } = require('sequelize');

const storagePath = process.env.SQLITE_STORAGE
  ? path.resolve(__dirname, '../..', process.env.SQLITE_STORAGE)
  : path.resolve(__dirname, '../../devpilot_ai.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false,
});

const connectSQL = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ SQLite connected successfully');

    // Load all SQLite models before sync
    require('./../models/sqlite/User.model');
    require('./../models/sqlite/Project.model');
    require('./../models/sqlite/Task.model');
    const { Role } = require('../models/sqlite/index');

    await sequelize.sync();
    console.log('✅ SQLite models synchronized');

    const defaultRoles = [
      { name: 'admin', description: 'Full access to all project resources' },
      { name: 'project_manager', description: 'Can manage sprints, tasks, and team' },
      { name: 'developer', description: 'Can write code, complete tasks' },
      { name: 'tester', description: 'Can review code, run tests, report bugs' },
      { name: 'viewer', description: 'Read-only access to project' },
    ];
    for (const role of defaultRoles) {
      await Role.findOrCreate({ where: { name: role.name }, defaults: role });
    }
    console.log('✅ Roles seeded');
  } catch (error) {
    console.error('❌ SQLite connection error:', error);
    process.exit(1);
  }
};

module.exports = { connectSQL, sequelize };
