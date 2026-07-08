import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ImageBackground } from 'react-native';
import ImgFondo from './assets/av.gif';
import { useState } from 'react';
import Home from './src/screen/Home.js';

export default function App() {
  const [Pagina, setPagina] = useState('');

  const Redirect=setTimeout(()=>{
    setPagina('Home')
  }, 5000);

  if (Pagina=='Home') {
    return <Home />
  }
  return (
    <ImageBackground
    source={ImgFondo}
    style={styles.ImgFondo}
    ></ImageBackground>
  );
}

const styles = StyleSheet.create({
  ImgFondo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

});
