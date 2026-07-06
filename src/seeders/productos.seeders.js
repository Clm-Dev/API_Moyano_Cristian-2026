
import db from "../config/firebase.js";

import { collection, addDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

const products = [
    {
        title: "Teclado Mecánico RGB",
        description: "Teclado compacto con switches tipo blue y retroiluminación.",
        price: 45000,
        stock: 15
    },
    {
        title: "Mouse Óptico Gamer",
        description: "Mouse ergonómico con sensor de alta precisión hasta 7200 DPI.",
        price: 22000,
        stock: 8
    },
    {
        title: "Auriculares Inalámbricos",
        description: "Conexión Bluetooth 5.0 y cancelación de ruido activa.",
        price: 68000,
        stock: 20
    },
    {
        title: "Monitor 24\" Full HD",
        description: "Pantalla IPS de 75Hz ideal para oficina y gaming casual.",
        price: 135000,
        stock: 5
    },
    {
        title: "Pad Mouse Gamer XL",
        description: "Superficie de tela optimizada para deslizamiento rápido y base de goma.",
        price: 12000,
        stock: 30
    }
];


const createProducts = () => {
  products.forEach(async (product) => {
    await addDoc(productsCollection, product);
  });

};

createProducts();