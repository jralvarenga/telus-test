import { StyleSheet, Text, View } from "react-native"
import { Button } from "./Button"
import { useTasks } from "../services/tasksContext"

export function TaskItem({ title, completed, id }) {
  const {tasks, setTasks} = useTasks()

  function completeTask() {
    let newArr = tasks
    newArr = newArr.map((item) => {
      if (id == item.id) {
        return {
          ...item,
          completed: true
        }
      }
      return item
    })

    setTasks(newArr)
  }

  return (
    <View style={styles.item}>
      <Text style={styles.title}>{title}</Text>

      {completed ? (
        <View>
          <Text>Completed</Text>
        </View>
      ) : (
        <View>
          <Button onPress={completeTask} label={'Complete'} />
        </View>
      )}
    </View>
  )
}


const styles = StyleSheet.create({
  item: {
    backgroundColor: '#c7c7c7',
    padding: 10,
    marginVertical: 8,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center'
  },
  title: {
    fontSize: 16,
  },
})