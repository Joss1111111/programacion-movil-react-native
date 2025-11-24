import React, { useState } from 'react'; 
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = {
    onAdd: (title: string) => void;
}
export default function TaskInput({ onAdd }: Props) {
    const [text, setText] = useState("");
    const handleAdd = () => {
        onAdd(text);
        setText("");
    }
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Escribe una tarea..."
                placeholderTextColor="gray"
                value={text}
                onChangeText={setText} 
            />
            <TouchableOpacity onPress={handleAdd} style={styles.button}>
                <Text style={styles.addText}>+</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBlockEnd: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        paddingVertical: 12,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 12,
    },
    button: {
        backgroundColor: '#007AFF',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addText: {
        color: "white",
        fontSize: 20,
        fontWeight: 'bold',
    }
});