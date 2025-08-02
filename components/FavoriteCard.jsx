import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native'
import cartIcon from '../assets/cart.png'
import { addToCart, removeFromFavorite } from '../store/CartSlice'
import { useDispatch } from 'react-redux'


export default function FavoriteCard({ product }) {

  const dispatch = useDispatch()

  const handleAddToCart = () => {
    dispatch(addToCart(product))
  }

  const handleRemoveFromCart = () => {
    dispatch(removeFromFavorite(product))
  }


  return (
    <View style={styles.offertCard}>
      <TouchableOpacity 
        onPress={()=>handleAddToCart()}
        style={styles.addToCartButton}
      >
        <Image 
          source={cartIcon}
          style={styles.cartIcon}
          resizeMode='cover'
        />
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={()=>handleRemoveFromCart(product)}
        style={styles.removeFromCartButton}
      >
        <Text style={styles.removeIcon}>
          X
        </Text>
      </TouchableOpacity>

      <Image 
        source={{ uri: product.img }} 
        style={styles.Image} 
        resizeMode="cover" 
      />

      <View style={styles.container}>
        {
          product.talla ? (
            <ScrollView 
              style={styles.tallas} 
              contentContainerStyle={styles.contentContainer}
              horizontal
            >
              {
                product.talla.map((talla,index)=>(
                  <TouchableOpacity 
                    style={styles.tallaTouchable}
                    key={index}
                  >
                    <Text style={styles.tallaText}>
                      {talla}
                    </Text>
                  </TouchableOpacity>
                ))
              }
            </ScrollView>
              ) : ''
            }
            
            {
              product.color ? (
                <ScrollView 
                  contentContainerStyle={{ justifyContent: 'flex-start', alignItems: 'center' }}
                  style={styles.colores} 
                  horizontal={true} 
                >
                  {
                    product.color.map((color,index)=>(
                      <TouchableOpacity 
                        style={[styles.colorTouchable, { backgroundColor: `#${color}` }]}
                        key={index}
                      >
                      </TouchableOpacity>
                    ))
                    }
                   
                   </ScrollView>
                 ) : ''
               }
       
               {
                 product.numero ? (
                   <ScrollView 
                     style={styles.numeros} 
                     contentContainerStyle={styles.contentContainer}
                     horizontal
                   >
                     {
                       product.numero.map((numero,index)=>(
                         <TouchableOpacity 
                           style={styles.numeroTouchable}
                           key={index}
                         >
                           <Text>
                             {numero}
                           </Text>
                         </TouchableOpacity>
                       ))
                     }
                   </ScrollView>
                 ) : ''
               }  
          <Text style={styles.price}>
            ${product.price}
          </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    offertCard: {
      backgroundColor: '#fff',
      borderRadius: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
      margin: 16,
      width: '90%',
      height: 200,
      display: 'flex',
      justifyContent: 'start',
      alignItems: 'center',
      flexDirection: 'row'
    },
    OffertIcon: {
      height: 80,
      width: 80,
      position: 'absolute',
      zIndex: 50,
      top: -25,
      right: -20
    },
    Image: {
      height: 200,
      width: '30%',
    },
    container: {
      height: 135,
      width: 150,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'start',
    },
    tallas: {
      width: '90%',
      flexDirection: 'row',
      marginLeft: 5
    },
    tallaTouchable: {
      backgroundColor: '#66B2FF',
      height: 25,
      width: 25,
      marginLeft: 5,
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
      height: 25,
      width: 25,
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
      height: 25,
      width: 25,
      marginLeft: 10,
      borderRadius: 20,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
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
    removeFromCartButton: {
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
    removeIcon: {
      color: 'white',
      fontWeight: 600,
      fontSize: 25
    },
    cartIcon: {
      height: 30,
      width: 30,
    },
    heart: {
      height: 30,
      width: 30
    },
    price: {
      fontSize: 15,
      fontWeight: 500,
      marginLeft: 10
    }
})