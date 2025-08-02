import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/CartSlice'
import { addToFavorite } from '../store/CartSlice'
import Heart from '../assets/heart.png'


export default function AlternativeProductcard({ product }) {

    const dispatch = useDispatch()

    const handleAddToCart = () => {
      dispatch(addToCart(product))
    }

    const handleAddToFavorite = () => {
      dispatch(addToFavorite(product))
    }

    const[showImage,setshowImage]=useState(true)

    const handleImage = () => {
      setshowImage(prev => !prev)
    }

    return (
      <View style={styles.card}>
        <TouchableOpacity 
          onPress={()=>handleAddToCart()}
          style={styles.addToCartButton}
        >
          <Text style={styles.plus}>
            +
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favoriteButtom}
          onPress={()=>handleAddToFavorite()}
        >
          <Image
            source={Heart}
            style={styles.heart}
            resizeMode='cover'
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>handleImage()}>
          <Image 
            source={product.img} 
            style={[styles.image, !showImage && {height: '100%'} ]} 
            resizeMode="cover" 
          />
        </TouchableOpacity>
         {showImage && (
           <View style={styles.cradInfo}>
            <Text style={styles.name}>
              {product.name}
            </Text>
            <Text style={styles.price}>
              ${product.price}
            </Text>
            <ScrollView 
                style={styles.tallas} 
                contentContainerStyle={styles.contentContainer}
                horizontal
            >
                <TouchableOpacity 
                style={styles.tallaTouchable}
                >
                <Text style={styles.tallaText}>
                {product.talla}
                </Text>
                </TouchableOpacity>
            </ScrollView>

                <ScrollView 
                  contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center' }}
                  style={styles.colores} 
                  horizontal={true} 
                >
                      <TouchableOpacity 
                        style={[styles.colorTouchable, { backgroundColor: `${product.color}` }]}
                      >
                      </TouchableOpacity>
                </ScrollView>

                <ScrollView 
                  style={styles.numeros} 
                  contentContainerStyle={styles.contentContainer}
                  horizontal
                >
                      <TouchableOpacity 
                        style={styles.numeroTouchable}
                      >
                        <Text>
                          {product.number}
                        </Text>
                      </TouchableOpacity>
                </ScrollView>
          </View>
         )
         }
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    addToCartButton: {
      height: 50,
      width: 50,
      backgroundColor: '#ab8bff',
      borderRadius: 50,
      display: 'flex',
      position: 'absolute',
      zIndex: 50,
      top: 5,
      right: 5,
      justifyContent: 'center',
      alignItems: 'center'
    },
    favoriteButtom: {
      height: 50,
      width: 50,
      backgroundColor: '#ab8bff',
      borderRadius: 50,
      display: 'flex',
      position: 'absolute',
      zIndex: 50,
      top: 60,
      right: 5,
      justifyContent: 'center',
      alignItems: 'center'
    },
    heart: {
      height: 30,
      width: 30
    },
    plus: {
      color: '#fff',
      fontSize: 35,
      fontWeight: 500
    },
    card: {
      backgroundColor: '#fff',
      borderRadius: 12,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
      margin: 16,
      width: 250,
      height: 350,
    },
    image: {
      width: '100%',
      height: 160,
    },
    cradInfo: {
      height: 190,
      display: 'flex',
      justifyContent: 'flex-start',
      alignItems: 'flex-start'
    },
    name: {
      color: '#007BFF',
      fontSize: 20,
      margin: 5,
      fontWeight: 500
    },
    price: {
      fontSize: 15,
      marginLeft: 5,
      fontWeight: 500
    },
    tallas: {
      width: '90%',
      flexDirection: 'row'
    },
    tallaTouchable: {
      backgroundColor: '#66B2FF',
      height: 35,
      width: 35,
      marginLeft: 10,
      borderRadius: 5,
      display: 'flex',
      justifyContent: 'center'
    },
    tallaText: {
      textAlign: 'center',
      fontWeight: 500,
      color: '#fff'
    },
    colores: {
      width: '90%',
      height: 40,
      display: 'flex',
      flexDirection: 'row',
    },
    colorTouchable: {
      borderWidth: 1,
      borderColor: 'black',
      height: 35,
      width: 35,
      marginLeft: 10,
      borderRadius: 20,
      display: 'flex',
      justifyContent: 'center'
    },
    numeros: {
      width: '90%',
      display: 'flex',
      flexDirection: 'row'
    },
    numeroTouchable: {
      borderWidth: 1,
      borderColor: 'black',
      height: 35,
      width: 35,
      marginLeft: 10,
      borderRadius: 20,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }
  });

  //{ uri: product.img }