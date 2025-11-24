import React from 'react'
import { Text, View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import TaskInput from '../components/TaskInput';
import { useTask } from '../state/useTask';

export const HomeScreen = () => {
    const { tasks, addTask, deleteTask } = useTask();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Mis Tareas</Text>
            <TaskInput onAdd={addTask}></TaskInput>

            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.taskItem}>
                        <Text style={styles.taskText}>{item.title}</Text>
                        <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => deleteTask(item.id)}
                        >
                            <Text style={styles.deleteText}>-</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>No hay tareas disponibles</Text>
                }
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        paddingHorizontal: 20,
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 20,
    },
    taskItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    taskText: {
        fontSize: 16,
        color: "#333",
        flex: 1,
    },
    deleteButton: {
        backgroundColor: '#ff3b30',
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    deleteText: {
        fontSize: 18,
        color: 'white',
        fontWeight: 'bold',
        lineHeight: 18,
    },
    emptyText: {
        textAlign: 'center',
        color: '#666',
        fontSize: 16,
        marginTop: 40,
        fontStyle: 'italic',
    }
});