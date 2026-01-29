import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const verifyUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/auth_db');
        console.log('Connected to DB');

        // Verify ALL users so anyone can login
        await User.updateMany({}, { isVerified: true });
        console.log('SUCCESS: ALL users have been verified!');

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

verifyUser();
