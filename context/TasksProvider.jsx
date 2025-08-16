import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TaskContext = createContext({
    tasks: [],
    completedTasks: [],
    pendingTasks: [],
    addTask: async(title, description)=>{},
    getAllTasks: async()=>{},
    changeStatus: async(id)=>{},
    deleteTask: async(id)=>{}
})

export const useTask = () => useContext(TaskContext)

axios.defaults.baseURL = "https://88290cab685c.ngrok-free.app"

const getTokenFromDevice = async () => {
    try {
        const token = await AsyncStorage.getItem("token")
        return token
    } catch(error) {
        console.log(error)
        throw error
    }
}

const TaskProvider = ({children}) => {
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)
    const [tasks, setTasks] = useState([])
    const [pendingTasks, setPendingTasks] = useState([])
    const [completedTasks, setCompletedTasks] = useState([])

    const addTask = async (title, description) => {
        const token = await getTokenFromDevice()
        try {
            const response = await axios.post("/tasks/create", {
                title,
                description
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if(response.status !== 201) {
                setError(response.data.message)
                throw new Error(response.data.message)
            }
            setTasks((prev)=>[response.data, ...prev])
            setPendingTasks((prev)=>[response.data, ...prev])
        } catch(error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

    const getAllTasks = async () => {
        console.log("getting tasks...")
        const token = await getTokenFromDevice()
        try {
            const response = await axios.get("/tasks", {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.status !== 200) {
                setError(response.data.message)
            } 
            const allTasks = response.data
            setTasks(allTasks)
            setPendingTasks(allTasks.filter(t=>t.status === "pending"))
            setCompletedTasks(allTasks.filter(t=>t.status === "completed"))
        } catch (error) {
            setError(error)
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const changeStatus = async (id) => {
        const token = await getTokenFromDevice()
        try {
            const response = await axios.get(`/tasks/status/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.status == 200) {
                const updatedTasks = tasks.map(task=>
                    task.id === id? {...task, status: "completed" }: task
                )
                setTasks(updatedTasks)
                setPendingTasks(updatedTasks.filter(t=>t.status === "pending"))
                setCompletedTasks(updatedTasks.filter(t=>t.status === "completed"))
            }
        } catch(error) {
            console.log(error)
        }
    }

    const deleteTask = async(id) => {
        const token = await getTokenFromDevice()
        try {
            const response = await axios.delete(`/tasks/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.status == 204) {
                const updatedTasks = tasks.filter(t=>t.id !== id)
                setTasks(updatedTasks)
                setPendingTasks(updatedTasks.filter(t=>t.status === "pending"))
                setCompletedTasks(updatedTasks.filter(t=>t.status === "completed"))
                setError("")
            } else {
                console.log(response.data.message)
                setError(response.data.message)
            }
        } catch(error) {
            console.log(error)
            setError(error.message || "something went wrong")
        }
    }

    useEffect(()=>{
        getAllTasks()
    }, [])

    return (
        <TaskContext.Provider
            value={{
                tasks,
                pendingTasks,
                completedTasks,
                getAllTasks,
                addTask,
                changeStatus,
                deleteTask
            }}
        >
            {children}
        </TaskContext.Provider>
    )
}

export default TaskProvider

