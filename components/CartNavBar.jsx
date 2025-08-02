import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import BagIcon from '../assets/bag.png';
import { useSelector, useDispatch } from 'react-redux';
import { cleanCart } from '../store/CartSlice';
import CleanIcon from '../assets/clean.png'
import Logo from '../assets/logo.png'

export default function CartNavBar({ setModal }) {
  const dispatch = useDispatch();
  
  const handleCleanCart = () => {
    dispatch(cleanCart());
  };

  const handleModal = () => {
    setModal(prev => !prev)
  }

  const totalQuantity = useSelector(state => state.cart.cartTotalAmount);

  const totalQuantityTrimmed = parseFloat(totalQuantity.toFixed(2))

  return (
    <View style={styles.cartNavBar}>

      <TouchableOpacity style={styles.logoContainer}>
        <Image style={styles.logoIcon} source={Logo} resizeMode='contain' />
        <Text style={styles.logoText}>E-Shop</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={()=>handleModal()}
        style={styles.touchable}
      >
        <Image style={styles.bagIcon} source={BagIcon} resizeMode='cover' />
      </TouchableOpacity>

      <TouchableOpacity style={styles.touchable} onPress={handleCleanCart}>
        <Image style={styles.bagIcon} source={CleanIcon} resizeMode='cover' />
      </TouchableOpacity>

      <Text style={styles.priceText}>${totalQuantityTrimmed}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartNavBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 70,
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  touchable: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    backgroundColor: '#f0f0f0',
    marginHorizontal: 5,
    elevation: 2,
    transition: 'background-color 0.3s',
  },
  touchableHover: {
    backgroundColor: '#e0e0e0',
  },
  bagIcon: {
    height: 24,
    width: 24,
  },
  priceText: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },

  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    backgroundColor: '#ffffff', 
    borderRadius: 8,            
    shadowColor: '#000',        
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3.5,
    elevation: 5,               
  },
  logoIcon: {
    width: 60,               
    height: 60,          
  },
  logoText: {
    fontSize: 15,              
    fontWeight: 'bold',        
    color: '#ab8bff',            
  },
});
