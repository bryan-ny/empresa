import React, { useState } from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import { globalStyles } from './global';

import { globalStyles } from './global';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Home from './componentes/Home';
import About from './componentes/About';
import Services from './componentes/Services';
import Contact from './componentes/Contact';
import { SafeAreaView, ScrollView } from 'react-native';

export default function App() {
  const [pagina, setPagina] = useState('home');
  const renderPage = () => {
    switch (pagina) {
      case 'nome':
        return <Home />
      case 'sobre':
        return <About />;
      case 'servicos':
        return <Services />;
      case 'contato':
        return <Contact />;
      default:
        return <Home />;
    }
  };
  return (
    <SafeAreaView style={globalStyles.container}>
      <Header pagina={pagina} setpagina={setPagina} />
      <ScrollView contentContainerStyle={globalStyles.content}>
        {renderPage()}
      </ScrollView>
    </SafeAreaView>
  );

}
