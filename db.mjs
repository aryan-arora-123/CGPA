import mongoose from 'mongoose'
import dotenv from 'dotenv'
const {Schema}=mongoose
dotenv.config()

mongoose.connect(process.env.MONGO_URL)



const studentSchema=new Schema({
    Registration_Number :{
        type:String,
    },
    Student_Name:{
        type:String
    },
    Section :{
        type:String
    },
    Roll_No :{
        type:String
    },
    Course:{
        type:String
    },
    Semester:{
        type:String
    },
    Department:{
        type:String
    },
    CGPA:{
        type:Number
    }
})

const studentModel=mongoose.model('student',studentSchema)
export {studentModel}