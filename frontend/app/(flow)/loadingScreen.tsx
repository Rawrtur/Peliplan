import { View } from 'react-native'
import Waves from '@/components/Waves'
import LottieView from 'lottie-react-native'
import Lighthouse from '@/components/Lighthouse'
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme'
import { useApp } from '@/context/AppContext';

const LoadingScreen = () => {

    const { todos, endTime, startTime } = useApp();
    const message = {
        todos: todos.filter(t => t.checked),
        startTime, endTime
    }
    console.log(message)

    return (
        <View className='w-full h-full bg-background'>
            <View className='w-full h-[44%]'>
                <View className='absolute' style={{ left: -100 }}>
                    <Lighthouse size={80} />

                </View>
                <Waves>
                    <View className='h-55' />
                    <LottieView
                        source={require('../../assets/animations/swim.json')}
                        autoPlay
                        loop
                        style={{
                            width: 300,
                            height: 300,
                        }}
                    />
                </Waves>
            </View>
            <View className='w-full h-[56%]'>
                <LinearGradient
                    colors={[Colors.primary, Colors.background]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                    style={{ flex: 1, width: "100%" }}
                >
                    <View className='absolute bottom-0 left-0 right-0'>
                        <Waves />
                    </View>
                </LinearGradient>
            </View>
        </View>
    )
}

export default LoadingScreen