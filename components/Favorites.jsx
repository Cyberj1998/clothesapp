import { StyleSheet, ScrollView, Text } from 'react-native'
import FavoriteCard from './FavoriteCard'
import { useSelector } from 'react-redux'

export default function Favorites() {

  const favoriteItems = useSelector(state => state.cart.favoriteItems)

  return (
    <ScrollView 
      style={styles.favSection}
      contentContainerStyle={styles.contentContainer}
    >
      {
        favoriteItems.length != 0 ?  
        (
          favoriteItems.map((product)=>(
            <FavoriteCard 
              key={product.id}
              product={product}
            />
          ))
        ) :
        (
          <Text style={styles.favoriteText}>
            no hay favoritos todavia
          </Text>
        )
      }
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  favSection: {
    width: '90%',
    height: '90%',
    marginTop: 5,
    display: 'flex',
    flexDirection: 'column',
  },
  contentContainer: {
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  favoriteText: {
    fontSize: 20,
    fontWeight: 500,
    color: '#007BFF',
  }
})