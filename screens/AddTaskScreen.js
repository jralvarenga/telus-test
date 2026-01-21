import React, { useState } from 'react'
import { View, StyleSheet, TextInput } from 'react-native'
import { useTasks } from '../services/tasksContext'
import { Button } from '../components/Button'

export default function AddTaskScreen({ route, navigation }) {
  const { setTasks, tasks } = useTasks()
  const [title, setTitle] = useState('')

  function createNewTask() {
    setTasks([...tasks, { title, completed: false, id: tasks.length + 1 }])
    navigation.goBack()
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder='Give this task a title'
        style={styles.input}
        value={title}
        onChangeText={text => setTitle(text)}
      />

      <Button onPress={createNewTask} label={'Create task'} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 10
  },
  input: {
    width: '100%',
    backgroundColor: '#c7c7c7',
    padding: 13,
    borderRadius: 10
  }
})
