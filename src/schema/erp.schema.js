import { Schema, model, version } from "mongoose";

const erpSchema = new Schema({
    name:{
        type:String,
        require: true,
        unique:true
    },
    role:{
        type: String,
        enum: ["admin","student","teacher"],
        default:"student"
    },
    group:{
        type: String,
        require: true
    }
},{
    versionKey:false,
    timestamps:true
})

export default model('Erp', erpSchema)