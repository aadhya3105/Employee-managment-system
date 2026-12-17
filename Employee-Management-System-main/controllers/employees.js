import {application} from "express"
import Employee from "../models/employee.js"

//CREATE: ADD NEW EMPLOYEE
// POST: /api/v1/employee

export const createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body)
        res.status(201).json({
            message: "employee created successfully",
            data: employee
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
        res.status(201).json({
            message: "employees fetched successfully",
            data: employees
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
        if(!employee) {
            return res.status(404).json({
                message: "employee not found"
            })
        }
        res.status(201).json({  
            message: "employee fetched successfully",
            data: employee
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body,
        {new: true, runValidators: true})
        if(!employee) {
            return res.status(404).json({
                message: "employee not found"
            })
        }
        res.status(201).json({
            message: "employee updated successfully",
            data: employee
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}
export const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id)
        if(!employee) {
            return res.status(404).json({
                message: "employee not found"
            })
        }
        res.status(201).json({
            message: "employee deleted successfully",
            data: employee
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}