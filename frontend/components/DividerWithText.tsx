import { View, Text } from 'react-native';
import React from 'react';

interface DividerWithTextProps {
    text: string;
}

const DividerWithText = ({ text }: DividerWithTextProps) => {
    return (
        <View className="flex-row items-center w-[80%] my-5">
            <View className="flex-1 h-[2px] bg-white" />

            <Text className="mx-4 text-white">
                {text}
            </Text>

            <View className="flex-1 h-[2px] bg-white" />
        </View>
    );
};

export default DividerWithText;