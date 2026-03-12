import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";

const Project = sequelize.define("Project",{

name:{
type:DataTypes.STRING
},

description:{
type:DataTypes.TEXT
},

startDate:{
type:DataTypes.DATE
},

endDate:{
type:DataTypes.DATE
},

status:{
type:DataTypes.ENUM("planned","active","completed"),
defaultValue:"planned"
},

createdBy:{
type:DataTypes.INTEGER
}

});

export default Project;

