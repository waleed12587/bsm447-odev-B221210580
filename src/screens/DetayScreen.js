import React from 'react';
import {View ,Text,StyleSheet} from 'react-native';

export default function DetayScreen({route}) {

    const {il} = route.params;

    return (
        <View style={styles.container}> 
        <Text style={styles.title}>{il.name}</Text>
        <Text>bolge: {il.region.tr}</Text>
        <Text>nufus:{il.population.toLocaleString('tr-Tr')}</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {flex:1, justifyContent: 'center', alignItems:'center',padding:16},
    title: {fontSize:18, fontWeight: 'bold', marginBottom:12},
});
