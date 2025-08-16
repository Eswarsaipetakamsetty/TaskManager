import { StyleSheet, Vibration } from "react-native"
import { Card, Text, Avatar, Menu } from "react-native-paper"
import PendingIcon from "react-native-vector-icons/MaterialIcons"
import CompletedIcon from "react-native-vector-icons/Ionicons"
import { useTask } from "../context/TasksProvider"
import { useState } from "react"
import timeAgo from "../utils/time_ago"
import { useNavigation } from "@react-navigation/native"
import { useTheme } from "../context/ThemeProvider"


const ListItem = ({title, description, created_at, status, id}) => {
    const {theme} = useTheme()
    const navigation = useNavigation()
    const [visible, setVisible] = useState(false)
    const [menuPosition, setMenuPosition] = useState({x:0, y:0})
    const {changeStatus, deleteTask} = useTask()
    const handleChange = () => {
        changeStatus(id)
        closeMenu()
    }

    const handleDelete = () => {
        deleteTask(id)
        closeMenu()
    }

    const openMenu = (event) => {
        Vibration.vibrate(50)
        setMenuPosition({x: event.nativeEvent.pageX, y: event.nativeEvent.pageY})
        setVisible(true)
    }

    const closeMenu = () => {
        setVisible(false)
    }

    const handlePress = () => {
        navigation.navigate("TaskItem", {
            id,
            title, 
            description,
            status,
            created_at
        })
    }

    return (
        <>
            <Menu
                visible={visible}
                onDismiss={closeMenu}
                anchor={{x: menuPosition.x, y: menuPosition.y}}
            >
                <Menu.Item onPress={handleChange} title="Completed" />
                <Menu.Item onPress={handleDelete} title="Delete" />
            </Menu>
            <Card
                style = {[styles.container,
                    theme === "dark" ? darkStyles.container : lightStyles.container
                ]}
                mode="outlined"
                onLongPress={(e)=>openMenu(e)}
                onPress={handlePress}
            >
                <Card.Title 
                    style = {[styles.title,

                    ]}
                    title={title}
                    titleVariant={"headlineSmall"}
                    left={() => 
                    <Avatar.Text size={40} label={title[0]} 
                        style={{
                            backgroundColor: theme === "dark" ? "#EAD1DC" : "purple"
                        }}
                    />}
                    right={()=>(status === "pending" ? 
                        <PendingIcon 
                            name = "pending" 
                            color = {theme == "dark" ? "#820000" : "#FF0000"} 
                            size={24}
                            style={{marginRight: 10}}
                            onPress = {(e)=>openMenu(e)}
                        />
                        :
                        <CompletedIcon 
                            name="checkmark-circle" 
                            color={theme == "dark" ? "#9AFF9A" : "#006800"} 
                            size={24}
                            style={{marginRight: 10}}
                        />
                        )
                        
                    }
                />
                <Card.Content>
                    <Text
                        variant="bodyLarge"
                    >
                        {description}
                    </Text>
                    <Text
                        variant="bodyMedium"
                        style = {styles.time}
                    >
                        {timeAgo(created_at)}
                    </Text>
                </Card.Content>
            </Card>
        </>
    )
}

export default ListItem

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        marginHorizontal: 5,
    },
    time: {
        color: "grey"
    }
})

const darkStyles = StyleSheet.create({
    container: {
        backgroundColor: "grey"
    }
})

const lightStyles = StyleSheet.create({
    container: {
        backgroundColor: "pink"
    }
})