import mongoose from "mongoose";
import { validationError } from "../lib/http-response.js";

const UserValidators = () => {
    const ValidateInput = (name, email, password) => {

        if (!name || !email || !password) {
            return validationError(400, "name, email and password are required.")
        }
        return null;
    }
    const Validatepassword = (password) => {
        if (!password) {
            return validationError(400, "password is required.")
        }
        return null;
    }
    const ValidateEmail = (email) => {
        if (!email) {
            return validationError(400, "email is required.")
        }
        return null;
    }
    const ValidateName = (name) => {
        if (!name) {
            return validationError(400, "name is required.")
        }
        return null;
    }
    const ValidateId = (id) => {
        if (!id) {
            return validationError(400, "id is required.")
        }
        return null;
    }

    const PasswordCheck = (password) => {
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            return validationError(400, "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character.");
        }
        return null;
    }
    const EmailCheck = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return validationError(400, "Invalid email format.");
        }
        return null;
    }

    const checkid = (id) => {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return validationError(400, "Invalid user id.")
        }
        return null;
    }

    return{
        ValidateInput,
        Validatepassword,
        ValidateEmail,
        ValidateName,
        PasswordCheck,
        EmailCheck,
        ValidateId,
        checkid
    }

}


export default UserValidators