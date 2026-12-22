const mongoose = require('mongoose');

// Define the schema for the employee collection
const employeeSchema = new mongoose.Schema({
    id: {
        type:Number
    },
    fullName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    department: {
        type: String,
        required: true
    }
},{
    timestamps: true
});

// Create a model for the employee collection using the schema
const Employee = mongoose.model('Employee', employeeSchema);

// Export the Employee model
module.exports = Employee;