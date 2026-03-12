import {DataTypes} from "sequelize";
import sequelize from "../config/database.js";

const User = sequelize.define("User",{

name:{
type:DataTypes.STRING,
allowNull:false
},

email:{
type:DataTypes.STRING,
unique:true
},

password:{
type:DataTypes.STRING
},

role:{
type:DataTypes.ENUM("admin","manager","worker"),
defaultValue:"worker"
}

});

export default User;

