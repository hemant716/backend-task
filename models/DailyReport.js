import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";

const DailyReport = sequelize.define("DailyReport",{

date:{
type:DataTypes.DATE
},

workDescription:{
type:DataTypes.TEXT
},

weather:{
type:DataTypes.STRING
},

workerCount:{
type:DataTypes.INTEGER
},

projectId:{
type:DataTypes.INTEGER
},

userId:{
type:DataTypes.INTEGER
}

});

export default DailyReport;

