import { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import CustomContext from "../context/CustomProvider.jsx";

function Counter({ item }) {
  const [count, setCount] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useContext(CustomContext);

  const handleAdd = () => setCount(prev => prev + 1);
  const handleSub = () => setCount(prev => Math.max(prev - 1, 1));

  const handleAddToCart = () => {
    addItem({ ...item }, count);
    setAdded(true);
  };

  if (added) return <p className="text-success fw-bold">Producto agregado al carrito ✅</p>;

  return (
    <div>
      <p className="fw-bold">Cantidad: {count}</p>
      <ButtonGroup>
        <Button variant="success" onClick={handleAdd}>+</Button>
        <Button variant="danger" onClick={handleSub} disabled={count === 1}>-</Button>
        <Button variant="primary" onClick={handleAddToCart}>Añadir al carrito</Button>
      </ButtonGroup>
    </div>
  );
}

export default Counter;