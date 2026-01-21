import { createContext, useContext, useState } from "react";

export const tasksContext = createContext({
  tasks: [],
  setTasks: () => {}
})

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([
    {
      title: 'First task',
      completed: false,
      id: 1
    }
  ])

  return (
    <tasksContext.Provider value={{ setTasks, tasks }}>
      {children}
    </tasksContext.Provider>
  )
}

export function useTasks() {
  return useContext(tasksContext)
}