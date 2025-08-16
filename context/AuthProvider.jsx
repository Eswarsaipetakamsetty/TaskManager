import axios from "axios"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"


const AuthContext = createContext({
    isLoggedIn: false,
    user: null,
    userCreds: null,
    login: async(email, password) => {},
    signup: async(name, email, password) => {},
    logout: async() => {},
})

export const useAuth = () => useContext(AuthContext)

axios.defaults.baseURL = "https://071818c51266.ngrok-free.app"

const storeDataInStorage = async (token) => {
    try {
        await AsyncStorage.setItem("token", token)
    } catch(error) {
        console.log(error)
        throw error
    }
}

const getTokenFromDevice = async () => {
    try {
        const token = await AsyncStorage.getItem("token")
        return token
    } catch(error) {
        console.log(error)
        throw error
    }
}

const deleteTokenFromDevice = async () => {
    try {
        AsyncStorage.removeItem("token")
    } catch(error) {
        console.log(error)
        throw error
    }
}

const AuthProvider = ({children}) => {
    const [token, setToken] = useState(null) 
    useEffect(()=>{
        async function fetchToken() {
            const storedToken = await getTokenFromDevice()
            setToken(storedToken)
        }
        fetchToken()
    }, [])

    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [user, setUser] = useState(null)
    const [userCreds, setUserCreds] = useState({email: ""})
    const [loading, setLoading] = useState(true)

    const login = async (email, password) => {
        try {
            const response = await axios.post("/auth/login", {
                email,
                password
            })
            const data = response.data
            setIsLoggedIn(true)
            setUser(data.user)
            await storeDataInStorage(data.token)
            console.log("user logged in")
        } catch (error) {
            console.log(error)
            throw error
        }
    }
    const signup = async (name, email, password) => {
        try {
            const response = await axios.post("/auth/register", {
                name,
                email,
                password
            })
            const data = response.data
            setUser(data.user)
            setIsLoggedIn(true)
            await storeDataInStorage(data.token)
        } catch (error) {
            console.log(error)
            throw error
        }
    } 

    const logout = async () => {
        setToken(null)
        setIsLoggedIn(false)
        await deleteTokenFromDevice()
        setUser(null)
        setUserCreds({email: ""})
    }

    useEffect(()=>{
        async function validate() {
            
            if(!token) {
                setLoading(false)
                setUser(null);
                setLoading(false);
                return
            }
            try {
                const res = await axios.get("/auth/verify_token", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                if(res.status == 200){
                    console.log("token exists")
                    setIsLoggedIn(true)
                    setUser(res.data)
                }
            } catch(error) {
                console.log(error)
                setIsLoggedIn(false)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }
        validate()
    }, [token])

    if(loading) {
        return null
    }

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                user,
                userCreds,
                login,
                signup,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider