
const express = require("express");
const EmployeeController = require('../controllers/EmployeeController.js');

const EmployeeRoutes = express.Router();

EmployeeRoutes.get('/getAllEmployee', EmployeeController.getAllEmployees);

EmployeeRoutes.post('/addNewEmployee', EmployeeController.addNewEmployee);

EmployeeRoutes.post('/updateEmployee', EmployeeController.updateEmployee);

EmployeeRoutes.delete('/delete/:id', EmployeeController.deleteEmployee);

EmployeeRoutes.get('/getSearchedEmp', EmployeeController.getSearchedEmp);

EmployeeRoutes.post('/filteremployee', EmployeeController.filterEmployee);

EmployeeRoutes.get('/calcutateAvgSal', EmployeeController.calculateAvgSal);

module.exports = EmployeeRoutes;
