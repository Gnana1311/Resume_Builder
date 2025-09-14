import mongoose from "mongoose"

export const connectDB = async () =>{
    await mongoose.connect('mongodb+srv://gnanabavirisetti_db_user:resume123@cluster0.9qgrmqy.mongodb.net/RESUME')
    .then(() => console.log('DB CONNECTED'))
}