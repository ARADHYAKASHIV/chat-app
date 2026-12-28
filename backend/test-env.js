import dotenv from 'dotenv';

dotenv.config();

console.log("MongoDB URI:", process.env.MONGODB_URI ? "Loaded" : "Missing");
console.log("PORT:", process.env.PORT ? "Loaded" : "Missing");
