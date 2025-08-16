import { FlatList, SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native"
import { useTask } from "../context/TasksProvider"
import ListItem from "../components/ListItem"
import { FAB, SegmentedButtons } from "react-native-paper"
import { useState } from "react"
import { useTheme } from "../context/ThemeProvider"
import { lightStyles } from "../themes/light"
import { darkStyles } from "../themes/dark"


const Home = ({route, navigation}) => {
    const {theme} = useTheme()
    const {tasks, pendingTasks, completedTasks} = useTask()
    const [value, setValue] = useState('all')
    const handleClick = () => {
        navigation.navigate("CreateTask")
    }

    const getFilteredTasks = () => {
        if(value == "pending") return pendingTasks
        else if(value == "completed") return completedTasks
        else return tasks
    }

    return (
        <SafeAreaView
            style = {[
                styles.container,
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
                    My Tasks
                </Text>
            </View>
            <SegmentedButtons
                value={value}
                onValueChange={setValue}
                theme={{
                    colors: {
                        primary: theme === "dark" ? "grey" : "violet",
                        secondaryContainer: theme === "dark" ? "grey" : "violet",
                        outline: theme === "dark" ? "grey": "violet",
                        onSecondaryContainer: theme === "dark" ? "black" : "white",
                        onSurface: theme === "dark" ? "white" : "black",
                    }
                }}
                buttons={[
                    { 
                        value: 'all', 
                        label: 'All',
                    },
                    {
                        value: 'completed',
                        label: 'Completed',
                    },
                    {
                        value: 'pending',
                        label: 'Pending',
                    },
                ]}
            />
            <FAB
                icon={"plus"}
                onPress={handleClick}
                style = {styles.fab}
                color="white"
            />
            <FlatList
                style = {styles.flatList}
                showsVerticalScrollIndicator={false}
                data = {getFilteredTasks()}
                renderItem={({item})=> (
                    <ListItem
                        title={item.title} 
                        description={item.description}
                        created_at={item.created_at}
                        status={item.status}
                        id={item.id}
                    />)}
                keyExtractor={item=> item.id}
            />
        </SafeAreaView>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingVertical: 15,
        display: "flex",
        justifyContent: "center",
        height: "100%"
    },
    headingContainer: {
        justifyContent: "center",
        alignItems: "center",
        paddingVertical: 30
    },
    heading:{
        fontSize: 20,
        fontWeight: 700,
    },
    fab: {
        backgroundColor: "brown",
        width: 55,
        borderRadius: 50,
        position: "absolute",
        bottom: 40,
        right: 16,
        zIndex: 1,
        elevation: 10
    },
    flatList: {
        marginBottom: 30
    }
})
