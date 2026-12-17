import { View, Image, TouchableOpacity } from 'react-native'
import { Link, router } from 'expo-router'
import Waves from '@/components/Waves'
import LottieView from 'lottie-react-native';
import ThemedText from '@/components/ThemedText';
import ThemedInput from '@/components/ThemedInput';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import DividerWithText from '@/components/DividerWithText';


const SignIn = () => {

  const { signIn, error, setError, isLoading, clearError, user } = useAuth();

  React.useEffect(() => {
    if (user) router.replace("/(flow)/PickTasks");
  }, [user])

  const [email, setEmail] = React.useState("test@web.de");
  const [password, setPassword] = React.useState("123123");
  const handleSignIn = async () => {
    clearError();
    if (!email.trim()) {
      setError("Please enter a email.")
      return;
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (!password) {
      setError("Please enter a password.")
      return;
    }
    const result = await signIn(normalizedEmail, password);
    if (result.success) {
      router.replace("/(flow)/PickTasks");
    } else {
      setError(result.message)
    }
  }

  return (
    <View className='h-full'>
      <View className='w-full h-[40%] bg-background items-center'>
        <View className='flex-row absolute top-20'>
          <ThemedText
            type='title'
            themeColor='text'
          >Peliplan</ThemedText>
          <Image source={require("../../assets/images/splash.png")} className='w-20 h-20' />
        </View>
        <Link href={"/(flow)/PickTasks"}>
          <View className='w-full'>
            <Waves>
              <View className='h-30' />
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
        </Link>
      </View>
      <View className='w-full h-full relative bg-primary'>
        <LinearGradient
          colors={[Colors.primary, Colors.background]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={{ flex: 1, width: "100%" }}
        >
          <View className='items-center w-full h-[60%] relative'>
            <View className='absolute bottom-0 left-0 right-0'>
              <Waves />
            </View>
            <ThemedText type='subtitle' themeColor='textSecondary'>Welcome back!</ThemedText>
            <ThemedText type='small' themeColor='backgroundElement'>It’s great to see you.</ThemedText>
            <View className='gap-3 pt-5'>
              <ThemedInput icon={"mail"} placeholder='E-Mail Address' value={email} setValue={setEmail} />
              <ThemedInput icon={"key"} placeholder='Password' value={password} setValue={setPassword} visibility />
            </View>
            <View className='w-[80%] py-2 items-center'>
              <ThemedText type='link' themeColor='textSecondary'>Forgot password?</ThemedText>
            </View>
            <ThemedText>{error}</ThemedText>
            <View className='w-[80%] items-center'>
              <Button text='Sign In →' onPress={handleSignIn} disabled={isLoading} />
            </View>
            <DividerWithText text='Or' />
            <View className='w-[80%] items-center'>
              <TouchableOpacity
                className='border border-white rounded-full border-2 w-full items-center justify-center flex-row py-3'
                onPress={() => router.navigate("/(auth)/Sign-up")}
              >
                <ThemedText type="default" themeColor='textSecondary'>{"Don't have an account yet?"}</ThemedText>
                <ThemedText type="default" themeColor='textSecondary'> Sign Up →</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    </View>
  )
}

export default SignIn