import mongoose from "mongoose";

const conectarDB = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/inmobiliaria");
       
        console.log("DB is connected");
    } catch (error) {
        console.log(error);
    }
};

export default conectarDB;