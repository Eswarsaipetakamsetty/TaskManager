import { useState } from "react"
import { Pressable, SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native"
import { Button, TextInput } from "react-native-paper"
import { useTask } from "../context/TasksProvider"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "../context/ThemeProvider"
import { darkStyles } from "../themes/dark"
import { lightStyles } from "../themes/light"

const CreateTask = () => {
    const {theme} = useTheme()
    const navigation = useNavigation()
    const {addTask} = useTask()
    const [height, setHeight] = useState(40)
    const [task, setTask] = useState({
        title: "",
        description: ""
    }) 

    const handleChange = (field, value) => {
        setTask((prev)=>({
            ...prev,
            [field]: value
        }))
    }

    const handleSubmit = async() => {
        try {
            console.log("creating task")
            await addTask(task.title, task.description)
            setTask({
                title: "",
                description: ""
            })
            navigation.navigate("Home")
        } catch(error) {
            console.log(error)
            throw error
        }
    }
    return (
        <SafeAreaView
            style = {[styles.container,
                theme === "dark" ? darkStyles.container : lightStyles.container
            ]}
        >   
            <View
                style = {styles.headingContainer}
            >
                <Text
                    style = {[styles.heading,
                        theme === "dark" ? darkStyles.text : lightStyles.text
                    ]}
                >
                    Create Task
                </Text>
            </View>
            <View
                style = {styles.inputContainer}
            >
                <TextInput
                    label={"Title"}
                    mode="outlined"
                    value={task.title}
                    onChangeText={(text)=>handleChange("title",text)}
                    style = {[
                        theme === "dark" ? thisdarkStyles.inputBox : thislightStyles.inputBox
                    ]}
                />
                <TextInput
                    label={"Description"}
                    mode="outlined"
                    value={task.description}
                    onChangeText={(text)=>handleChange("description",text)}
                    multiline = {true}
                    onContentSizeChange={(event)=>{
                        setHeight(event.nativeEvent.contentSize.height)
                    }}
                    style = {[
                        {height: Math.max(30, height),},
                        theme === "dark" ? thisdarkStyles.inputBox : thislightStyles.inputBox       
                    ]}
                />
            <Button
                mode="contained"
                onPress={handleSubmit}
            >
                Create
            </Button>
            </View>
        </SafeAreaView>
    )
}

export default CreateTask

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        display: "flex",
        height: "100%"
    },
    headingContainer: {
        alignItems: "center",
        marginVertical: 30,
        flexDirection: "row",
        justifyContent: "center"
    },
    heading:{
        fontSize: 20,
        fontWeight: 700,
    },
    inputContainer: {
        justifyContent: "center",
        gap: 20,
        margin: 10,
        marginVertical: 20
    },
})

const thisdarkStyles = StyleSheet.create({
    inputBox: {
        backgroundColor: "grey",
    }
})

const thislightStyles = StyleSheet.create({
    inputBox: {
        backgroundColor: "white"
    }
})