import user from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const existingUser = await user.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                error: "Email already registered"
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        const newusers = await user.create({
            username,
            email,
            password: hashpassword
        });

        return res.status(201).json({
            message: "Signup Successfully...",
            user: {
                id: newusers._id,
                username: newusers.username,
                email: newusers.email,
                password: newusers.password,
                role: newusers.role
            }
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const users = await user.findOne({ email });

        if (!users || !(await bcrypt.compare(password, users.password))) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: users._id,
                role: users.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: "Login Successfully...",
            token,
            user: {
                id: users._id,
                username: users.username,
                email: users.email,
                password: users.password,
                role: users.role
            }
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            error: "Internal Server Error"
        });
    }
};