import { useNavigation } from "@react-navigation/native"
import { StatusBar, Text } from "react-native"
import { StyleSheet, View} from "react-native"
import { Button } from "react-native-paper"

const RootScreen = () => {
    const navigation = useNavigation()
    const onSignUp = () => {
        navigation.navigate("Signup")
    }
    const onLogin = () => {
        navigation.navigate('Login')
    }
    return (
        <View style = {styles.container}>
            <Text
                style={styles.heading}
            >
                Welcome..!
            </Text>
            <View 
                style = {styles.button_container}
            >
                <Button 
                    mode="contained"
                    onPress={onSignUp}
                >
                    Sign Up    
                </Button>
                <Button 
                    mode="contained"
                    onPress={onLogin}
                >
                    Login  
                </Button>
            </View>
        </View>
    )
}

export default RootScreen

const styles = StyleSheet.create({
    container: {
        display: "flex",
        flex: 1,
        justifyContent: "center",
        flexDirection: "column",
        marginHorizontal: 10,
        gap: 10
    },
    heading: {
        textAlign: "center",
        fontSize: 30,
        fontFamily: "sans-serif",
        fontWeight: 700
    },
    button_container: {
        gap: 10
    }
})