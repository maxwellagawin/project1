const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/test')

const auditSchema = new mongoose.Schema({
  action: String,               // e.g., 'delete', 'login', 'update'
  user: String,                 // e.g., 'Admin'
  description: String,          // e.g., 'Deleted user John Doe'
  timestamp: { type: Date, default: Date.now },
});

const Audit = mongoose.model('Audit', auditSchema);

module.exports = Audit;
