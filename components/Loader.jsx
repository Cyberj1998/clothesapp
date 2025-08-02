import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

const Loader = () => {
  const loadingAnimation = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const loopAnimation = () => {
      loadingAnimation.setValue(0); // Reset to 0

      Animated.loop(
        Animated.sequence([
          Animated.timing(loadingAnimation, {
            toValue: 1, 
            duration: 1500, // Duration for the full animation cycle
            useNativeDriver: false, // We cannot animate the width directly
          }),
          Animated.delay(500), // Optional delay before the next loop
        ]),
      ).start();
    };

    loopAnimation();
  }, [loadingAnimation]);

  const animatedLoadStyle = {
    width: loadingAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 80], // Start from 16 and grow to 80
    }),
    opacity: loadingAnimation.interpolate({
      inputRange: [0, 0.5, 1],
      outputRange: [1, 0.5, 1], // Fading effect on grow and shrink
    }),
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.loader}>
        <Animated.View style={[styles.load, animatedLoadStyle]} />
        <Text style={styles.loaderText}>loading</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  loader: {
    width: 80,
    height: 50,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center', // Center the children vertically
  },
  loaderText: {
    position: 'absolute',
    top: 0,
    padding: 0,
    margin: 0,
    color: '#C8B6FF',
    fontSize: 13, // Adjusted from .8rem
    letterSpacing: 1,
  },
  load: {
    backgroundColor: '#9A79FF',
    borderRadius: 50,
    height: 16,
    position: 'absolute',
    bottom: 0,
  },
});

export default Loader;
