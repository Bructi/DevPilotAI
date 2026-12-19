const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const { connectSQL } = require('../src/config/db');
const Project = require('../src/models/sqlite/Project.model');
const Task = require('../src/models/sqlite/Task.model');
const { Sprint, ChatMessage, Notification, ActivityLog, AiConversation, Document, TeamWhiteboard } = require('../src/models/sqlite/index');

const importDB = async () => {
  try {
    await connectSQL();

    const filePath = path.join(__dirname, '..', 'mongo_data.json');
    if (!fs.existsSync(filePath)) {
      console.error('❌ mongo_data.json not found! Please make sure the file exists before importing.');
      process.exit(1);
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

    await Project.deleteMany({});
    await Task.deleteMany({});
    await Sprint.deleteMany({});
    await ChatMessage.deleteMany({});
    await Notification.deleteMany({});
    await ActivityLog.deleteMany({});
    await AiConversation.deleteMany({});
    await Document.deleteMany({});
    await TeamWhiteboard.deleteMany({});

    console.log('✅ Cleared existing SQLite project/task/collaboration tables');

    if (data.projects?.length) await Project.insertMany(data.projects);
    if (data.tasks?.length) await Task.insertMany(data.tasks);
    if (data.sprints?.length) await Sprint.insertMany(data.sprints);
    if (data.chatMessages?.length) await ChatMessage.insertMany(data.chatMessages);
    if (data.notifications?.length) await Notification.insertMany(data.notifications);
    if (data.activityLogs?.length) await ActivityLog.insertMany(data.activityLogs);
    if (data.aiConversations?.length) await AiConversation.insertMany(data.aiConversations);
    if (data.documents?.length) await Document.insertMany(data.documents);
    if (data.teamWhiteboards?.length) await TeamWhiteboard.insertMany(data.teamWhiteboards);

    console.log('✅ Data successfully imported into SQLite!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Import failed:', error);
    process.exit(1);
  }
};

importDB();
