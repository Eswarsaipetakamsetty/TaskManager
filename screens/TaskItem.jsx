import { useLayoutEffect } from "react"
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native"
import { Card } from "react-native-paper"
import timeAgo from "../utils/time_ago"

const TaskItem = ({route, navigation}) => {
    const {id, title, description, status, created_at} = route.params
    useLayoutEffect(() => {
        navigation.setOptions({
            title: title
        })
    }, [navigation, title])
    return (
        <SafeAreaView
            style = {styles.container}
        >
            <Card
                mode="contained"
            >
                <Card.Title title={title} />
                <Card.Content>
                    <Text variant="titleLarge">{description}</Text>
                    <Text variant="bodyMedium">{timeAgo(created_at)}</Text>
                </Card.Content>
            </Card>
        </SafeAreaView>
    )
}

export default TaskItem

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 20
    }
})