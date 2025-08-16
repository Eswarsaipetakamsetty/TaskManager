import { StatusBar, StyleSheet, Text, View } from "react-native"
import { Button } from "react-native-paper"
import { useAuth } from "../context/AuthProvider"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "../context/ThemeProvider"
import { darkStyles } from "../themes/dark"
import { lightStyles } from "../themes/light"

const Profile = () => {
    const {logout, user} = useAuth()
    const navigator = useNavigation()
    const {theme, toggleTheme} = useTheme()

    const handleLogout = async () => {
        try {
            await logout()
            navigator.reset({
                index: 0,
            })
        } catch(error) {
            console.log("logout failed")
        }
    }
    return (
        <View
            style={[styles.container,
                theme === "dark" ? darkStyles.container : lightStyles.container
            ]}
        >
            <View
                style={styles.headingContainer}
            >
                <Text
                    style = {[styles.heading,
                        theme === "dark" ? darkStyles.text : lightStyles.text
                    ]}
                >
                    {user.name}
                </Text>
            </View>
            <View
                style = {styles.buttonContainer}
            >
                <Button
                    mode="contained"
                    onPress={toggleTheme}
                >   
                    Toggle Theme
                </Button>
                <Button
                    mode="contained"
                    onPress={handleLogout}
                >   
                    Log Out
                </Button>
            </View>
        </View>
    )
}

export default Profile

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        display: "flex",
        height: "100%"
    },
    headingContainer: {
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 30
    },
    heading:{
        fontSize: 20,
        fontWeight: 700,
    },
    buttonContainer: {
        marginVertical: 20,
        gap: 20
    }
})