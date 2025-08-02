import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native'

export default function OrderCard({ order, supabase }) {

  const product = order.product;

  const[delivery,setDelivered]=useState(false)
  const[deliveryCode,setDeliveryCode]=useState('')


  const updateOrderToDelivered = async (order) => {

  if (deliveryCode !== order.code) {
    alert('Incorrect order code')
    return
  }
  try {
    const { data, error } = await supabase
      .from('ordersClothes')
      .update({ delivered: true })
      .eq( 'id' , order.id)  
      .select()

    if (error) {
      throw error   
    }else{
      setDelivered(true)
      setDeliveryCode('')
    }

    return data  

  } catch (err) {
    console.error('Error updating order:', err.message)
  }
  }


  return (
    <View style={styles.orderCard}>
      <TouchableOpacity 
        style={[styles.deleteOrder, delivery ? {backgroundColor: 'green'} : {backgroundColor: 'transparent'}]}
        onPress={()=>updateOrderToDelivered(order)}
      >
        <Text style={[styles.deleteOrderText, delivery ? {color: 'white'} : { color: 'black'}]}>
          {delivery ? 'Entregada' : 'Pendiente'}
        </Text>
      </TouchableOpacity>
      <TextInput
        style={styles.input}
        placeholder="inserte codigo del pedido!"
        value={deliveryCode}
        onChangeText={text => setDeliveryCode(text)}  
      />
      {product.map((product) => (
        <View key={product.id} style={styles.productContainer}>
          <Text style={styles.name}>{product.name}</Text>
          <Image source={{ uri: product.img }} style={styles.image} />
          <Text>Precio: ${product.price.toFixed(2)}</Text>
          <Text>Cantidad: {product.quantity}</Text>
        </View>
      ))}
      <Text style={styles.address}>Dirección de envío: {order.address}</Text>
      <Text style={styles.totalPrice}>Total: ${order.price.toFixed(2)}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  orderCard: {
    height: 'auto',
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    margin: 5
  },
  productContainer: {
    marginBottom: 15,
  },
  name: { fontWeight: 'bold', fontSize: 16, margin: 5 },
  image: { width: 70, height: 70, marginVertical: 5, margin: 5 },
  address: { fontStyle: 'italic', marginTop: 10, margin: 5 },
  totalPrice: { fontWeight: 'bold', marginTop: 10, margin: 5 },
  deleteOrder: {
    height: 40,
    width: 150,
    borderWidth: 2,
    borderColor: 'green',
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  deleteOrderText: {
    fontWeight: 500
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 10,
  }
})

