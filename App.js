/*
import React from 'react';
import {NavigationContainer} from '@react-navigation/native'; // navegacion
import {createStackNavigator} from '@react-navigation/stack';

// las importacion de los componentes ya creados
import HomeScreen from '../prueba1/src/Screens/HomeScreens';
import DetailsScreen  from '../prueba1/src/Screens/DetailsScreen';

const Stack = createStackNavigator(); 

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName='Home' // configurar pantalla principal
        //screenOptions={} // configuracion de estilos(por confirmar)
      >
        <Stack.Screen
          name = 'Home'
          component={HomeScreen}//aca va mi componente importado
          options={{title:'Nuestro Menu'}}
        />
        <Stack.Screen
            name = 'Details'
            component={DetailsScreen}//aca va mi componente importado
            options={{title:'Detalle del Menu'}}
          />


      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App;
*/
// NOS DEBE DE TRAER LA LIBREIRA DE TAB
// TRAER ICONOS VECTORICONS DE REACT

/*
import React from 'react';
import {NavigationContainer} from '@react-navigation/native'; // navegacion
import {createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../prueba1/src/Screens/HomeScreens';
import DetailsScreen  from '../prueba1/src/Screens/DetailsScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions = {({route}) => ({
          tabBarIcon: ({focused, color, size}) => {
            let iconName;
            if(route.description === 'Home') {
              iconName = focused ? 'restaurante': 'restaurante-outline'; // si estoy en el menu, genera el foco ahi
            }
            else if (route.details === 'Details'){
              iconName = focused ? 'details' : 'details-outline'
            }
            // poner mas opciones de componentes
            return <Icon name = {iconName} size = {size} color = {color}  />
          },
          tabBarActivateTintColor: '#F4511e',
          tabBarInactiveTintColor: '#d6a1a1',
          headerTintColor : '#d77575'

        }) }
        >
        <Tab.Screen
          name = 'Home'
          component = {HomeScreen}
          options = {{title: 'Nuestro Menu'}}
        />
        <Tab.Screen
          name = 'Details'
          component = {DetailsScreen}
          options = {{title: 'Detalle del Menu'}}
        />


      </Tab.Navigator>
    </NavigationContainer>
  )
}

export default App;


*/

import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer'; // NAVIGATER EN ESTE CASO
import Icon from 'react-native-vector-icons'

//importacion de los componentes y/o pantallas
import HomeScreen from '../prueba1/src/Screens/HomeScreens';
import DetailsScreen from '../prueba1/src/Screens/DetailsScreen';


const Drawer = createDrawerNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName='Home' // que sepa donde va a comenzar
        screenOptions={{
          drawerActiveTintColor: '#d76060',
          drawerInactiveTintColor: '#916060',
          drawerStyle: {
            backgroundColor: '#fff',
            width: 240
          }
        }}
      />
      
        <Drawer.Screen
          name = "Menu"
          component={HomeScreen}
          options={{title: 'Menu principal',
            drawerIcon: ({color}) => <Icon name="restaurant-outline" size = {22} /> 
          }}
        />
        <Drawer.Screen
          name = "Details"
          component={DetailsScreen}
          options={{title: 'Detalles del producto',
            drawerIcon: ({color}) => <Icon name="menu-outline" size = {22} /> 
          }}
        />

    </NavigationContainer>

  )
}
export default App
