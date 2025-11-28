import userModel from "../models/userModel.js";

export const updateUserController = async (req, res, next) => {
    const { name, email, lastName, location } = req.body;

    //validation
    if (!name || !email || !lastName || !location) {
        return next("Please Provide All fields");
    }
    const user = await userModel.findOne({ _id: req.user.userId });
    if (!user) {
        return next("User not found");
    }
    user.name = name;
    user.lastName = lastName;
    user.email = email;
    user.location = location;

    await user.save();
    const token = user.createJWT();
    res.status(200).json({
        user,
        token
    });
};