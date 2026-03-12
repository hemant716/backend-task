import {DailyReport} from "../models/index.js";

export const createDPR = async(req,res)=>{

const report = await DailyReport.create({
...req.body,
projectId:req.params.projectId,
userId:req.user.id
});

res.status(201).json(report);

};

export const getDPR = async(req,res)=>{

const reports = await DailyReport.findAll({
where:{projectId:req.params.projectId}
});

res.json(reports);

};
