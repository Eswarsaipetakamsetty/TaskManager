import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Home from "../../screens/Home"
import Profile from "../../screens/Profile"
import CreateTask from "../../screens/CreateTask"
import HomeIcon from "react-native-vector-icons/Entypo"
import HomeStack from "./HomeStack"
import { useTheme } from "../../context/ThemeProvider"

const HomeTab = createBottomTabNavigator()

const HomeTabNavigator = () => {
    const {theme} = useTheme()
    return (
        <HomeTab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarInactiveBackgroundColor: theme === "dark" ? "black" : "white",
                tabBarActiveBackgroundColor: theme === "dark" ? "black" : "white",
                tabBarActiveTintColor: theme === "dark" ? "white" : "black",
            }}
        >
            <HomeTab.Screen 
                name="Home" 
                component={HomeStack}
                options={{
                    tabBarIcon: ({color, size})=>(
                        <HomeIcon 
                            name="home"
                            size = {size}
                            color = {color}
                        />
                    )
                }}
            />
            <HomeTab.Screen 
                name="CreateTask" 
                component={CreateTask} 
                options={{
                    tabBarIcon: ({color, size})=>(
                        <HomeIcon 
                            name="add-to-list"
                            size = {size}
                            color = {color}
                        />
                    )
                }}
            />
            <HomeTab.Screen 
                name="Profile" 
                component={Profile}
                options={{
                    tabBarIcon: ({color, size})=>(
                        <HomeIcon 
                            name="user"
                            size = {size}
                            color = {color}
                        />
                    )
                }}
            />
        </HomeTab.Navigator>
    )
}

export default HomeTabNavigator