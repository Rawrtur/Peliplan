import { View } from 'react-native'
import React, { ReactNode } from 'react'
import ScrollingBackground from './ScrollingBackground'

const waveSimulation = [
    {
        wave: require("../assets/images/wave2.png"),
        direction: "left",
        duration: 5400,
        offset: 0
    },
    {
        wave: require("../assets/images/wave1.png"),
        direction: "right",
        duration: 4200,
        offset: 40
    },
    {
        wave: require("../assets/images/wave3.png"),
        direction: "left",
        duration: 4000,
        offset: 80
    },
]

const Waves = ({ children }: { children?: ReactNode }) => {
    return (
        <View className='w-full h-full relative'>

            <View className='absolute left-0 right-0' style={{ top: waveSimulation[0].offset }}>
                <ScrollingBackground
                    source={waveSimulation[0].wave}
                    direction={waveSimulation[0].direction}
                    duration={waveSimulation[0].duration}
                    height={250}
                />
            </View>

            <View className='absolute left-0 right-0' style={{ top: waveSimulation[1].offset }}>
                <ScrollingBackground
                    source={waveSimulation[1].wave}
                    direction={waveSimulation[1].direction}
                    duration={waveSimulation[1].duration}
                    height={250}
                />
            </View>

            <View className='flex-1 items-center justify-center bottom-12'>
                {children}
            </View>

            <View className='absolute left-0 right-0' style={{ top: waveSimulation[2].offset }}>
                <ScrollingBackground
                    source={waveSimulation[2].wave}
                    direction={waveSimulation[2].direction}
                    duration={waveSimulation[2].duration}
                    height={250}
                />
            </View>

            

        </View>
    )
}

export default Waves