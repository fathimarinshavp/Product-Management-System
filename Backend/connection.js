import mongoose from "mongoose";
export default async function connection() {
    const db = mongoose.connect('mongodb://127.0.0.1:27017/ProductManagement')
    console.log("mongodb connected");
    return db
}