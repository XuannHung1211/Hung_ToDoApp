import React from "react"
import { Card } from "./ui/card"
import { cn } from "../lib/utils"
import { CheckCircle2, Circle, Square, SquarePen, Trash2, Calendar, AwardIcon } from "lucide-react"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { useState } from "react"



const TaskCard = ({ task, index , isCompleted = false , onChangeStatus , onDelete , onUpdate , setUpdateTaskTitle , inputTilte}) => {

    const [isEditting , setIsEditting] = useState(false)
   
    
    


    const handleKeyPress = (event) => {
        if(event.key === 'Enter'){
            onUpdate()
        }
    }

    

    return (

        <Card
            className={cn("p-4 bg-gradient-card boder-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fale-in group",
                isCompleted && "opacity-75")}

            style={{ animationDelay: `${index * 50}ms` }}
        >

            <div className="flex items-center gap-4">

                <Button
                    variant='ghost'
                    size='icon'
                    className={cn("flex-shrink-0 size-8 rounded-full transition-all duration-200",
                        isCompleted ? "text-success hover:text-success/80"
                            : "text-muted-foreground hover:text-primary"
                    )}
                    
                    onClick = {onChangeStatus}
                >

                    {isCompleted ? (
                        <CheckCircle2 className="size-5"/>
                    ) :
                        (
                            <Circle className="size-5"/>
                        )}

                </Button>

                {/*hien thi va chinh sua Task */}
                <div className="flex-1 min-w-0">
                    {isEditting === true ? (
                        <Input
                            placeholder="Cần phải làm gì ?"
                            className="flex h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
                            type="text"
                            value={inputTilte}
                            onChange ={(e)=> setUpdateTaskTitle(e.target.value)}
                            onKeyPress = {handleKeyPress}
                            onBlur = {() => { 
                                setIsEditting(false)
                                onUpdate()
                            }}
                           

                        />
                    ) : (
                        <p className={cn("text-base trantision-all duration-200",
                            isCompleted
                                ? "line-through text-muted-foreground"
                                : "text-foreground"
                        )}>

                            {task.title}

                        </p>
                        )}


                    {/*Ngày tạo và ngày hoàn thành */}
                    <div className="flex items-center gap-2 mt-1">
                        <Calendar className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{new Date(task.createdAt.trim()).toLocaleString()}</span>
                        

                        {task.completedAt && (
                            <>
                                <span className="text-xs text-muted-foreground"> - </span>
                                <Calendar className="size-3 text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">{new Date(task.completedAt.trim()).toLocaleString()}</span>

                            </>
                        )}

                    </div>

                </div>

               


                {/*Nút chỉnh sửa và Xóa */}
                <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
                        onClick ={() => {
                            setIsEditting(true)
                            setUpdateTaskTitle(task.title)
                    
                        }}
                        
                    >
                        <SquarePen className="size-4" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
                        onClick={onDelete}

                    >
                        <Trash2 className="size-4" />

                    </Button>

                </div>

            </div>

        </Card>


    )
}

export default TaskCard