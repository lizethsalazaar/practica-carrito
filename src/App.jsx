import { useState, useEffect } from "react";
import "./App.css";
import img1 from "./assets/images/img1.jpeg";
import img2 from "./assets/images/img2.jpeg";
import img3 from "./assets/images/img3.jpeg";
import img4 from "./assets/images/img4.jpeg";
import img5 from "./assets/images/img5.jpeg";
import img6 from "./assets/images/img6.jpeg";
import img7 from "./assets/images/img7.jpeg";
import img8 from "./assets/images/img8.jpeg";
import img9 from "./assets/images/img9.jpeg";

const initialProducts = [
  { id: 1, image: img9, name: "Nereidas", description: "Zapatos de piel con plataforma.", price: 5300, stock: 2 },
  { id: 2, image: img2, name: "Conjunto Traje", description: "Traje estilo vintage de mezclilla.", price: 2600, stock: 7 },
  { id: 3, image: img7, name: "Camisa Marinero", description: "Camisera de rayas con cuello de marinero.", price: 2200, stock: 4 },
  { id: 4, image: img5, name: "Polo Chaleco", description: "Polo amarilla con detalles blancos.", price: 1900, stock: 5 },
  { id: 5, image: img3, name: "Gorra Beisbol", description: "Gorra de pana bordada.", price: 980, stock: 1 },
  { id: 6, image: img6, name: "Livesso", description: "Blazer negro de ajuste regular corto.", price: 2100, stock: 3 },
  { id: 7, image: img8, name: "Solezae Zuecos", description: "Plataforma gruesa tipo boston.", price: 3500, stock: 6 },
  { id: 8, image: img1, name: "Short Rayas", description: "Short azul con rayas blancas y pinzas.", price: 850, stock: 8 },
  { id: 9, image: img4, name: "La Costa", description: "Bolso de hombro elegante de piel.", price: 2700, stock: 9 },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);

    if (product.stock <= 0) {
      alert("Lo sentimos, no hay productos disponibles en el stock");
      return;
    }

    const item = cart.find(p => p.id === productId);

    if (item) {
      if (item.quantity < product.stock) {
        setCart(cart.map(p =>
          p.id === productId ? { ...p, quantity: p.quantity + 1 } : p
        ));
      }
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    setProducts(products.map(p =>
      p.id === productId ? { ...p, stock: p.stock - 1 } : p
    ));
  };

  const changeQuantity = (itemId, delta) => {
    const item = cart.find(p => p.id === itemId);
    const product = products.find(p => p.id === itemId);

    if (delta > 0 && product.stock <= 0) {
      alert("Ya no quedan mas productos en el stock");
      return;
    }

    const newQuantity = item.quantity + delta;

    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      setCart(cart.map(p =>
        p.id === itemId ? { ...p, quantity: newQuantity } : p
      ));
      setProducts(products.map(p =>
        p.id === itemId ? { ...p, stock: p.stock - delta } : p
      ));
    }
  };

  const removeItem = (id) => {
    const item = cart.find(p => p.id === id);
    setProducts(products.map(p =>
      p.id === id ? { ...p, stock: p.stock + item.quantity } : p
    ));
    setCart(cart.filter(p => p.id !== id));
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

  const pay = () => {
    alert("Pago completado con exito");
    setCart([]);
    setProducts(initialProducts);
    setShowCart(false);
  };

  return (
    <>
      <header>
        <div className="header-container">
          <h1>zeth</h1>
          <button className="btn-cart" onClick={() => setShowCart(true)}>
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      </header>

      <main className="products">
        {products.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} className="img" />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Precio: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <button
              className="btn-add"
              onClick={() => addToCart(product.id)}
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? "Sin stock" : "Agregar"}
            </button>
          </div>
        ))}
      </main>

      {showCart && (
        <div className="modal">
          <div className="modal-content">
            <button className="btn-close" onClick={() => setShowCart(false)}>X</button>
            <h2>Carrito</h2>

            {cart.length === 0 && <p>Carrito vacío</p>}

            {cart.map(item => (
              <div key={item.id} className="item-product">
                <strong className="name-product">{item.name}</strong>

                <div className="quantity-row">
                  <p className="quantity-text">
                    Cantidad:
                    <button className="btn-quantity" onClick={() => changeQuantity(item.id, -1)}>-</button>
                    {item.quantity}
                    <button className="btn-quantity" onClick={() => changeQuantity(item.id, 1)}>+</button>
                  </p>
                  <button className="btn-remove" onClick={() => removeItem(item.id)}>
                    <i className="fa-regular fa-trash-can icon-trash"></i>
                  </button>
                </div>

                <hr />
              </div>
            ))}

            <h3>Total: ${total}</h3>
            {cart.length > 0 && <button className="btn-pay" onClick={pay}>Proceder al pago</button>}
          </div>
        </div>
      )}
    </>
  );
}

export default App;
