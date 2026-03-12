import {Project} from "../models/index.js";

export const createProject = async(req,res)=>{

const project = await Project.create({
...req.body,
createdBy:req.user.id
});

res.status(201).json(project);

};

export const getProjects = async(req,res)=>{

const projects = await Project.findAll();

res.json(projects);

};

export const getProject = async(req,res)=>{

const project = await Project.findByPk(req.params.id);

res.json(project);

};

export const updateProject = async(req,res)=>{

await Project.update(req.body,{
where:{id:req.params.id}
});

res.json({message:"Project updated"});

};

export const deleteProject = async(req,res)=>{

await Project.destroy({
where:{id:req.params.id}
});

res.json({message:"Project deleted"});

};
