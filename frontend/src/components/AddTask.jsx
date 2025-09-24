import React, { use, useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import api from "../lib/axios";

const AddTask = ({ handleNewTaskAdded }) => {

    const [newTaskTitle , setNewTaskTitle] = useState("")

    
   
    
    //Add task
    const addTask = async () => {
        if(newTaskTitle.trim()){
            try {
                await api.post("/tasks" , 
                    {
                        title : newTaskTitle
                    }
                )
            
            toast.success(`Nhiem vu da duoc them vao`)
            handleNewTaskAdded()
            } catch (error) {
                console.log(error)
                toast.error(`Loi xay ra khi them nhiem vu`)
                
            }

            setNewTaskTitle("")
        }
        else {
           toast.error(`Ban can nhap them nhiem vu`) 
        }
    }


    const handleKeyPress = (event) => {
        if(event.key === 'Enter'){
            addTask()
        }
    }


    return (
        <Card className="p-6 boder-0 bg-gradient-card shadow-custom-lg">
            <div className="flex flex-col gap-3 sm:flex-row">

                <Input
                    type="text"
                    placeholder="Cần phải làm gì ?"
                    className="h-12 text-base bg-slate-50 sm:flex-1 boder-boder/50 focus: boder-primary/50 focus:ring-primary"
                    value ={newTaskTitle}
                    onChange= {(event) => setNewTaskTitle(event.target.value)}
                    onKeyPress = {handleKeyPress}
                />

                <Button
                    variant="gradient"
                    size="xl"
                    className="px-6"
                    disabled = {!newTaskTitle.trim()}
                    onClick ={addTask}
                >
                    <Plus className="size-5" />
                    Thêm

                </Button>

            </div>



        </Card>

    )
}

export default AddTask
