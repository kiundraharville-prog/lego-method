import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import ProductCard from "./components/ProductCard";

// Import images from assets folder
import laptopImg from "./assets/laptop.webp";
import phoneImg from "./assets/smartphone.avif";
import keyboardImg from "./assets/keyboard.webp";

function App() {
  return (
    <div style={styles.container}>
      <ProductCard
        title="Laptop"
        price={999}
        imageURL={laptopImg}
      />

      <ProductCard
        title="Smartphone"
        price={699}
        imageURL={phoneImg}
      />

      <ProductCard
        title="Keyboard"
        price={129}
        imageURL={keyboardImg}
      />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",          // Flexbox
    gap: "20px",
    justifyContent: "center",
    marginTop: "40px"
  }
};

export default App;


