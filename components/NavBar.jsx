import { View, Image, StyleSheet, TextInput, TouchableOpacity } from 'react-native'
import MagnifyingGlass from '../assets/glass.png'

export default function NavBar({ search, setSearch, fetchDataBySearch }) {

  const handleSearch = () => {
    fetchDataBySearch()
  }

  return (
    <View style={styles.NavBar}>
      <TextInput
        style={styles.input}
        placeholder="Busca por nombre..."
        placeholderTextColor="#999"
        value={search}
        onChangeText={text => setSearch(text)}
      />
      <TouchableOpacity 
        style={styles.magnifyingGlassButton} 
        activeOpacity={0.7}
        onPress={() => handleSearch()}
      >
        <Image 
          source={MagnifyingGlass}
          style={styles.glass} 
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
    NavBar: {
      height: 60,
      width: '90%',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f5f6fa',
      borderRadius: 12,
      paddingHorizontal: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3, 
    },
    input: {
      flex: 1,
      height: 40,
      fontSize: 16,
      color: '#333',
      paddingHorizontal: 15,
      backgroundColor: 'white',
      borderRadius: 10,
    },
    magnifyingGlassButton: {
      margin: 5,
      height: 42,
      width: 42,
      backgroundColor: '#ab8bff',
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#4a90e2',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 4,
    },
    glass: {
      height: 22,
      width: 22,
      tintColor: 'white',
    }
});
