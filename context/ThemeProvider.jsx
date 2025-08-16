import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme, StatusBar } from "react-native";
import { darkTheme } from "../themes/dark";
import { lightTheme } from "../themes/light";
import * as NavigationBar from "expo-navigation-bar"

const ThemeContext = createContext({
    theme: "light",
    changeToDark: ()=>{},
    changeToLight: ()=>{},
    toggleTheme: ()=>{}
})

export const useTheme = () => useContext(ThemeContext)

const ThemeProvider = ({children}) => {
    const systemTheme = useColorScheme()
    const [theme, setTheme] = useState(systemTheme || "light")

    const currentTheme = theme === "dark" ? darkTheme : lightTheme
    useEffect(()=>{
        const loadTheme = async () => {
            const storedTheme = await AsyncStorage.getItem("theme")
            if(storedTheme) {
                setTheme(storedTheme)
            } else {
                setTheme(systemTheme || "light")
            }
        }

        loadTheme()
        if (theme === "dark") {
            NavigationBar.setBackgroundColorAsync("#000000")
            NavigationBar.setButtonStyleAsync("light")
        } else {
            NavigationBar.setBackgroundColorAsync("#ffffff")
            NavigationBar.setButtonStyleAsync("dark")
        }

    }, [systemTheme])

    const changeToDark = async () => {
        setTheme("dark")
        await AsyncStorage.setItem("theme", "dark")
    }

    const changeToLight = async () => {
        setTheme("light")
        await AsyncStorage.setItem("theme", "light")
    }

    const toggleTheme = async () => {
        const newTheme = theme === "dark" ? "light" : "dark";
        setTheme(newTheme);
        await AsyncStorage.setItem("theme", newTheme);
    }


    return (
        <ThemeContext.Provider
            value={{
                theme,
                changeToDark,
                changeToLight,
                toggleTheme
            }}
        >
            <StatusBar
                barStyle={currentTheme.statusBar}
                backgroundColor={currentTheme.statusBarBg}
            />
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider