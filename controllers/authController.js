import userModel from "../models/userModel.js";

export const registerController = async (req, res, next) => {
    const { name, email, password } = req.body;

    // validate
    if (!name) {
        throw new Error("Name is required");
    }
    if (!email) {
        throw new Error("Email is required");
    }
    if (!password || password.length < 6) {
        throw new Error("Password is required and must be greater than 6 characters");
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
        throw new Error("Email already registered, please login");
    }

    const user = (await userModel.create({ name, email, password }));

    //token
    const token = user.createJWT();
    res.status(201).send({
        success: true,
        message: "User created successfully",
        user: {
            name: user.name,
            lastName: user.lastName,
            email: user.email,
            location: user.location
        },
        token
    });
};

export const loginController = async (req, res, next) => {
    const { email, password } = req.body;

    //validation
    if (!email || !password) {
        next("Please provide all fields");
    }

    // find user by email
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
        next("Invalid UserName or Password");
    }

    //compare password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        next("Invalid Username or Password");
    }

    user.password = undefined;
    const token = user.createJWT();
    res.status(200).json({
        success: true,
        message: "Login Successfull",
        user,
        token,
    });

};