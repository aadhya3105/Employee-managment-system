import express from "express"
const router = express.Router()
import { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee } from "../controllers/employees.js"

router.post("/employee", createEmployee)
router.get("/employee", getAllEmployees)
router.get("/employee/:id", getEmployeeById)
router.put("/employee/:id", updateEmployee)
router.delete("/employee/:id", deleteEmployee)

