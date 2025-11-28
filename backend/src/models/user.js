import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    location: { type: String, enum: ["Neiva", "Pitalito", "Garzón", "Campoalegre", "Other"], default: "Other" },
});

export default mongoose.model("User", userSchema);