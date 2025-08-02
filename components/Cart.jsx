import { Text, StyleSheet, ScrollView, View, TouchableOpacity, TextInput, Image} from 'react-native'
import { useSelector } from 'react-redux'
import CartCard from './CartCard'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { cleanCart } from '../store/CartSlice'
import DeliveryGuy from '../assets/deliver-guy.png'


//---------supabase initialization
import { createClient } from '@supabase/supabase-js'
const supabaseUrl ='https://vbjtxjprqjeydsnyrxgp.supabase.co'
const supabaseKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZianR4anBycWpleWRzbnlyeGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUyMjc3MzMsImV4cCI6MjA1MDgwMzczM30.pYIhd7THaDdRVQhk13oQv30g0ndz3af1LvWE0oSVj0s'
const supabase = createClient(supabaseUrl, supabaseKey)

export default function Cart({ modal, setModal }) {

  const dispatch = useDispatch()

  const handleCleanCart = () => {
    dispatch(cleanCart());
  };

  const cartItems = useSelector(state => state.cart.cartItems)
  const cartAmount = useSelector(state => state.cart.cartTotalAmount)
  const[code,setCode]=useState('')
  const[modalCode,setModalCode]=useState(false)

  const totalQuantityTrimmed = parseFloat(cartAmount.toFixed(2))

  const[address,setAddress]=useState('')

  const handleCloseModal = () => {
    setModal(false)
  }

const insertOrder = async () => {

  if (!address || address.trim().length === 0) {
    alert('Por favor, ingrese una dirección válida.');
    return;
  }

  if ( cartItems.length === 0) {
    alert('El carrito está vacío. No puede hacer un pedido sin productos.');
    return;
  }
  const randomDigits = Array.from({ length: 4 }, () => Math.floor(Math.random() * 10))
  .join('');

  const { data, error } = await supabase
    .from('ordersClothes')
    .insert([
      { product: cartItems, price: cartAmount, address: address, code: randomDigits },
    ]);
    setCode(randomDigits)
    setModalCode(true)

  if (error) {
    console.error('Unexpected error:', error);
    alert('Error al hacer el pedido. Intente nuevamente.');
    return;
  }

  alert('Orden exitosa, en unos minutos recibirá su pedido');
  console.log(data);
  handleCleanCart();
};


  return (
    <>
    <View style={[styles.modal , modal ? {display: 'flex'} : {display: 'none'}]}>
        <View style={styles.closeAndAmountContainer}>
          <View style={styles.closeIconContainer}>
            <TouchableOpacity 
              onPress={()=>handleCloseModal()}
              style={styles.closeButton}
            >
              <Text style={styles.xIcon}>
                X
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.amountText}>
              Total: ${totalQuantityTrimmed}
            </Text>
          </View>
        </View>

        <ScrollView 
          style={styles.factura}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={true}
          persistentScrollbar={true}
        >
          {
            cartItems.map((item)=>(
              <Text key={item.id} style={styles.facturaText}>
                {item.name} cantidad: {item.quantity}  ${(item.price * item.quantity).toFixed(2)}
              </Text>
            ))
          }
        </ScrollView>

        <TextInput
          style={styles.textArea}
          multiline={true}
          numberOfLines={4} 
          value={address}
          onChangeText={setAddress}
          placeholder="Escribe aquí tu direccion..."
          textAlignVertical="top" 
        />

        <TouchableOpacity 
          style={styles.comprarButton}
          onPress={()=>insertOrder()}
        >
          <Text style={styles.comprartext}>
            Comprar
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[styles.modalCode , modalCode === true && modal === false  ? {display: 'flex'} : {display: 'none'}]}>
        <TouchableOpacity 
          onPress={()=>setModalCode(false)}
          style={styles.closeCode}
        >
          <Text style={styles.closeCodeText}>X</Text>
        </TouchableOpacity>
        <Image 
          source={DeliveryGuy}
          style={styles.deliveryGuy}
          resizeMode='cover'
        />
        <Text style={styles.codeText}>Conserve el numero de su pedido es  importante</Text>
        <Text style={styles.code}>{code}</Text>
      </View>
    <ScrollView 
      style={styles.cartSection}
      contentContainerStyle={styles.contentContainer}
      scrollEnabled={modal ? false : true}
    >
      {
        cartItems.length != 0 ? (
          cartItems.map((product)=>(
            <CartCard 
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>
            !El carrito esta vacio...
          </Text>
        )
      }
    </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({
  cartSection: {
    width: '90%',
    height: '90%',
    marginTop: 5,
    display: 'flex',
  },
  contentContainer: {
    justifyContent: 'flex-start', 
    alignItems: 'center', 
  },
  modal: {
    position: 'absolute',
    zIndex: 50,
    height: 'fit-content', //era 500px
    width: '95%',
    borderRadius: 10,
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  closeIconContainer: {
    border: 2,
    borderColor: 'red',
    width: '100%',
    height: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end'
  },
  closeButton: {
    backgroundColor: 'red',
    height: 40,
    width: 40,
    borderRadius: 30,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5
  },
  xIcon: {
    color: 'white',
    fontSize: 20,
    fontWeight: 500
  },
  amountContainer: {
    backgroundColor: 'white',
    height:  50,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  amountText: {
    fontSize: 20,
    fontWeight: 500,
    color: 'black'
  },
  closeAndAmountContainer: {
    width: '100%'
  },
  textArea: {
    height: 200,
    width: '80%', 
    borderColor: 'white',
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 10,
    padding: 10,
  },
  comprarButton: {
    height: 50,
    width: '100%',
    backgroundColor: '#ab8bff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  comprartext: {
    color: 'white',
    fontSize: 20,
    fontWeight: 500,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 500,
    color: '#ab8bff',
  },
  factura: {
    height: 200,
    overflow: 'scroll',
    width: '80%',
    display: 'flex',
    flexDirection: 'column'
  },
  facturaText: {
    color: 'black',
    fontWeight: 500,
    fontSize: 15,
    margin: 5,
  },
  modalCode: {
    position: 'absolute',
    zIndex: 50,
    height: 300, 
    width: 300,
    borderRadius: 10,
    backgroundColor: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  deliveryGuy: {
    height: 200,
    width: 200,
  },
  code: {
    fontSize: 20,
    fontWeight: 500
  },
  codeText: {
    fontSize: 15,
    textAlign: 'center',
  },
  closeCode: {
    backgroundColor: 'red',
    height: 30,
    width: 30,
    borderRadius: 20,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  closeCodeText: {
    color: 'white',
    fontSize: 15
  }
})