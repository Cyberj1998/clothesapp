import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native'
import CartImage from '../assets/cart.png'
import HomeImage from '../assets/home.png'
import FavoriteIcon from '../assets/heart.png'
import OffertIcon from '../assets/offert.png'

export default function BottomTab({ setSectionSelected, sectionSelected }) {

  return (
    <View style={styles.bottomTab}>
      <TouchableOpacity 
        style={[styles.homeButtom, sectionSelected === 'home' ? {backgroundColor: '#009Bff',} : '' ]}
        onPress={()=>setSectionSelected('home')}
      >
        <Image 
          source={HomeImage} 
          style={styles.homeStyles} 
          resizeMode="cover"
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.homeButtom, sectionSelected === 'favorite' ? {backgroundColor: '#009Bff',} : '']}
        onPress={()=>setSectionSelected('favorite')}
      >
        <Image 
          source={FavoriteIcon} 
          style={styles.homeStyles} 
          resizeMode="cover"
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.homeButtom, sectionSelected === 'offert' ? {backgroundColor: '#009Bff',} : '']}
        onPress={()=>setSectionSelected('offert')}
      >
        <Image 
          source={OffertIcon} 
          style={styles.homeStyles} 
          resizeMode="cover"
        />
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.cartButtom}
        onPress={()=>setSectionSelected('cart')}
      >
        <Image 
          source={CartImage} 
          style={styles.cartImage} 
          resizeMode="cover"
        />
        <Text style={styles.cartQuantity}>
          0
        </Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    bottomTab: {
      height: 60,
      width: '90%',
      marginBottom: 5,
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-evenly',
      borderRadius: 50,
      backgroundColor: '#FFFFFF',
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.05,
      shadowRadius: 15,
      elevation: 10,
      borderWidth: 1,
      borderColor: 'rgba(0, 0, 0, 0.05)',
    },
    cartButtom: {
      height: 50,
      width: 50,
      borderRadius: 50,
      backgroundColor: '#009Bff',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    cartImage: {
      height: 30,
      width: 30
    },
    cartQuantity: {
      color: '#fff',
      fontWeight: 900,
      fontSize: 20,
      position: "absolute",
      marginTop: -40,
      marginLeft: 30,
      backgroundColor: '#858585',
      padding: 2,
      borderRadius: 5,
      width: 30,
      textAlign: 'center'
    },
    homeStyles: {
      height: 30,
      width: 30
    },
    homeButtom: {
      height: 50,
      width: 50,
      borderRadius: 50,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }
})
