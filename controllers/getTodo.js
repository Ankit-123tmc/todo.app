
const Todo  = required ("../models/Todo");

//define route handler

exports.getTodo = async(req, res) => {
    try{
        //fetch all todo item from database
        const todos = await Todo.find({});

        //response
        res.status(200)
        .json({
            success:true,
            data:todos,
            message:"Emtire Todo Data is fetched",
        });
    }
    catch(err) {
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:'server Error',
        });

    }

}





exports.getTodoById = async(req, res) => {
    try{
        //extract todo items basis on id 
        const id = req.params.id;
        const todo = await Todo.findById( {_id: id})

        //data for given id found
        res.status(200).json({
            success:true,
            data:todo,
            message: `Todo ${id} data successfully fetched`,
        })
    }
    catch(err) {
        console.error(err);
        res.status(500)
        .json({
            success:false,
            error:err.message,
            message:'server Error',
        });
    }
}


