import { StyleSheet, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

//-------navigation imports
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import 'react-native-gesture-handler';

//--------images imports
import CartImage from './assets/cart.png'
import HomeImage from './assets/home.png'
import FavoriteIcon from './assets/heart.png'
import OfferIcon from './assets/offer.png'
import AdminIcon from './assets/admin.png'

//------components imports
import NavBar from './components/NavBar';
import Banner from './components/Banner';
import OfferBanner from './components/OfferBanner';
import Categories from './components/Categories';
import Store from './components/Store';
import Favorites from './components/Favorites';
import FavoriteNavBar from './components/FavoriteNavBar';
import Offert from './components/Offert';
import Cart from './components/Cart';
import OrdersRecived from './components/OrdersRecived';
import SignInSignUp from './components/SignInSignUp';
import CartNavBar from './components/CartNavBar';

//---------Redux store imports
import { Provider } from 'react-redux';
import store from './store/Store';
import { useSelector } from 'react-redux';

//---------supabase imports
import { createClient } from '@supabase/supabase-js'
const supabaseUrl ='https://vbjtxjprqjeydsnyrxgp.supabase.co'
const supabaseKey ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZianR4anBycWpleWRzbnlyeGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUyMjc3MzMsImV4cCI6MjA1MDgwMzczM30.pYIhd7THaDdRVQhk13oQv30g0ndz3af1LvWE0oSVj0s'
const supabase = createClient(supabaseUrl, supabaseKey)

//----------local products
import products from './components/Products';


//home screen
  function HomeScreen() {
    
    const [category, setCategory] = useState('todo');
    const [search,setSearch]=useState('');
    const[productsDatabase,setProductsDatabase]=useState([])


    //---------pagination logic

    const[paginationNumber,setPaginationNumber]=useState(0)

    const [endValue,setEndValue] = useState(9)
    const [initialValue,setInitialValue] = useState(0)
    
       const fetchData = async () => {
          try {       
            let { data: products, error } = await supabase
              .from('tshirt')
              .select('*')
              .range(initialValue, endValue)
          
          
            if (error) {
              console.error('Error fetching data:', error)
              return null
            }
    
            console.log(products)
            setProductsDatabase(products)
            return products
          } catch (error) {
            console.error('Unexpected error:', error)
            return null
          }
        }

        const fetchDataForPagination = async () => {
          try {       
            let { data: quantity, error } = await supabase
              .from('tshirt')
              .select('id')
          
            if (error) {
              console.error('Error fetching data:', error)
              return null
            }
    
            console.log(quantity)
            setPaginationNumber(quantity.length)
            return quantity
          } catch (error) {
            console.error('Unexpected error:', error)
            return null
          }
        }


        const fetchDataBySearch = async () => {
          try {
            const { data: tshirt, error } = await supabase
              .from('tshirt')
              .select('*')
              .ilike('name', `%${search}%`)
    
            if (error) {
              console.error('Error fetching data:', error)
              return null
            }
    
            console.log(tshirt)
            setProductsDatabase(tshirt)
            return tshirt
          } catch (error) {
            console.error('Unexpected error:', error)
            return null
          }
        }
    
    
      useEffect(()=>{
        fetchDataForPagination()
        fetchData()
      },[initialValue, endValue])

    return (
      <SafeAreaView style={styles.container}>
        <NavBar search={search} setSearch={setSearch} fetchDataBySearch={fetchDataBySearch} />
        <Banner />
        {
          productsDatabase.length != 0 ? (
            <Categories setCategory={setCategory} setSearch={setSearch} search={search} fetchData={fetchData} />
          ) : (
            ''
          )
        }
        <Store category={category} productsDatabase={productsDatabase} paginationNumber={paginationNumber} setInitialValue={setInitialValue} initialValue={initialValue} setEndValue={setEndValue} endValue={endValue} />
      </SafeAreaView>
    );
  }

  //favorite screen
  function FavoritesScreen() {
  return (
    <>
      <SafeAreaView style={styles.container}>
        <FavoriteNavBar />
        <Favorites />
      </SafeAreaView>
    </>
  );
  }

  //offert screen
  function OffersScreen() {
  return (
    <>
      <SafeAreaView style={styles.container}>
        <OfferBanner />
        <Offert />
      </SafeAreaView>
    </>
  );
  }

  //Cart screen
  function CartScreen() {

  const[modal,setModal]=useState(false)

  return (
    <>
      <SafeAreaView style={styles.container}>
        <CartNavBar setModal={setModal} />
        <Cart modal={modal} setModal={setModal} />
      </SafeAreaView>
    </>
  );
  }


  //admin screen
  function AdminScreen() {

  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  return (
    <>
      <SafeAreaView style={styles.container}>
        {
          user ? (
            <OrdersRecived supabase={supabase} />
          ) : (
            <SignInSignUp 
              user={user} 
              setUser={setUser} 
              email={email} 
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              loading={loading}
              setLoading={setLoading}
              error={error}
              setError={setError}
              supabase={supabase}
            />
          )
        }
      </SafeAreaView>
    </>
  );
  }

export default function App() {

  const Tab = createBottomTabNavigator();

  //const cartQuantity = useSelector(state => state.cart.cartTotalQuantity)

  return (   
    <Provider store={store}>
      <NavigationContainer >
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen
            name="home"
            component={HomeScreen}
            options={{
              tabBarIcon: ({ size }) => (
                <Image source={HomeImage} style={{ width: size, height: size }} resizeMode="contain" />
              ),
            }}
          />
          <Tab.Screen
            name="favorites"
            component={FavoritesScreen}
            options={{
              tabBarIcon: ({ size }) => (
                <Image source={FavoriteIcon} style={{ width: size, height: size }} resizeMode="contain" />
              ),
            }}
          />
          <Tab.Screen
            name="offers"
            component={OffersScreen}
            options={{
              tabBarIcon: ({ size }) => (
                <Image source={OfferIcon} style={{ width: size, height: size }} resizeMode="contain" />
              ),
            }}
          />
          <Tab.Screen
            name="admin"
            component={AdminScreen}
            options={{
              tabBarIcon: ({ size }) => (
                <Image source={AdminIcon} style={{ width: size, height: size }} resizeMode="contain" />
              ),
            }}
          />
          <Tab.Screen
            name="cart"
            component={CartScreen}
            options={{
              tabBarIcon: ({ size }) => (
                <Image source={CartImage} style={{ width: size, height: size }} resizeMode="contain" />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}


const styles = StyleSheet.create({
  container: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'start',
  },
});