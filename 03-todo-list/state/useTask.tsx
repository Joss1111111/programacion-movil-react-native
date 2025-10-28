import React, { useState } from 'react'
import { Task } from '../models/Task';

export function useTask() {
    const [tasks, setTask] = useState<Task[]>([]);

    const addTask = (title: string) => {
        if (title.trim() === "") return;
        const newTask: Task = { id: Date.now().toString(), title: title }
        setTask((prev) => [...prev, newTask])
    }

    const deleteTask = (id: string) => {
        setTask((prev) => prev.filter((t) => t.id != id));
    }
    return {tasks, addTask, deleteTask};
}
