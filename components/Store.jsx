import { ScrollView, StyleSheet, View, TouchableOpacity, Image, Text } from 'react-native'
import ProductCard from './ProductCard'
import AlternativeProductcard from './AlternativeProductCard'
import Loader from './Loader'
import Left from '../assets/left.png'
import Right from '../assets/right.png'
import { useState } from 'react'

//-----products local
import products from './Products'

export default function Store({ category, productsDatabase, initialValue, setInitialValue, endValue, setEndValue, paginationNumber }) {
  
  
  const handleForward = () => {
    // Si no se ha llegado al final, avanza 9 posiciones
    if (endValue < paginationNumber) {
      const newInitial = Math.min(initialValue + 9, paginationNumber - 9 >= 0 ? paginationNumber - 9 : 0)
      const newEnd = Math.min(endValue + 9, paginationNumber)
      setInitialValue(newInitial)
      setEndValue(newEnd)
    }
  }

  const handleBackwards = () => {
    // Si no estamos en el inicio, retrocede 9 posiciones
    if (initialValue > 0) {
      const newInitial = Math.max(initialValue - 9, 0)
      const newEnd = newInitial + 9
      setInitialValue(newInitial)
      setEndValue(newEnd)
    }
  }

 
  return (
    <>
    <View style={[
      styles.paginationContainer,
      { display: productsDatabase.length != 0 ? 'flex' : 'none' }
    ]}>
      <TouchableOpacity
        onPress={()=>handleBackwards()}
        disabled={initialValue === 0}
      >
        <Image 
         source={Left}
         resizeMode='cover'
         style={styles.leftArrow}
        />
      </TouchableOpacity>
      
      <Text style={styles.paginationText}>
        {initialValue}...{endValue}
      </Text>

      <TouchableOpacity
        onPress={()=>handleForward()}
        disabled={endValue >= paginationNumber}
      >
        <Image 
         source={Right}
         resizeMode='cover'
         style={styles.rightArrow}
        />
      </TouchableOpacity>
    </View>
    <ScrollView 
      style={styles.StoreContainer}
      contentContainerStyle={styles.contentContainer}
    >
      {
        productsDatabase.length === 0 ? (
          <Loader />
        ) : (
          ''
        )
      }
      {productsDatabase.map((product)=>(
        product.categoria === category && product.oferta === false ? (
          <ProductCard 
            key={product.id}
            product={product}
          />
        ) : category === 'todo' && product.oferta === false ? (
          <ProductCard 
            key={product.id}
            product={product}
          />
        ) : ''
      ))}
    </ScrollView>
    </>
  )
}


const styles = StyleSheet.create({
  StoreContainer: {
    flexGrow: 1,
    width: '90%',
    marginTop: 5,
  },
  contentContainer: {          
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  paginationContainer: {
    height: 50,
    width: '90%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  leftArrow: {
    height: 40,
    width: 40
  },
  rightArrow: {
    height: 40,
    width: 40
  },
  paginationText: {
    color: 'black',
    fontWeight: 500,
    fontSize: 15
  }
})