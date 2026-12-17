import { View, Image, TextInput } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme';
import Waves from '@/components/Waves';
import Button from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';


const AddTask = () => {

  const { setTodos, todos } = useApp();

  const [title, setTitle] = React.useState("");

  const handleAddTask = () => {
    if (!title.trim()) return;
    setTodos([
      ...todos,
      {
        id: todos.length
        ? todos[todos.length-1].id + 1
        : 1,
        title,
        checked: true
      }
    ])
    setTitle("");
    router.navigate("/(flow)/PickTasks")
  }

  return (
    <View className='w-full h-full bg-background'>

      <View className='absolute z-1 items-center justify-center w-full top-[20%]'>
        <View className='bg-foreground rounded-3xl w-[70%] p-5 justify-center items-center shadow-2xl'>
          <View className='bg-white rounded-full px-2 flex-row items-center w-[80%]'>
            <TextInput
              autoFocus
              value={title}
              placeholder='New Task'
              className='flex-1'
              placeholderTextColor={Colors.primary}
              returnKeyType='done'
              onChangeText={setTitle}
              style={{ fontSize: 16 }}
            />
          </View>
        </View>

      </View>

      <View className='w-full h-[40%]'>
        <Image source={require("../../assets/images/sun.png")} className='w-50 h-50' />
        <Waves></Waves>
      </View>
      <View className='w-full h-[60%] relative items-center justify-center'>
        <LinearGradient
          colors={[Colors.primary, "#000"]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{ flex: 1, width: "100%" }}
          className='items-center'
        >
          <View className='w-[90%] justify-center pt-20 items-center' >
            <Button text='Add Task' onPress={handleAddTask} />
          </View>
        </LinearGradient>
      </View>
    </View>
  )
}

export default AddTask