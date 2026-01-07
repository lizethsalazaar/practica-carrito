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
  { id: 9, image: img4, name: "La Costa", description: "Boso de hombro elegante de piel.", price: 2700, stock: 9 },
];

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [desiredQuantity, setDesiredQuantity] = useState(1);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const getAvailableStock = (productId) => {
    const product = products.find(p => p.id === productId);
    const item = cart.find(p => p.id === productId);
    return item ? product.stock - item.quantity : product.stock;
  };

  const handleAddClick = (product) => {
    setSelectedProduct(product);
    setDesiredQuantity(1);
    setShowQuantityModal(true);
  };

  const addToCartWithQuantity = () => {
    const product = selectedProduct;
    const quantityToAdd = Math.min(desiredQuantity, getAvailableStock(product.id));

    if (quantityToAdd <= 0) {
      alert("Ya no hay productos en el stock");
      setShowQuantityModal(false);
      return;
    }

    const item = cart.find(p => p.id === product.id);

    if (item) {
      setCart(cart.map(p =>
        p.id === product.id ? { ...p, quantity: p.quantity + quantityToAdd } : p
      ));
    } else {
      setCart([...cart, { ...product, quantity: quantityToAdd }]);
    }

    setShowQuantityModal(false);
  };

  const changeQuantity = (itemId, delta) => {
    const item = cart.find(p => p.id === itemId);
    const product = products.find(p => p.id === itemId);

    if (delta > 0 && item.quantity >= product.stock) {
      alert("Lo sentimos, ya no quedan mas productos en el stock");
      return;
    }

    const newQuantity = item.quantity + delta;

    if (newQuantity <= 0) {
      removeItem(itemId);
    } else {
      setCart(cart.map(p =>
        p.id === itemId ? { ...p, quantity: newQuantity } : p
      ));
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(p => p.id !== id));
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const pay = () => {
    setProducts(products.map(product => {
      const item = cart.find(p => p.id === product.id);
      return item ? { ...product, stock: product.stock - item.quantity } : product;
    }));

    alert("El pago ha sido completado con exito");
    setCart([]);
    setShowCart(false);
  };

  return (
    <>
      <header>
        <div className="header-container">
          <h1>zeth</h1>
          <button className="btn-cart" onClick={() => setShowCart(true)}>
            <i className="fa-solid fa-cart-shopping"></i>
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </header>

      <main className="products">
        {products.map(product => {
          const availableStock = getAvailableStock(product.id);

          return (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.name} className="img" />
              <h3 className="product-name">{product.name}</h3>
              <p>{product.description}</p>
              <p>Precio: ${product.price}</p>
              <p>Stock: {availableStock}</p>

              <button
                className="btn-add"
                onClick={() => handleAddClick(product)}
                disabled={availableStock === 0}
              >
                {availableStock === 0 ? "Sin stock" : "Agregar"}
              </button>
            </div>
          );
        })}
      </main>

      {showCart && (
        <div className="modal">
          <div className="modal-content">
            <button className="btn-close" onClick={() => setShowCart(false)}>X</button>
            <h2>Carrito</h2>

            {cart.length === 0 && <p>Carrito vacío</p>}

            {cart.map(item => (
              <div key={item.id} className="item-product">
                <strong className="name-product">
                  <span className="product-name">{item.name}</span>
                  <span className="product-price">Precio: ${item.price}</span>
                </strong>

                <div className="quantity-row">
                  <div className="quantity-buttons">
                    <p>Cantidad:
                      <button className="btn-quantity" onClick={() => changeQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button className="btn-quantity" onClick={() => changeQuantity(item.id, 1)}>+</button>
                    </p>
                  </div>
                  <div>
                    <button className="btn-remove" onClick={() => removeItem(item.id)}>
                      <i className="fa-regular fa-trash-can"></i>
                    </button>
                  </div>
                </div>
                <p className="product-subtotal">Subtotal: ${item.price * item.quantity}</p>
                <hr />
              </div>
            ))}

            <h3 className="cart-total">Total: ${total}</h3>
            {cart.length > 0 && (
              <button className="btn-pay" onClick={pay}>
                Proceder al pago
              </button>
            )}
          </div>
        </div>
      )}

      {showQuantityModal && selectedProduct && (
        <div className="modal">
          <div className="modal-content">
            <h3 className="modal-name">{selectedProduct.name}</h3>
            <p className="modal-stock">Stock disponible: {getAvailableStock(selectedProduct.id)}</p>

            <input
            className="modal-input"
              type="number"
              min="1"
              max={getAvailableStock(selectedProduct.id)}
              value={desiredQuantity}
              onChange={(e) => setDesiredQuantity(Number(e.target.value))}
            />

            <div className="buttons-modal">
              <button className="btn-modal" onClick={addToCartWithQuantity}>Agregar</button>
              <button className="btn-modal" onClick={() => setShowQuantityModal(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
