import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../../screens/Home";
import TaskItem from "../../screens/TaskItem";

const HomeStackNavigator = createNativeStackNavigator()

const HomeStack = () => {
    return (
        <HomeStackNavigator.Navigator>
            <HomeStackNavigator.Screen 
                name="Tasks" 
                component={Home}
                options={{
                    headerShown: false
                }}
            />
            <HomeStackNavigator.Screen 
                name="TaskItem" 
                component={TaskItem} 
            />
        </HomeStackNavigator.Navigator>
    )
}

export default HomeStack