import { toast } from "sonner"
import api from "../lib/axios"


const updateTask = async (updateTaskTitle , taskId) => {

        try {
            
            await api.put(`/tasks/${taskId}` , {title : updateTaskTitle})
            toast.success("Update thanh cong")
            console.log("Thanh cong")
           

        } catch (error) {
            console.log(error)
            toast.error(error)
        }

    }


    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`)
            toast.success("Xoa thanh cong nhiem vu")
            console.log("Thanh cong delete")
            
        } catch (error) {
            console.log(error)
            toast.error("Loi xay ra khi xoa nhiem vu")
        }
    }


      const toggleTaskCompleteButton = async (taskId , isComplete) => {
        try {
          
                await api.put(`/tasks/${taskId}` , 
                    {
                        status : isComplete ,

                    }
                )
                console.log("Thanh cong toggle")
                toast.success("Hoan thanh")

            
        } catch (error) {
            console.log(error , "eeee")
            toast.error(error)
        }
    }


export {updateTask , deleteTask , toggleTaskCompleteButton} ;