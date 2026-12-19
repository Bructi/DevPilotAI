const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const { createSQLiteModel } = require('./adapter');

const ProjectSeq = sequelize.define('Project', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  name: { type: DataTypes.STRING(200), allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: '' },
  short_description: { type: DataTypes.STRING(300), defaultValue: '' },
  cover_image: { type: DataTypes.STRING(500), allowNull: true },
  icon: { type: DataTypes.STRING(50), defaultValue: '🚀' },
  color: { type: DataTypes.STRING(30), defaultValue: '#6366f1' },

  owner_id: { type: DataTypes.STRING(64), allowNull: false },
  team_id: { type: DataTypes.STRING(64), allowNull: true },
  members: { type: DataTypes.JSON, defaultValue: [] },

  status: { type: DataTypes.STRING(50), defaultValue: 'planning' },
  priority: { type: DataTypes.STRING(30), defaultValue: 'medium' },
  category: { type: DataTypes.STRING(50), defaultValue: 'web' },
  tags: { type: DataTypes.JSON, defaultValue: [] },

  start_date: { type: DataTypes.DATE, allowNull: true },
  end_date: { type: DataTypes.DATE, allowNull: true },
  deadline: { type: DataTypes.DATE, allowNull: true },

  milestones: { type: DataTypes.JSON, defaultValue: [] },
  tech_stack: { type: DataTypes.JSON, defaultValue: [] },
  repository_url: { type: DataTypes.STRING(500), allowNull: true },
  github_repo: { type: DataTypes.JSON, defaultValue: {} },
  deployment_url: { type: DataTypes.STRING(500), allowNull: true },

  settings: {
    type: DataTypes.JSON,
    defaultValue: {
      is_public: false,
      allow_guest_view: false,
      sprint_duration: 14,
      working_days: [1, 2, 3, 4, 5],
      story_points_enabled: true,
    },
  },
  ai_metadata: {
    type: DataTypes.JSON,
    defaultValue: {
      complexity: 'moderate',
      estimated_hours: null,
      risk_level: 'medium',
      ai_summary: null,
      last_analyzed: null,
    },
  },
  progress: {
    type: DataTypes.JSON,
    defaultValue: {
      total_tasks: 0,
      completed_tasks: 0,
      completion_percentage: 0,
    },
  },

  is_archived: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'projects',
  timestamps: true,
});

module.exports = createSQLiteModel(ProjectSeq);
