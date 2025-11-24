import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import TaskInput from './components/TaskInput';
import { HomeScreen } from './screens/HomeScreen';

export default function App() {



  return (
    <View style={{flex: 1, marginTop: 40}}>
      <StatusBar />
      <HomeScreen />
    </View>
  );
}
