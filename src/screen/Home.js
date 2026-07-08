import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity} from 'react-native'
import React from 'react'
import ImgEncabezado from '../../assets/fonfon.png'

const Home = () => {
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
        <Image
            source={ImgEncabezado}
            alt='FondoEncabezado'
            style={styles.ImgEncabezado}
        />
        <View style={styles.menuNav}>
            <Text style={styles.Titulo}></Text>
            <View style={styles.Menu}>
                <Text style={styles.Item}>Productos</Text>
            </View>
                        <View style={styles.Menu}>
                <Text style={styles.Item}>Galeria</Text>
            </View>
                        <View style={styles.Menu}>
                <Text style={styles.Item}>Contactos</Text>
            </View>

    </View>
      <Text>logradoooo</Text>
    </ScrollView>
  )
}

export default Home

const styles = StyleSheet.create({
    ImgEncabezado: {
        width: '100%',
        height: 200,
    },
})