
const mongoose = require('mongoose');


//id is automatically added by mongoose
const todoItemSchema = new mongoose.Schema({
  task: {type: String, required: true},
  date: Date,
 completed: {
  type:Boolean,
  default:false,
 },
},
 {timestamps: true}
);


module.exports = mongoose.model('TodoItem',todoItemSchema);































