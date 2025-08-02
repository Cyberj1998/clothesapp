import { ScrollView, StyleSheet, TouchableOpacity, Text, Image } from 'react-native'
import Kids from '../assets/ninos.png'
import Night from '../assets/night.png'
import All from '../assets/all.png'
import Gym from '../assets/gym.png'
import Casual from '../assets/casual.png'
import Salir from '../assets/out.png'
import Fashion from '../assets/fashion.png'

export default function Categories({ setCategory, setSearch, search, fetchData }) {

  const categories = [
    {
      name: 'todo',
      image: All
    },
    {
      name: 'gym',
      image: Gym
    },
    {
      name: 'casual',
      image: Casual
    },
    {
      name: 'salir',
      image: Salir

    },
    {
      name: 'moda',
      image: Fashion
    },
    {
      name: 'noche',
      image: Night
    },
    {
      name: 'ninos',
      image: Kids
    },
  ]

  const handleCategory = (categorie) => {
    setCategory(categorie.name)
   if(search != ''){
    setSearch('')
    fetchData()
   }
  }

  return (
    <ScrollView 
      contentContainerStyle={styles.contentContainer}
      style={styles.categoriesSelector}
      horizontal
    >
      {categories.map((categorie, index) => (
        <TouchableOpacity 
          key={index}
          style={styles.touchable}
          activeOpacity={0.3}
          onPress={()=>handleCategory(categorie)}
        >
          <Image 
            style={styles.iconCategorie}
            source={categorie.image}
            resizeMode="contain"
          />
          <Text style={styles.touchableText}>
            {categorie.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}  



const styles = StyleSheet.create({
    categoriesSelector: {
      width: '90%',
      height: 70,  
      marginTop: 5,
    },
    contentContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center', 
      paddingHorizontal: 10,
    },
    touchable: {
      backgroundColor: '#ab8bff',
      height: 40,
      paddingHorizontal: 20,
      marginRight: 10,
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    touchableText: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 16,
    },
    iconCategorie: {
      height: 30,
      width: 30
    }
  });
  