import { useState } from "react"
import { Text, View, StyleSheet } from "react-native"
import { Button, TextInput } from "react-native-paper"

var user = {
    email: "",
    name: "",
    password: ""
}

const SignUp = () => {
    const [data, setData] = useState(user)
    const [hidePassword, setHidePassword] = useState(true)
    const handleChange = (field, value) => {
        setData((prev)=> ({
            ...prev,
            [field]: value
        }))
    }
    
    return (
        <View style = {styles.container}>
            <Text style = {styles.heading}>Sign Up</Text>
            <View style = {styles.form_container}>
                <TextInput
                    label={"Email"}
                    value={data.email}
                    onChangeText={(text) => handleChange("email", text)}
                />
                <TextInput
                    label={"Name"}
                    value={data.name}
                    onChangeText={(text) => handleChange("name", text)}
                />
                <TextInput
                    label="Password"
                    secureTextEntry={hidePassword}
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
                >
                    Sign Up
                </Button>
            </View>
        </View>
    )
}

export default SignUp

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