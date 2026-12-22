const Employee = require('../models/employee'); // Import the Employee model

// Get all employees
const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find();
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ error: 'Unable to fetch employees' });
    }
};

// Add new employee
const addNewEmployee = async (req, res) => {
    try {
        const newData = req.body.newEmp;
        const employee = new Employee(newData);
        await employee.save();
        res.json(employee);
    } catch (error) {
        res.status(500).json({ error: 'Unable to add employee' });
    }
};

// Update existing employee
const updateEmployee = async (req, res) => {
    try {
        const employeeId = req.body.id;
        const updatedData = req.body.updatedEmp;
        const employee = await Employee.findByIdAndUpdate(employeeId, updatedData, { new: true });
        if (!employee) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ error: 'Unable to update employee' });
    }
};

// Delete employee
const deleteEmployee = async (req, res) => {
    try {
        const employeeId = req.params.id;
        const employee = await Employee.findByIdAndDelete(employeeId);
        if (!employee) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Unable to delete employee' });
    }
};

// Search employee by name
const getSearchedEmp = async (req, res) => {
    try {
        const query = req.query.name.toLowerCase();
        const result = await Employee.find({ fullName: { $regex: query, $options: 'i' } });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: 'Error searching employees' });
    }
};

// Filter/sort employees
const filterEmployee = async (req, res) => {
    try {
        const option = req.body.option;
        let sortOption = {};

        if (option === 'nameAsc') {
            sortOption = { fullName: 1 };
        } else if (option === 'nameDesc') {
            sortOption = { fullName: -1 };
        } else if (option === 'salaryLow') {
            sortOption = { salary: 1 };
        } else if (option === 'salaryHigh') {
            sortOption = { salary: -1 };
        }

        const employees = await Employee.find().sort(sortOption);
        res.status(200).json(employees);
    } catch (error) {
        res.status(500).json({ error: 'Error sorting employees' });
    }
};

// Calculate average salary of employees
const calculateAvgSal = async (req, res) => {
    try {
        const employees = await Employee.find();
        if (employees.length === 0) {
            return res.json({ error: 'Number of employees are zero' });
        }

        let totalSalary = 0;
        for (const employee of employees) {
            totalSalary += employee.salary;
        }

        const averageSalary = (totalSalary / employees.length).toFixed(2);
        res.json({ averageSalary: averageSalary });
    } catch (error) {
        res.status(500).json({ error: 'Error calculating average salary' });
    }
};

module.exports = {
    getAllEmployees,
    addNewEmployee,
    updateEmployee,
    deleteEmployee,
    getSearchedEmp,
    filterEmployee,
    calculateAvgSal
};





// const fs = require('fs');
// let employees;
// //read the data 
// try {
//     employees = JSON.parse(fs.readFileSync('./employee.json', 'utf8'));
// } catch (error) {
//     console.log('Error reading file:', error);
// }
// //save the data 
// function saveInFile() {
//     try {
//         fs.writeFileSync('./employee.json', JSON.stringify(employees, null, 2), 'utf8');
//     } catch (error) {
//         console.log('error saving the file ',error);
//     }
// }
// //get all the employees 
// const getAllEmployee = (req, res) => {
//     try {
//         // console.log(employees);
//         res.status(200).json(employees);
//     } catch (error) {
//         res.status(500).json({ error: "unable to fetch all employee" });
//     }
// };

// // add new employee 
// const addNewEmployee= (req, res) => {
//     try {
//         const newData = req.body.newEmp;
//         // verify all values are entered correctly
//         for (let key in newData) 
//         {
//             if (newData[key] === null || newData[key] === undefined || newData[key] ==='')
//             {
//                 return res.json({ error: 'All fields are required fill correctly' });
//             }
//         }
//         // sort all employees 
//         employees.sort((a, b) => {
//             return a.id - b.id;
//         });
//         // console.log(newData)
//         const len = employees.length;
//         // console.log(len);
//         // get the new id 
//         const newid = employees[len - 1].id + 1;
//         // console.log(newid);
//         // add data with new id 
//         employees.push({ ...newData, id: newid });
//         saveInFile();
//         res.json(employees);
//     } catch (error) {
//         res.status(500).json({ error: "unable to add employee" });
//     }
// }

// // update the existing employee
// const updateEmployee=(req, res) => {
//     try {
//         const employeeId = parseInt(req.body.id);
//         const updatedData = req.body.updatedEmp;
//         // console.log(updatedData)
//         // verify all values are entered correctly
//         for (let key in updatedData) {
//             if (updatedData[key] === null || updatedData[key] === undefined || updatedData[key] === '') {
//                 return res.json({ error: 'All fields are required fill correctly' });
//             }
//         }
//         // find the index of employee
//         const employeeIndex = employees.findIndex(employee => employee.id === employeeId);

//         // if employee found 
//         if (employeeIndex!==-1) {
//             // console.log(updatedData);
//             // update that index 
//             employees[employeeIndex] = { ...updatedData, id: employeeId };
//             saveInFile();
//             res.status(200).json(employees);
//         } else {
//             return res.json({ error: 'something went wrong , employee not found !! ' });
//         }
//     } catch (error) {
//         res.status(500).json({ error: "error in updating employee" })
//     }
// };

// // delete the employee
// const deleteEmployee=(req, res) => {
//     try {
//         const employeeId = parseInt(req.params.id);
//         // find index of employee
//         const employeeIndex=employees.findIndex(employee=> employee.id === employeeId);
//         // remove that employee 
//         if(employeeIndex !== -1)
//         {
//             employees.splice(employeeIndex,1);
//         }else {
//             return res.json({ error: 'something went wrong, employee not found !! ' });
//         }
//         // save in file 
//         saveInFile();
//         res.status(200).json(employees);
//     } catch (error) {
//         res.status(500).json({ error: " error in deleting employee" })
//     }
// };

// // search specific employee by name 
// const getSearchedEmp = (req, res) => {
//     try {
//         // convert to lower case 
//         const query = req.query.name.toLowerCase();
//         // console.log(query);
//         // compare and find filtered records 
//         const result = employees.filter(employee => employee.fullName.toLowerCase().includes(query));
//         // console.log(result);
//         res.status(200).json(result);
//     } catch (error) {
//         res.status(500).json({ error: "error in serching records" })
//     }
// }

// // filter/ sort on criteria 
// const filteremployee = (req, res) => {
//     try {
//         const option = req.body.option;
//         // console.log(option);

//         // any one will run based on condition
//         if (option == "nameAsc") {
//             // console.log("yes it is working");
//             employees.sort((a, b) => {
//                 return a.fullName.localeCompare(b.fullName);
//             });
//             res.status(200).json(employees);
//         }
//         else if (option == "nameDesc") {
//             employees.sort((a, b) => {
//                 return b.fullName.localeCompare(a.fullName);
//             });
//             res.status(200).json(employees);
//         }
//         else if (option == "salaryLow") {
//             employees.sort((a, b) => {
//                 return a.salary - b.salary;
//             });
//             res.status(200).json(employees);
//         }
//         else if (option == "salaryHigh") {
//             employees.sort((a, b) => {
//                 return b.salary - a.salary;
//             });
//             res.status(200).json(employees);
//         }
//     } catch (error) {
//         res.status(500).json({ error: "error in sorting" });
//     }
// };

// // calculate average salary of employee 
// const calcutateAvgSal = (req, res) => {
//     // check if no employee is present
//     if (employees.length === 0) {
//         return res.json({ error: 'Number of employees are zero' });
//     } else {
//         let averageSalary = 0;
//         for (const employee of employees) {
//             averageSalary += parseInt(employee.salary);
//         }
//         // let averageSalary = employees.reduce((acc, employee) => acc + parseInt(employee.salary), 0);
//         averageSalary = (averageSalary / employees.length).toFixed(2);
//         res.json({ averageSalary: averageSalary});
//     }
// };

// module.exports={
//     getAllEmployee,
//     addNewEmployee,
//     updateEmployee,
//     deleteEmployee,
//     getSearchedEmp,
//     filteremployee,
//     calcutateAvgSal
// };