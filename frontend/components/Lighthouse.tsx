import { View, Image } from 'react-native'
import LottieView from 'lottie-react-native';

const Lighthouse = ({ size }: { size: number }) => {
    return (
        <View className={`w-${size} h-${size}`}>
            <Image source={require("../assets/images/lighthouse.png")} className='h-full w-full' />
            <View className={`absolute w-${size} h-${size}`}>
                <LottieView
                    source={require('../assets/animations/lighthouse light.json')}
                    autoPlay
                    loop
                    style={{
                        width: size*5,
                        height: size*5,
                    }}
                />
            </View>
        </View>
    )
}

export default Lighthouse