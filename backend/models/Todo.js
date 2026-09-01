const mongoose = require('mongoose');

// The todo model - keeping it simple but with enough fields to be useful
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: '',
    },

    // false = pending, true = done
    completed: {
      type: Boolean,
      default: false,
    },

    // three priority levels so the user can sort what matters most
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },

    // optional - user might not always want a due date
    dueDate: {
      type: Date,
      default: null,
    },

    // tags to help group related todos together
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    // mongoose adds createdAt and updatedAt automatically with this option
    timestamps: true,
  }
);

module.exports = mongoose.model('Todo', todoSchema);
