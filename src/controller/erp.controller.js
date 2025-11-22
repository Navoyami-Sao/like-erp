import Erp from "../schema/erp.schema.js";

class ErpControler {
    async create(req, res) {
        try {
            const newStudent = await Erp.create(req.body)
            return res.status(201).json({
                statusCode: 201,
                message: 'New Student succesfully added',
                data: newStudent
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Error on server'
            })
        }
    }
    async findAll(req, res) {
        try {
            const findStudents = await Erp.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: findStudents
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Error on server'
            })
        }
    }
    async findOne(req,res){
        try {
            const findStudent = await Erp.findById(req.params.id)
            if(!findStudent){
                return res.status(404).json({
                    message: `This student is not avaible by that id`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: findStudent
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Error on server'
            })
        }
    }
    async update(req,res){
        try {
            const updateStudentInformation = await Erp.findByIdAndUpdate(req.params.id,req.body,{new : true});
            if(!updateStudentInformation){
                return res.status(404).json({
                    message: `This student is not avaible for updating`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: updateStudentInformation
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Error on server'
            })
        }
    }
    async remove(req,res){
        try {
            const deleteStudentInformation = await Erp.findByIdAndDelete(req.params.id);
            if(!deleteStudentInformation){
                return res.status(404).json({
                    message: `This student is not avaible for delete`
                })
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'Success',
                data: deleteStudentInformation
            })
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Error on server'
            })
        }
    }
}


export default new ErpControler();