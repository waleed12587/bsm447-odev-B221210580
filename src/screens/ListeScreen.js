import react from 'react';
import {View,Button,Text,StyleSheet} from 'react-native';

export default function ListeScreen({navigation}) {
//ornek 

const ornekIl = { 
    id :25,
    name : "erzurum",
    population : 737373,
        region: {tr: 'dogu anadolu'},
};
return  (
    <View style={styles.container}> 
    <Text style={styles.title}>Dogu Anadolu illeri (Liste)</Text>
    <Button title="Ornek Il Detayina git"
    onPress={()=>navigation.navigate('Detay' ,{il: ornekIl})}/>
    </View>
);
}

const styles = StyleSheet.create({
    container:{ flex:1 , justyfycontent:'center', alignItems:'center',padding :16},
    title:{fontSize:18, fontWeight: 'bold',marginBottom:16},
});