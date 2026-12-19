const { DataTypes } = require('sequelize');
const { sequelize } = require('../../config/db');
const { createSQLiteModel } = require('./adapter');


const Role = sequelize.define('Role', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: {
    type: DataTypes.ENUM('admin', 'project_manager', 'developer', 'tester', 'viewer'),
    allowNull: false,
  },
  description: { type: DataTypes.STRING(255), allowNull: true },
  permissions: { type: DataTypes.JSON, defaultValue: [] },
}, { 
  tableName: 'roles', 
  timestamps: false,
  indexes: [{ unique: true, fields: ['name'] }] 
});


const UserRole = sequelize.define('UserRole', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  project_id: { type: DataTypes.STRING(255), allowNull: false }, 
  role_id: { type: DataTypes.INTEGER, allowNull: false },
}, {
  tableName: 'user_roles',
  timestamps: true,
  createdAt: 'assigned_at',
  updatedAt: false,
});


const Team = sequelize.define('Team', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  owner_id: { type: DataTypes.UUID, allowNull: false },
  avatar: { type: DataTypes.STRING(500), allowNull: true },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'teams',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
});


const TeamMember = sequelize.define('TeamMember', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  team_id: { type: DataTypes.UUID, allowNull: false },
  user_id: { type: DataTypes.UUID, allowNull: false },
  role: {
    type: DataTypes.ENUM('owner', 'admin', 'member'),
    defaultValue: 'member',
  },
  status: {
    type: DataTypes.ENUM('active', 'invited', 'suspended'),
    defaultValue: 'active',
  },
}, {
  tableName: 'team_members',
  timestamps: true,
  createdAt: 'joined_at',
  updatedAt: false,
});


const Session = sequelize.define('Session', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  refresh_token: { type: DataTypes.TEXT, allowNull: false },
  device_info: { type: DataTypes.STRING(500), allowNull: true },
  ip_address: { type: DataTypes.STRING(50), allowNull: true },
  expires_at: { type: DataTypes.DATE, allowNull: false },
  is_revoked: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'sessions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});


const PasswordReset = sequelize.define('PasswordReset', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  token: { type: DataTypes.STRING(500), allowNull: false },
  expires_at: { type: DataTypes.DATE, allowNull: false },
  is_used: { type: DataTypes.BOOLEAN, defaultValue: false },
}, {
  tableName: 'password_resets',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

const SprintSeq = sequelize.define('Sprint', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: false },
  name: { type: DataTypes.STRING(255), allowNull: false },
  goal: { type: DataTypes.TEXT, defaultValue: '' },
  status: { type: DataTypes.STRING(30), defaultValue: 'planned' },
  start_date: { type: DataTypes.DATE, allowNull: false },
  end_date: { type: DataTypes.DATE, allowNull: false },
  tasks: { type: DataTypes.JSON, defaultValue: [] },
  total_story_points: { type: DataTypes.FLOAT, defaultValue: 0 },
  completed_story_points: { type: DataTypes.FLOAT, defaultValue: 0 },
  velocity: { type: DataTypes.FLOAT, defaultValue: 0 },
  ai_plan: {
    type: DataTypes.JSON,
    defaultValue: { suggestions: [], risk_warnings: [], team_allocation: {}, generated_at: null },
  },
  retrospective: {
    type: DataTypes.JSON,
    defaultValue: { went_well: [], to_improve: [], action_items: [] },
  },
  burndown_data: { type: DataTypes.JSON, defaultValue: [] },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'sprints', timestamps: true });

const ChatMessageSeq = sequelize.define('ChatMessage', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: true },
  team_id: { type: DataTypes.STRING(64), allowNull: true },
  channel: { type: DataTypes.STRING(100), defaultValue: 'general' },
  sender_id: { type: DataTypes.STRING(64), allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  type: { type: DataTypes.STRING(30), defaultValue: 'text' },
  attachments: { type: DataTypes.JSON, defaultValue: [] },
  mentions: { type: DataTypes.JSON, defaultValue: [] },
  reply_to: { type: DataTypes.STRING(64), allowNull: true },
  reactions: { type: DataTypes.JSON, defaultValue: [] },
  is_edited: { type: DataTypes.BOOLEAN, defaultValue: false },
  edited_at: { type: DataTypes.DATE, allowNull: true },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'chat_messages', timestamps: true });

const NotificationSeq = sequelize.define('Notification', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  user_id: { type: DataTypes.STRING(64), allowNull: false },
  type: { type: DataTypes.STRING(50), allowNull: false },
  title: { type: DataTypes.STRING(255), allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false },
  data: { type: DataTypes.JSON, defaultValue: {} },
  is_read: { type: DataTypes.BOOLEAN, defaultValue: false },
  action_url: { type: DataTypes.STRING(500), allowNull: true },
  project_id: { type: DataTypes.STRING(64), allowNull: true },
  from_user_id: { type: DataTypes.STRING(64), allowNull: true },
}, { tableName: 'notifications', timestamps: true });

const ActivityLogSeq = sequelize.define('ActivityLog', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: true },
  user_id: { type: DataTypes.STRING(64), allowNull: false },
  action: { type: DataTypes.STRING(100), allowNull: false },
  entity_type: { type: DataTypes.STRING(50), allowNull: true },
  entity_id: { type: DataTypes.STRING(64), allowNull: true },
  entity_name: { type: DataTypes.STRING(255), allowNull: true },
  metadata: { type: DataTypes.JSON, defaultValue: {} },
  ip_address: { type: DataTypes.STRING(50), allowNull: true },
}, { tableName: 'activity_logs', timestamps: true });

const AiConversationSeq = sequelize.define('AiConversation', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: true },
  user_id: { type: DataTypes.STRING(64), allowNull: false },
  title: { type: DataTypes.STRING(255), defaultValue: 'New Conversation' },
  messages: { type: DataTypes.JSON, defaultValue: [] },
  context_type: { type: DataTypes.STRING(50), defaultValue: 'general' },
  is_archived: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'ai_conversations', timestamps: true });

const DocumentSeq = sequelize.define('Document', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  project_id: { type: DataTypes.STRING(64), allowNull: false },
  created_by: { type: DataTypes.STRING(64), allowNull: false },
  title: { type: DataTypes.STRING(255), allowNull: false },
  type: { type: DataTypes.STRING(50), allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  format: { type: DataTypes.STRING(30), defaultValue: 'markdown' },
  version: { type: DataTypes.INTEGER, defaultValue: 1 },
  is_ai_generated: { type: DataTypes.BOOLEAN, defaultValue: false },
  tags: { type: DataTypes.JSON, defaultValue: [] },
  is_published: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'documents', timestamps: true });

const TeamWhiteboardSeq = sequelize.define('TeamWhiteboard', {
  id: { type: DataTypes.STRING(64), primaryKey: true },
  team_id: { type: DataTypes.STRING(64), allowNull: false, unique: true },
  elements: { type: DataTypes.JSON, defaultValue: [] },
  appState: { type: DataTypes.JSON, defaultValue: {} },
}, { tableName: 'team_whiteboards', timestamps: true });

module.exports = {
  Role,
  UserRole,
  Team,
  TeamMember,
  Session,
  PasswordReset,
  Sprint: createSQLiteModel(SprintSeq),
  ChatMessage: createSQLiteModel(ChatMessageSeq),
  Notification: createSQLiteModel(NotificationSeq),
  ActivityLog: createSQLiteModel(ActivityLogSeq),
  AiConversation: createSQLiteModel(AiConversationSeq),
  Document: createSQLiteModel(DocumentSeq),
  TeamWhiteboard: createSQLiteModel(TeamWhiteboardSeq),
};
