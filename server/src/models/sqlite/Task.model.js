const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const { createSQLiteModel } = require('./adapter');

const TaskSeq = sequelize.define('Task', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: false },
  sprint_id: { type: DataTypes.STRING(64), allowNull: true },

  title: { type: DataTypes.STRING(500), allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
  type: { type: DataTypes.STRING(30), defaultValue: 'task' },

  status: { type: DataTypes.STRING(30), defaultValue: 'backlog' },
  priority: { type: DataTypes.STRING(30), defaultValue: 'medium' },

  assignees: { type: DataTypes.JSON, defaultValue: [] },
  reporter_id: { type: DataTypes.STRING(64), allowNull: false },

  story_points: { type: DataTypes.FLOAT, allowNull: true },
  estimated_hours: { type: DataTypes.FLOAT, allowNull: true },
  logged_hours: { type: DataTypes.FLOAT, defaultValue: 0 },

  due_date: { type: DataTypes.DATE, allowNull: true },
  start_date: { type: DataTypes.DATE, allowNull: true },
  completed_at: { type: DataTypes.DATE, allowNull: true },

  tags: { type: DataTypes.JSON, defaultValue: [] },
  labels: { type: DataTypes.JSON, defaultValue: [] },

  dependencies: { type: DataTypes.JSON, defaultValue: [] },
  parent_task: { type: DataTypes.STRING(64), allowNull: true },
  subtasks: { type: DataTypes.JSON, defaultValue: [] },

  attachments: { type: DataTypes.JSON, defaultValue: [] },
  comments: { type: DataTypes.JSON, defaultValue: [] },
  checklist: { type: DataTypes.JSON, defaultValue: [] },

  kanban_order: { type: DataTypes.INTEGER, defaultValue: 0 },

  ai_metadata: {
    type: DataTypes.JSON,
    defaultValue: {
      complexity: null,
      suggested_assignee: null,
      risk_flag: false,
      ai_description: null,
    },
  },

  is_archived: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'tasks',
  timestamps: true,
});

module.exports = createSQLiteModel(TaskSeq);
