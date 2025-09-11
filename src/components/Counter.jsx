import { useState } from "react";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";

function Counter() {
  const [count, setCount] = useState(0);

  const handleAdd = () => setCount(count + 1);
  const handleSub = () => {
    if (count > 0) setCount(count - 1);
  };

  return (
    <div>
      <p className="fw-bold">Cantidad: {count}</p>
      <ButtonGroup>
        <Button variant="success" onClick={handleAdd}>
          +
        </Button>
        <Button variant="danger" onClick={handleSub}>
          -
        </Button>
        <Button variant="primary">Añadir al carrito</Button>
      </ButtonGroup>
    </div>
  );
}

export default Counter;