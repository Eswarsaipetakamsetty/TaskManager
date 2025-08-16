import { useState } from "react"
import { Text, View, StyleSheet } from "react-native"
import { Button, TextInput } from "react-native-paper"
import { useAuth } from "../context/AuthProvider"

var user = {
    email: "",
    password: ""
}

const Login = () => {
    const {login} = useAuth()
    const [data, setData] = useState(user)
    const [hidePassword, setHidePassword] = useState(true)
    const handleChange = (field, value) => {
        setData((prev)=> ({
            ...prev,
            [field]: value
        }))
    }

    const handleSubmit = async () => {
        try {
            console.log("Logging in..")
            await login(data.email, data.password)
        } catch(error) {
            console.log(error)
        }
    }
    
    return (
        <View style = {styles.container}>
            <Text style = {styles.heading}>Login</Text>
            <View style = {styles.form_container}>
                <TextInput
                    label={"Email"}
                    value={data.email}
                    onChangeText={(text) => handleChange("email", text)}
                />
                <TextInput
                    label="Password"
                    value={data.password}
                    secureTextEntry={hidePassword}
                    onChangeText={(text)=> handleChange("password", text)}
                    right={
                        <TextInput.Icon 
                            icon={hidePassword ? "eye" : "eye-off"}
                            onPress={()=>setHidePassword(!hidePassword)}
                        />
                    }
                />
                <Button
                    style = {styles.button}
                    mode="contained"
                    onPress={handleSubmit}
                >
                    Login
                </Button>
            </View>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({
    container: {
        display: "flex",
        marginTop: 60,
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
    form_container: {
        gap: 10,
        marginHorizontal: 10,
        marginVertical: 10
    },
    input: {
        borderRadius: 15
    },
    button:{
        marginVertical: 20
    },
})