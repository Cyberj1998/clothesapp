import { Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native'
import { useState, useEffect } from 'react'
import OrderCard from './OrderCard'
import ReloadIcon from '../assets/reload.png'


export default function OrdersRecived({ supabase }) {

  const[orders,setOrders]=useState([])

 const fetchOrders = async () => {
  try {
    const { data, error } = await supabase
      .from('ordersClothes')
      .select('*');

    if (error) {
      console.error('Error al obtener los pedidos', error);
      return;
    }

    if (data) {
      setOrders(data);
    }
  } catch (err) {
    console.error('Error inesperado', err);
  }
};



 useEffect(() => {
  fetchOrders();

  const channels = supabase.channel('custom-insert-channel')
  .on(
    'postgres_changes',
    { event: 'INSERT', schema: 'public', table: 'ordersClothes' },
    (payload) => {
      setOrders((currentOrders) => [...currentOrders, payload.new])
    }
  )
  .on(
    'postgres_changes',
    { event: 'UPDATE', schema: 'public', table: 'ordersClothes' },
    (payload) => {
      setOrders((currentOrders) => 
        currentOrders.map(order => 
          order.id === payload.new.id ? payload.new : order
        )
      )
    }
  )
  .subscribe()
}, []);



  return (
    <ScrollView 
      style={styles.containerOrders} 
      contentContainerStyle={styles.contentContainer}
    >
      <Text>Ordenes Recividas!</Text>
      <TouchableOpacity 
        onPress={()=>fetchOrders()}
        style={styles.refreshButton}
      >
        <Image 
          source={ReloadIcon}
          style={styles.reloadIcon}
          resizeMode='cover'
        />
        <Text style={styles.refreshText}>Refresh</Text>
      </TouchableOpacity>
      {
        orders.map(order => 
          order.delivered === false ? (
            <OrderCard 
              key={order.id}
              order={order}
              supabase={supabase}
            />
          ) : null
        )
      }
    </ScrollView>
  )
}


const styles = StyleSheet.create({
  containerOrders: {
    height: '100%',
    width: '90%',
    display: 'flex',
  },
  contentContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  refreshButton: {
    position: 'absolute',
    zIndex: 50,
    top: 0,           
    right: 0,   
    height: 40,
    width: 110,
    display: 'flex',
    justifyContent: 'space-around',
    flexDirection: 'row',
    alignItems: 'center',      
    backgroundColor: '#ab8bff', 
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 25,  
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
  },
  refreshText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  reloadIcon : {
    height: 20,
    width: 20,
  }
})