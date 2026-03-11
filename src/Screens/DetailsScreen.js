import React from "react";
import {View, Text, StyleSheet} from 'react-native'

const DetailsScreen = ({route}) => {
        const { menu } = route.params;

    return (
        <View style={styles.container}>
            <Text style = {styles.description}>{menu.description}</Text>
            <Text style = {styles.price}>{menu.price}</Text>
            <Text style = {styles.info}>{menu.info}</Text>
        </View>

    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1
    },
    description: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    price: {
        fontSize: 20,
        color: 'green',
        marginVertical: 10
    },
    info : {
        fontSize:16,
        textAlign: 'center'
    }


})
export default DetailsScreen