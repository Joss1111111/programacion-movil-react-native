import React, { useState } from 'react' 
import { View, TextInput, TouchableOpacity, Text } from 'react-native';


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
        <View>
            <TextInput
                placeholder="Escribe una tarea..."
                placeholderTextColor="gray"
                value = {text}
                onChangeText = {setText} 
            />
            <TouchableOpacity onPress={handleAdd}>
                <Text>+</Text>
            </TouchableOpacity>
        </View>
    )
}