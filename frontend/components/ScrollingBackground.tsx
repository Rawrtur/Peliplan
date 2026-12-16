import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  View,
  StyleSheet,
  useWindowDimensions,
  Easing,
} from 'react-native';

interface ScrollingBackgroundProps {
  source: any;
  duration?: number;
  height?: number;
  direction?: 'left' | 'right';
}

export default function ScrollingBackground({
  source,
  duration = 3000,
  height = 200,
  direction = 'left',
}: ScrollingBackgroundProps) {
  const { width } = useWindowDimensions();
  const translateX = useRef(new Animated.Value(0)).current;

  const imageWidth = width;

  useEffect(() => {
    translateX.setValue(direction === 'left' ? 0 : -width);

    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: direction === 'left' ? -width : 0,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    animation.start();

    return () => animation.stop();
  }, [width, direction, duration, translateX]);

  const renderImages = () => (
    <View style={styles.imageRow}>
      {[0, 1, 2].map((index) => (
        <Image
          key={index}
          source={source}
          style={{ width: imageWidth, height }}
          resizeMode="stretch"
        />
      ))}
    </View>
  );

  return (
    <View style={[styles.container, { height }]}>
      <Animated.View
        style={{
          flexDirection: 'row',
          width: width * 6,
          transform: [{ translateX }],
        }}
      >
        {renderImages()}
        {renderImages()}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  imageRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
  },
});