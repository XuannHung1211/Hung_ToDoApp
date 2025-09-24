import { useEffect, useState } from "react";
import  AddTask  from "../components/AddTask";
import  DateTimeFilter  from "../components/DateTimeFilter";
import  Footer  from "../components/Footer";
import  Header  from "../components/Header";
import  StatsAndFilter  from "../components/StatsAndFilter";
import  TaskList  from "../components/TaskList";
import  TaskListPagination  from "../components/TaskListPagination";
import axios from "axios";
import api from "../lib/axios";
import { visibleTaskLimit } from "../lib/data";
export default function HomePage() {

    const [taskBuffer , setTaskBuffer] = useState([])
    const [activeTaskCount , setActiveTaskCount] = useState(0)
    const [completeTaskCount ,setCompleteTaskCount] = useState(0)
    const [filter , setFilter] = useState(false)
    const [dateQuery , setDateQuery] = useState("today")
    const [page , setPage] = useState(1)

   useEffect(() => {
    fetchTask();
   } , [dateQuery]) 

    const fetchTask = async () => {
        try {
            const res = await api.get(`/tasks?${dateQuery}`)
            setTaskBuffer(res.data.tasks)
            setActiveTaskCount(res.data.activeCount)
            setCompleteTaskCount(res.data.completeCount)
          

        } catch (error) {
            console.log(error)
            toast.error("Lỗi xảy ra khi truy xuất task")
        }
    }

    const handleTaskChange = () => {
        fetchTask()
    }

    const handleNext = () => {
        if(page < totalPages){
            setPage((pre) => pre + 1)
        }
    }

    const handlePre = () => {
        if(page > 1){
            setPage((pre) => pre -1)
        }
    }

    const handlePageChange = (newPage) => {
        setPage(newPage)
    }

    //bien 
    const filterTask = taskBuffer.filter((task) => {
        switch(filter){
            case "active" : 
                return task.status === "active"
            case "completed":
                return task.status === "complete"
            default :
                return true 
        }
    })

    const visibleTask = filterTask.slice(
        (page-1)* visibleTaskLimit , //bat dau tu
        page *  visibleTaskLimit        // ket thuc tu
    )

    if(visibleTask.length === 0){
        handlePre()
    }
    
    const totalPages = Math.ceil(filterTask.length / visibleTaskLimit)

    return (

        <div className="min-h-screen w-full relative">
            {/* Aurora Dream Diagonal Flow */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: `
         radial-gradient(ellipse 80% 60% at 5% 40%, rgba(175, 109, 255, 0.48), transparent 67%),
         radial-gradient(ellipse 70% 60% at 45% 45%, rgba(255, 100, 180, 0.41), transparent 67%),
         radial-gradient(ellipse 62% 52% at 83% 76%, rgba(255, 235, 170, 0.44), transparent 63%),
         radial-gradient(ellipse 60% 48% at 75% 20%, rgba(120, 190, 255, 0.36), transparent 66%),
         linear-gradient(45deg, #f7eaff 0%, #fde2ea 100%)
      `,
                }}
            />
            {/* Your content goes here */}
            <div className="container pt-9 -mx-auto relative z-10">
                <div className="w-full max-w-2xl p-6 mx-auto space-y-6">

                {/*Dau trang*/}
                    <Header />

                {/*Add task */}
                    <AddTask
                    handleNewTaskAdded={handleTaskChange}
                    />

                {/*Thong ke va bo loc*/}
                    <StatsAndFilter  
                    completedTaskCount={completeTaskCount}
                    activeTaskCount={activeTaskCount}
                    filter={filter}
                    setFilter={setFilter}  
                    
                    />

                {/*Danh sach nhiem vu*/}
                    <TaskList
                    filteredTask = {visibleTask}
                    filter={filter}
                    refetchTask={handleTaskChange}
                    />

                {/*Phan trang va loc theo Date*/}
                    <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                        <TaskListPagination
                        handleNext={handleNext}
                        handlePre={handlePre}
                        handlePageChange={handlePageChange}
                        page={page}
                        totalPages={totalPages}
                        />
                        <DateTimeFilter 
                        dateQuery = {dateQuery}
                        setDateQuery={setDateQuery}
                        />

                    </div>

                {/*Chan trang*/}
                    <Footer
                    activeTaskCount={activeTaskCount}
                    completedTaskCount = {completeTaskCount}
                    />



                </div>

            </div>
        </div>


    )
}