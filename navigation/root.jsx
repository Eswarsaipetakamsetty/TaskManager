import { createNativeStackNavigator } from "@react-navigation/native-stack"
import RootScreen from "../screens"
import SignUp from "../screens/SignUp"
import Login from "../screens/Login"
import { NavigationContainer } from "@react-navigation/native"
import { useAuth } from "../context/AuthProvider"
import HomeTabNavigator from "./components/HomeTab"

const Stack = createNativeStackNavigator()
const RootNavigator = () => {
    const {isLoggedIn} = useAuth()
    return (
        <NavigationContainer>
            <Stack.Navigator>
                {!isLoggedIn?
                (   
                    <>
                        <Stack.Screen name="Root" component={RootScreen} options={{
                                headerShown: false
                            }}
                        />
                        <Stack.Screen 
                            name="Signup" 
                            component={SignUp}
                        />
                        <Stack.Screen
                            name="Login"
                            component={Login}
                        />
                    </>
                ) : 
                (
                    <>
                        <Stack.Screen
                        options={{
                            headerShown: false
                        }}
                            name="Feed"
                            component={HomeTabNavigator}
                        />
                    </>
            )}
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigator