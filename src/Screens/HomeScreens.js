import React  from "react";
// FlatList es una lista en Memoria, para que trabaje necesita una fuente de datos,,, etiqueta de apertura y cierre en 1 mismo
import {View, Text, Button, StyleSheet, FlatList, TouchableOpacity} from "react-native"
// extension Material Icons Theme
// Tokio 
// Auto Rename Tag -> cambia el del cierre

//tipo json, en string por muestra
const Menu_Data = [
    {id: '1' , description: 'Pizza', price: '37,000 COP', 
        info:'Tomate,Mozarrella,Peperoni'},
    {id: '2' , description: 'Hamburguer', price: '17,000 COP', 
        info:'Pan, Papas, Salchicha, Salsas'}
]

const HomeScreen = ({navigation}) => { // indicar que va a navegacion
    return (
        // div no debe estar, porq sirve para react, pero estamos en movil
        // view no se presiona, se toochaboleoPacity
        <View style= {styles.container}> 
            <FlatList
                // Parametros: 3: "como son propiedades, no se separa por coma", "keyExtrator no CAMBIA"
                data = {Menu_Data}
                keyExtractor={item => item.id}
                renderItem={ ({item}) => (
                    //Usamos una etiqueta para mostrar la informacion, va a iterar
                    <TouchableOpacity // o minuscula
                        style = {styles.card}
                        onPrress = {() => navigation.navigate('Details', {menu:item})}
                    
                    >
                        <Text style= {styles.title}>{item.description}</Text>
                        <Text style = {styles.info}>{item.info}</Text> 
                        <Text style = {styles.text}>{item.price}</Text> 
                    </TouchableOpacity>
                )}

            /> 
            
        </View>
    )
}

// agregando 1 estilo
const styles = StyleSheet.create({
    container: {
        flex:1
    }, // 1 solo bloque
    card: {
        padding: 20,
        marginRight: 8,
        backgroundColor: '#eb7329',
        borderRadius: 10
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold'
    },
    text: {
        fontSize: 15,
        color: '#DDD',
        textAlign: 'right'
    },
    info : {
        fontSize:16,
        textAlign: 'left'
    }
})
export default HomeScreen