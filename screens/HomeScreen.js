import React from 'react'
import { FlatList, ScrollView, StyleSheet, View } from 'react-native'
import { TaskItem } from '../components/TaskItem'
import { Button } from '../components/Button'
import { useTasks } from '../services/tasksContext'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function HomeScreen({ navigation }) {
  const { tasks } = useTasks()

  return (
      <View style={styles.container}>
        <Button onPress={() => navigation.navigate('AddTask')} label="Add new task" />

        <ScrollView>
          {tasks.map((task) => (
            <TaskItem title={task.title} completed={task.completed} id={task.id} key={task.id} />
          ))}
        </ScrollView>

        {/* <FlatList
          data={tasks}
          renderItem={({item}) => <TaskItem title={item.title} completed={item.completed} id={item.id} />}
          keyExtractor={item => item.id}
        /> */}
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  }
})
