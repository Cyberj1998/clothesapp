import { StyleSheet, ScrollView } from 'react-native'
import OffertCard from './OffertCard'
import { useEffect, useState } from 'react'
import Loader from './Loader'
import products from './Products'

import { createClient } from '@supabase/supabase-js'
const supabaseUrl ='https://vbjtxjprqjeydsnyrxgp.supabase.co'
const supabaseKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZianR4anBycWpleWRzbnlyeGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUyMjc3MzMsImV4cCI6MjA1MDgwMzczM30.pYIhd7THaDdRVQhk13oQv30g0ndz3af1LvWE0oSVj0s'
const supabase = createClient(supabaseUrl, supabaseKey)

export default function Offert() {

  const[offertProducts,setOffertProducts]=useState([])


  const fetchData = async () => {
    try {       
      let { data: products, error } = await supabase
        .from('tshirt')
        .select('*')
        .eq('oferta', true)
          
          
      if (error) {
        console.error('Error fetching data:', error)
        return null
      }
    
      console.log(products)
      setOffertProducts(products)
      return products
    } catch (error) {
      console.error('Unexpected error:', error)
      return null
    }
  }

  useEffect(()=>{
    fetchData()
  },[])



  return (
    <ScrollView style={styles.offertSection}>
      {
        offertProducts === 0 ? (
          <Loader />
        ) : (
          offertProducts.map((product)=>(
            product.oferta === true ? (
              <OffertCard 
                product={product}
                key={product.id}
              />
            ) : ''
          ))
        )
      }
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  offertSection: {
    width: '90%',
    height: '90%',
    marginTop: 5,
  }
})