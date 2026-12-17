import monogoose from "mongoose";

const employeeSchema = new monogoose.Schema({
    name: {
        type: String,   
        required: [true, "Name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"]                                 
    },
    department: {
        type: String,
        required: [true, "Department is required"]
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: 0
    }
})

const Employee = monogoose.model("Employee", employeeSchema);
export default Employee;