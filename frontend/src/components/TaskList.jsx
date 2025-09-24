
import React, { useState } from "react";
import TaskEmptyState from "./TaskEmptyState";
import TaskCard  from "./TaskCard";
import { deleteTask, toggleTaskCompleteButton, updateTask } from "../services/update";


const TaskList = ({filteredTask , filter , refetchTask}) => {

    const [updateTitle , setUpdateTaskTitle] = useState("")

    if(!filteredTask || filteredTask.length === 0){
        return <TaskEmptyState filter = {filter} /> 
    }


    const onUpdate = async (id) => {
         await updateTask(updateTitle , id)
         refetchTask()

    }
    const onDelete = async (id) => {
         await deleteTask(id)
         refetchTask()
    }

    const onChangeStatus = async (id , status) => {
       
         await toggleTaskCompleteButton(id , status === "active" ? "complete" : "active")
         refetchTask()

    }

    return (
        <div className="space-y-3">
            {filteredTask.map((task , index ) => (
                <TaskCard
                key= {task._id ?? index}
                task= {task}
                index = {index}
                onChangeStatus={() => onChangeStatus(task._id , task.status)}
                onDelete={() => onDelete(task._id)}
                onUpdate={() => onUpdate(task._id)}
                setUpdateTaskTitle={setUpdateTaskTitle}
                isCompleted={task.status === "complete"}
                
                />
            )
            )}

        </div>
    )
}

export default TaskList