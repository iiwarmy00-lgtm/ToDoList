import './App.css'
import {TaskType, Todolist} from "./Todolist.tsx";

function App() {
    const todolistTitle_1 = "What to learn"
    const todolistTitle_2 = "What to buy"
    const todolistTitle_3 = "What to read"

    const tasks_1: TaskType[] = [
        {id: 1, title: "HTML", isDone: true},
        {id: 2, title: "CSS", isDone: true},
        {id: 3, title: "JS", isDone: false},
    ]

    const tasks_2: TaskType[] = [
        {id: 4, title: "Bread", isDone: false},
        {id: 5, title: "Water", isDone: false},
        {id: 6, title: "Salt", isDone: false},
    ]

    const tasks_3: TaskType[] = []

    return (
        <div className="app">
            <Todolist title={todolistTitle_1} tasks={tasks_1}/>
            <Todolist title={todolistTitle_2} tasks={tasks_2}/>
            <Todolist title={todolistTitle_3} tasks={tasks_3}/>
        </div>
    )
}

export default App
