import { View, StyleSheet, Image } from 'react-native'
import FirstImage from '../assets/promo-1.png'
import SecondImage from '../assets/promo-2.png'
import { useState, useEffect } from 'react'


export default function OfferBanner() {
  
  const arrayOfImages = [FirstImage, SecondImage]
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % arrayOfImages.length);
    }, 10000);

    return () => clearInterval(interval); 
  }, []);


  return (
    <View style={styles.banner}>
      <Image
        style={styles.imagesBanner}
        source={arrayOfImages[currentIndex]}
        resizeMode="contain"
      />
    </View>
  )
}


const styles = StyleSheet.create({
    banner: {
      height: 150,
      width: 350,
      borderRadius: 15,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      marginTop: 5,
    },
    imagesBanner: {
      width: '100%',
      height: 200,
    },
  });