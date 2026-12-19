import { View, Image, TextInput, TouchableOpacity, Modal } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme';
import Waves from '@/components/Waves';
import Button from '@/components/Button';
import { useApp } from '@/context/AppContext';
import { router } from 'expo-router';
import Ionicons from '@react-native-vector-icons/ionicons';
import ThemedText from '@/components/ThemedText';
import { TimeWheel } from '@/components/TimeWheel';
import { formatTime, getCurrentMinutesPlus5Minutes } from '@/utils/utils';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const tabs: { icon: IconName, title: string, link: "start" | "duration" | "none" }[] = [
  { icon: "close", title: "None", link: "none" },
  { icon: "time-outline", title: "Start - End", link: "start" },
  { icon: "timer-outline", title: "Duration", link: "duration" },
]

const AddTask = () => {

  const { setTodos, todos } = useApp();

  const [title, setTitle] = React.useState("");

  const [type, setType] = React.useState<"start" | "duration" | "none">("none");
  const [startTime, setStartTime] = React.useState(getCurrentMinutesPlus5Minutes);
  const [endTime, setEndTime] = React.useState<number>(
    (getCurrentMinutesPlus5Minutes() + 60) % (24 * 60)
  );
  const [editingTime, setEditingTime] = React.useState<"start" | "end" | null>(null);
  const [draftTime, setDraftTime] = React.useState(getCurrentMinutesPlus5Minutes);
  const [durationMinutes, setDurationMinutes] = React.useState(30);
  const durationInterval = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const openTimePicker = (field: "start" | "end") => {
    setDraftTime(field === "start" ? startTime : endTime);
    setEditingTime(field);
  };

  const saveTime = () => {
    if (editingTime === "start") {
      setStartTime(draftTime);
    } else if (editingTime === "end") {
      setEndTime(draftTime);
    }
    setEditingTime(null);
  };

  const adjustDraftTime = React.useCallback((amount: number) => {
    setDraftTime((currentTime) => (currentTime + amount + 24 * 60) % (24 * 60));
  }, []);

  const adjustDuration = (amount: number) => {
    setDurationMinutes((currentDuration) =>
      Math.min(12 * 60, Math.max(5, currentDuration + amount))
    );
  };

  const startRepeatingDurationChange = (amount: number) => {
    if (durationInterval.current !== null) return;
    durationInterval.current = setInterval(() => adjustDuration(amount), 120);
  };

  const stopRepeatingDurationChange = () => {
    if (durationInterval.current === null) return;
    clearInterval(durationInterval.current);
    durationInterval.current = null;
  };

  React.useEffect(() => () => {
    if (durationInterval.current !== null) {
      clearInterval(durationInterval.current);
    }
  }, []);

  const minutesToDate = (minutes: number) => {
    const date = new Date();
    date.setSeconds(0, 0);
    date.setHours(Math.floor(minutes / 60), minutes % 60);
    return date;
  };

  const handleAddTask = () => {
    if (!title.trim()) return;
    const timeFields =
      type === "start"
        ? {
          startTime: minutesToDate(startTime),
          endTime: minutesToDate(endTime),
        }
        : type === "duration"
          ? { duration: durationMinutes * 60 * 1000 }
          : {};

    setTodos([
      ...todos,
      {
        id: todos.length
          ? todos[todos.length - 1].id + 1
          : 1,
        title,
        checked: true,
        ...timeFields,
      }
    ])
    setTitle("");
    router.navigate("/(flow)/PickTasks")
  }

  return (
    <View className='w-full h-full bg-background'>
      <View className='absolute z-1 items-center justify-center w-full gap-5 top-[10%]'>
        <View className='w-full h-[25%]'>
          <TouchableOpacity
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={30} color="black" className="ml-5" />
          </TouchableOpacity>
        </View>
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
        <View className='bg-foreground/50 w-[95%] gap-3 rounded-4xl p-5 justify-center items-center shadow-2xl'>
          <View className='flex-row items-center justify-start w-full gap-3'>
            <Ionicons name='time-outline' size={30} color={Colors.primary} />
            <ThemedText themeColor='textSecondary' type='small'>Time (optional)</ThemedText>
          </View>
          <View className='flex-row justify-between w-full'>
            {tabs.map((tab, key) => (
              <TouchableOpacity
                key={key}
                onPress={() => setType(tab.link)}
                className={`flex-row gap-2 p-1 rounded-full shadow-xl items-center justify-center px-2 ${tab.link === type ? "bg-primary" : "bg-background"}`}
              >
                <Ionicons name={tab.icon} size={25} color={tab.link === type ? Colors.textSecondary : Colors.primary} />
                <ThemedText themeColor={tab.link === type ? "textSecondary" : "text"}>{tab.title}</ThemedText>
              </TouchableOpacity>
            ))}
          </View>
          {type === "start" && (
            <View className="w-full flex-row gap-3">
              <TouchableOpacity
                accessibilityRole="button"
                onPress={() => openTimePicker("start")}
                className="flex-1 flex-row items-center justify-between rounded-full bg-background px-4 py-3"
              >
                <View>
                  <ThemedText themeColor="textMuted" type="small">Start</ThemedText>
                  <ThemedText type="bold">{formatTime(startTime)}</ThemedText>
                </View>
                <Ionicons name="chevron-down" size={18} color={Colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                onPress={() => openTimePicker("end")}
                className="flex-1 flex-row items-center justify-between rounded-full bg-background px-4 py-3"
              >
                <View>
                  <ThemedText themeColor="textMuted" type="small">End</ThemedText>
                  <ThemedText type="bold">{formatTime(endTime)}</ThemedText>
                </View>
                <Ionicons name="chevron-down" size={18} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          )}
          {type === "duration" && (
            <View className="w-full flex-row items-center justify-between rounded-full bg-background px-4 py-2">
              <TouchableOpacity
                accessibilityLabel="Duration um 5 Minuten reduzieren"
                accessibilityHint="Gedrückt halten, um die Dauer schneller zu ändern."
                accessibilityRole="button"
                delayLongPress={350}
                onPressIn={() => adjustDuration(-5)}
                onLongPress={() => startRepeatingDurationChange(-5)}
                onPressOut={stopRepeatingDurationChange}
                className="h-10 w-10 items-center justify-center rounded-full bg-white"
              >
                <Ionicons name="remove" size={22} color={Colors.primary} />
              </TouchableOpacity>
              <View className="items-center">
                <ThemedText themeColor="textMuted" type="small">Duration</ThemedText>
                <ThemedText type="bold">
                  {`${Math.floor(durationMinutes / 60)}h ${durationMinutes % 60}m`}
                </ThemedText>
              </View>
              <TouchableOpacity
                accessibilityLabel="Duration um 5 Minuten erhöhen"
                accessibilityHint="Gedrückt halten, um die Dauer schneller zu ändern."
                accessibilityRole="button"
                delayLongPress={350}
                onPressIn={() => adjustDuration(5)}
                onLongPress={() => startRepeatingDurationChange(5)}
                onPressOut={stopRepeatingDurationChange}
                className="h-10 w-10 items-center justify-center rounded-full bg-white"
              >
                <Ionicons name="add" size={22} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          )}
          {type === "none" && (
            <ThemedText themeColor="textMuted" type="small">
              No time will be assigned to this task.
            </ThemedText>
          )}
        </View>
        <View className='w-[90%] justify-center  items-center' >
          <Button text='Add Task →' onPress={handleAddTask} />
        </View>
      </View>

      <Modal
        visible={editingTime !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setEditingTime(null)}
      >
        <View className="flex-1 justify-center bg-black/40 p-5">
          <View className="w-full rounded-3xl bg-white p-6 gap-5">
            <ThemedText type="subtitle" themeColor="text">
              {editingTime === "start" ? "Set start time" : "Set end time"}
            </ThemedText>
            <View className="flex-row justify-center gap-10">
              <TimeWheel
                label="Hour"
                value={formatTime(draftTime).slice(0, 2)}
                step={60}
                onChange={adjustDraftTime}
              />
              <TimeWheel
                label="Minute"
                value={formatTime(draftTime).slice(3, 5)}
                step={1}
                onChange={adjustDraftTime}
              />
            </View>
            <View className="flex-row justify-end gap-3">
              <TouchableOpacity
                onPress={() => setEditingTime(null)}
                className="rounded-full border-2 border-primary px-5 py-3"
              >
                <ThemedText type="bold">Cancel</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={saveTime}
                className="rounded-full bg-primary px-5 py-3"
              >
                <ThemedText type="bold" themeColor="textSecondary">Save</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View className='w-full h-[30%]'>
        <Image source={require("../../assets/images/sun.png")} className='w-50 h-50' />
        <Waves>
        </Waves>
      </View>
      <View className='w-full h-[70%] relative items-center justify-center'>
        <LinearGradient
          colors={[Colors.primary, "#000"]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{ flex: 1, width: "100%" }}
          className='items-center pt-10'
        >

        </LinearGradient>
      </View>
    </View>
  )
}

export default AddTask