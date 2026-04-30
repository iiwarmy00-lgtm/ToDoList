import {Button} from "./Button.tsx";

export type TaskType = {
    id: number,
    title: string,
    isDone: boolean,
}

type PropsType = {
    title: string,
    tasks: TaskType[],
}


export const Todolist = (props: PropsType) => {

    const tasksList = props.tasks.length === 0
        ? <span>Tasks list is empty</span>
        : <ul>
            {
                props.tasks.map((task: TaskType) => {
                    return (
                        <li key={task.id}>
                            <input type="checkbox" checked={task.isDone}/> <span>{task.title}</span>
                        </li>
                    )
                })
            }
        </ul>

    return (
        <div>
            <h3>{props.title}</h3>
            <div>
                <input/>
                <Button title = "+"/>
            </div>
            {tasksList}
            <div>
                <Button title = "All"/>
                <Button title = "Active"/>
                <Button title = "Completed"/>
            </div>
        </div>
    )
}