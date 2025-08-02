import { View, StyleSheet, Image, TouchableOpacity, Text } from 'react-native'
import FirstImage from '../assets/promo-1.png'
import SecondImage from '../assets/promo-2.png'
import Arrow from '../assets/right.png'
import { useState, useEffect } from 'react'


export default function Banner() {
  
  const arrayOfImages = [FirstImage, SecondImage]
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % arrayOfImages.length);
    }, 10000);

    return () => clearInterval(interval); 
  }, []);

  const[bannerOpen,setBannerOpen]=useState(true)

  const handleHideBanner = () => {
    setBannerOpen(prev => !prev)
  }

  return (
    <View style={[styles.banner, bannerOpen ? {backgroundColor: 'black'} : {height: 28}]}>
      <TouchableOpacity 
        onPress={()=>handleHideBanner()}
        style={styles.hideBanner}
      >
        <Image 
          style={styles.iamgeIcon}
          source={Arrow}
          resizeMode="contain"
        />
      </TouchableOpacity>
      {bannerOpen ? (
        <Image
          style={styles.imagesBanner}
          source={arrayOfImages[currentIndex]}
          resizeMode="contain"
        />
      ) : ''}
      <Text style={[styles.textOffer, bannerOpen ? {display: 'none'} : '']}>
        Visita la seccion de ofertas!
      </Text>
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
    iamgeIcon: {
      height: 20,
      width: 20,
    },
    hideBanner: {
      position: 'absolute',
      zIndex: 70,
      top: 0,
      left: 0,
      backgroundColor: 'white',
      borderRadius: 50,
      padding: 2,
      margin: 2
    },
    textOffer: {
      color: 'black',
      fontSize: 15,
      fontWeight: 500,
      position: 'absolute',
      top: 0
    }
  });