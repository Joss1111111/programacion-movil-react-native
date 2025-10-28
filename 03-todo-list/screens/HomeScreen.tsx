import React from 'react'
import { Text, View } from 'react-native';
import TaskInput from '../components/TaskInput';
import { useTask } from '../state/useTask';

export const HomeScreen = () => {
    const { tasks, addTask, deleteTask } = useTask();
    return (
        <View>
            <Text>Mis Tareas</Text>
            <TaskInput onAdd={addTask}></TaskInput>
        </View>
    )
}


export default HomeScreen
