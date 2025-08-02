import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../store/CartSlice'
import Arrow from '../assets/right.png'
import ArrowLeft from '../assets/left.png'

export default function CartCard({ product }) {

  const dispatch = useDispatch()

  const cartItems = useSelector(state => state.cart.cartItems)
  const itemInCart = cartItems.find(item => item.id === product.id)
  const quantity = itemInCart ? itemInCart.quantity : 0
  const totalPrice = quantity * product.price.toFixed(2)

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(product))
  }

  const handleincreaseQuantity = () => {
    dispatch(increaseQuantity(product))
  }

  const handledecreaseQuantity = () => {
    dispatch(decreaseQuantity(product))
  }

  return (
    <View style={styles.cartcard}>
      <Image 
        source={{ uri: product.img }}
        style={styles.imageCart}
        resizeMode='cover'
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

        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={()=>handledecreaseQuantity()}>
            <Image
              style={styles.leftArrow} 
              source={ArrowLeft}
              resizeMode='cover'
            />
          </TouchableOpacity>

          <Text>
            {quantity}
          </Text>

          <TouchableOpacity
            onPress={()=>handleincreaseQuantity()}
          >
            <Image
              style={styles.rightArrow} 
              source={Arrow}
              resizeMode='cover'
            />
          </TouchableOpacity>
        </View>
      </View>
      

      <TouchableOpacity
        onPress={()=>handleRemoveFromCart()} 
        style={styles.removeContainer}
      >
        <Text style={styles.removeText}>
          X
        </Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  cartcard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    margin: 16,
    width: '95%',
    height: 150,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  imageCart: {
    height: 150,
    width: 100
  },
  container: {
    height: 135,
    width: 170,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'start'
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
    removeContainer: {
      backgroundColor: '#e40707',
      height: 30,
      width: 30,
      borderRadius: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      margin: 5,
    },
    removeText: {
      color: 'white',
      fontWeight: 800,
      fontSize: 20,
    },
    quantityContainer: {
      height: 30,
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    rightArrow: {
      height: 30,
      width: 30
    },
    leftArrow: {
      height: 30,
      width: 30,
    }
})