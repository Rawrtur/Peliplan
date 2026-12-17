
import { View, TextInput, TouchableOpacity } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { Colors } from '@/constants/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

interface ThemedInputProps {
    icon: IconName;
    placeholder: string;
    value: string;
    setValue: (value: string) => void;
    visibility?: boolean;
}


const ThemedInput = ({
    icon,
    placeholder,
    value,
    setValue,
    visibility = false
}: ThemedInputProps) => {

    const [visible, setVisible] = React.useState(false);

    return (
        <View className='bg-foreground rounded-full flex-row items-center w-[80%] justify-between p-2 px-3'>
            <View className='gap-3 flex-row items-center flex-1'>
                <Ionicons name={icon} size={30} color={Colors.textMuted} />

                <TextInput
                    className='flex-1'
                    placeholder={placeholder}
                    placeholderTextColor={Colors.textMuted}
                    returnKeyType='done'
                    value={value}
                    onChangeText={setValue}
                    secureTextEntry={visibility && !visible}
                    style={{fontSize:16}}
                />
            </View>

            {visibility && (
                <TouchableOpacity onPress={() => setVisible(!visible)}>
                    <Ionicons
                        name={visible ? 'eye-off' : 'eye'}
                        size={30}
                        color={Colors.textMuted}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default ThemedInput;
