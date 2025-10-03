import { useContext } from "react";
import CustomContext from "../context/CustomProvider.jsx";
import { Button, ListGroup, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function CartContainer() {
  const { cartItems, getTotalPrice, removeOneItem, removeItem, clearCart } =
    useContext(CustomContext);
  const total = getTotalPrice();
  const navigate = useNavigate();

  if (cartItems.length === 0) return <div>No tienes nada en el carrito</div>;

  return (
    <div className="d-flex flex-column mt-5 align-items-center justify-content-center">
      <ListGroup className="w-50">
        {cartItems.map((item) => (
          <ListGroup.Item
            key={item.id}
            className="d-flex justify-content-between align-items-center"
          >
            <div>
              <Image
                src={item?.image}
                style={{ height: 100, marginRight: "1rem" }}
              />
              {item.name} - ${item.price} x {item.quantity}
            </div>
            <div>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => removeOneItem(item.id)}
              >
                -
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeItem(item.id)}
              >
                Eliminar todo
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <h2 className="mt-5">Total: ${total}</h2>

      <div className="d-flex flex-column w-50 mt-3">
        <Button onClick={() => navigate("/checkout")}>Checkout</Button>
        <Button
          variant="secondary"
          className="mt-2"
          onClick={() => clearCart()}
        >
          Vaciar carrito
        </Button>
        <Button
          variant="outline-primary"
          className="mt-2"
          onClick={() => navigate("/")}
        >
          Seguir comprando
        </Button>
      </div>
    </div>
  );
}

export default CartContainer;