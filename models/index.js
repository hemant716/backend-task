import sequelize from "../config/database.js";
import User from "./User.js";
import Project from "./Project.js";
import DailyReport from "./DailyReport.js";

User.hasMany(Project,{foreignKey:"createdBy"});
Project.belongsTo(User,{foreignKey:"createdBy"});

Project.hasMany(DailyReport,{foreignKey:"projectId"});
DailyReport.belongsTo(Project,{foreignKey:"projectId"});

User.hasMany(DailyReport,{foreignKey:"userId"});
DailyReport.belongsTo(User,{foreignKey:"userId"});

export {sequelize,User,Project,DailyReport};
