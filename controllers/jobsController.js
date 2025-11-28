import jobsModel from "../models/jobsModel.js";

export const createJobController = async (req, res, next) => {
    const { company, position } = req.body;
    if (!company || !position) {
        next("Please Provide all fields");
    }
    req.body.createdBy = req.user.userId;
    const job = await jobsModel.create(req.body);
    res.status(201).json({ job });
};


export const getAllJobsController = async (req, res, next) => {
    const jobs = await jobsModel.find({ createdBy: req.user.userId });
    res.status(200).json({
        totalJobs: jobs.length,
        jobs
    });
};


export const updateJobController = async (req, res, next) => {
    const { id } = req.params;
    const { company, position } = req.body;

    //validation
    if (!company || !position) {
        next("Please provide all fields");
    }

    // find job
    const job = await jobsModel.findOne({ _id: id })
    //validation
    if (!job) {
        next(`no job found with this id ${id}`);
    }

    if (req.user.userId === job.createdBy.toString()) {
        return
        next("You are not authorised to update this job");
    }

    const updateJob = await jobsModel.findOneAndUpdate({ _id: id }, req.body, {
        new: true,
        runValidator: true
    })

    res.status(200).json({ updateJob });
};