import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CustomProvider } from "./context/CustomProvider.jsx";
import Header from "./components/Header";
import ItemListContainer from "./components/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer";
import CartContainer from "./components/CartContainer";
import Checkout from "./components/Checkout";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <CustomProvider>
      <BrowserRouter>
        <Header />
        <div className="container min-vh-100 mt-4">
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/category/:id" element={<ItemListContainer />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            <Route path="/cart" element={<CartContainer />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CustomProvider>
  );
}

export default App;