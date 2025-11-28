import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, enum: ["Neiva", "Pitalito", "Garzón", "Campoalegre", "Other"], required: true },
    category: { type: String, enum: ["rent", "sale"], required: true },
    type: { type: String, enum: ["apartment", "house", "studio"], required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    images: [{ type: String }],
    contactInfo: {
        phone: { type: String },
        email: { type: String },
        whatsapp: { type: String }
    }
});

export default mongoose.model("Property", propertySchema);