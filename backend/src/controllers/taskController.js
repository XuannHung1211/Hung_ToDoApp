import Task from "../models/Task.js"



export const getAllTask = async (req , res) => {

    const {filter = "today"} = req.query;
    const now = new Date();
    let startDate ;
    
    switch(filter) {
        case "today" :
            startDate = new Date(now.getFullYear() , now.getMonth() , now.getDate())
            break
        
        case "week":
            const mondayDate = now.getDate() - (now.getDay() - 1) - (now.getDate()) === 0 ? 7 : 0
            startDate = new Date(now.getFullYear() , now.getMonth , mondayDate)
            break   
        
        case "mouth":
            startDate = newDate(now.getFullYear() , now.getMonth() , 1)
            break 
            
        case "all":
        
        default : {
            startDate : null
        }

            
    }

    const query = startDate ? {createdAt : {$gte : startDate}} : {}
        
        

    try {
      
        const result = await Task.aggregate([

            {$match : query} ,
    
            {
                $facet : {
                    tasks : [{$sort : {createdAt : -1}}],
                    activeCount : [{$match : {status : 'active'}} ,  {$count : "count"}],
                    completedCount : [{$match : {status : 'complete'}} ,  {$count : "count"}],        
                }
            }
        ]) 


        const tasks = result[0].tasks
        const activeCount = result[0].activeCount[0]?.count || 0
        const completeCount = result[0].completedCount[0]?.count || 0  

        res.status(200).json({tasks , activeCount , completeCount})
        
    } catch (error) {
        
        res.status(500).json({
            message : "Loi lay du lieu" ,
            error : error.message 
        })
    }
    
}


export const createTask = async (req , res) => {
   try {

    const {title} = req.body
    const task = new Task({title , createdAt : new Date().toISOString() , updatedAt : new Date().toISOString()})

    const newTask = await task.save()
    console.log(res.body)
    res.status(201).json(newTask)

   } catch (error) {
    console.log("Loi createTask",error)
    res.status(500).json({message : " Loi create Task "})    
   }
}


export const updateTask = async (req, res )=> {
     
    try {
        const {title , status } = req.body
        console.log(status)
        const updateTask = await Task.findByIdAndUpdate(
        
            {_id : req.params.id }
            ,
            {
                title ,
                status,
                completedAt  : new Date().toISOString()
            } ,
            {
                new : true
            }      
        )
        console.log(updateTask)
        if (!updateTask) {
            return res.status(404).json({message : "loi update task"})
        }

        res.status(200).json({message : "Update thanh cong"})
        
    } catch (error) {
        console.log("Loi update" , error)
        res.status(500).json({message : "Loi update Task"})
    }
}

export const deleteTask = async (req , res )=> {
    try {
        
        if(!req?.params?.id){
            return res.status(400).json({message : "can not found to delete"} )
        }
        const deleteTask = await Task.findByIdAndDelete({_id : req.params.id})
        console.log(deleteTask)
        if(!deleteTask){
            return res.status(404).json({message : "loi delete"})
        }
        res.status(200).json({message : "delete thanh cong"})
        

    } catch (error) {
        console.log(error)
        res.status(500).json({message : "Loi delete"})
    }
}

