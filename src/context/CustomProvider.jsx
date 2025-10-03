import { createContext, useState } from "react";

const CustomContext = createContext();

export const CustomProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addItem = (item, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.id === item.id);
      if (existing) {
        return prev.map(ci =>
          ci.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(ci => ci.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const getTotalItems = () =>
    cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const getTotalPrice = () =>
    cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateItemQuantity = (id, quantity) => {
    setCartItems(prev =>
      prev.map(ci => (ci.id === id ? { ...ci, quantity } : ci))
    );
  };

  const removeOneItem = (id) => {
    setCartItems(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  return (
    <CustomContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        removeOneItem,
        clearCart,
        getTotalItems,
        getTotalPrice,
        updateItemQuantity
      }}
    >
      {children}
    </CustomContext.Provider>
  );
};

export default CustomContext;