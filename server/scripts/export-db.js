const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const { connectSQL } = require('../src/config/db');
const Project = require('../src/models/sqlite/Project.model');
const Task = require('../src/models/sqlite/Task.model');
const { Sprint, ChatMessage, Notification, ActivityLog, AiConversation, Document, TeamWhiteboard } = require('../src/models/sqlite/index');

const exportDB = async () => {
  try {
    await connectSQL();

    const data = {
      projects: await Project.find({}).lean(),
      tasks: await Task.find({}).lean(),
      sprints: await Sprint.find({}).lean(),
      chatMessages: await ChatMessage.find({}).lean(),
      notifications: await Notification.find({}).lean(),
      activityLogs: await ActivityLog.find({}).lean(),
      aiConversations: await AiConversation.find({}).lean(),
      documents: await Document.find({}).lean(),
      teamWhiteboards: await TeamWhiteboard.find({}).lean(),
    };

    const filePath = path.join(__dirname, '..', 'mongo_data.json');
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    console.log('✅ Data successfully exported from SQLite to mongo_data.json');
    process.exit(0);
  } catch (error) {
    console.error('❌ Export failed:', error);
    process.exit(1);
  }
};

exportDB();
