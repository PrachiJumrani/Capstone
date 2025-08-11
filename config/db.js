const mongoose=require("mongoose")

const connectDB = async () => {
    try {
        const conn = await mongoose.connect("mongodb://127.0.0.1:27017/MentalHealth");
        console.log(
            `Connected To Mongodb Database ${conn.connection.host}`
        );
    } catch (error) {
        console.log(`Error in Mongodb ${error}`);
    }
};
module.exports=connectDB