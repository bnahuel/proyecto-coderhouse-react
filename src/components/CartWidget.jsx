import { Badge, Button } from "react-bootstrap";
import { useContext } from "react";
import CustomContext from "../context/CustomProvider.jsx";
import { useNavigate } from "react-router-dom";

function CartWidget() {
  const { getTotalItems } = useContext(CustomContext);
  const quantity = getTotalItems();
  const navigate = useNavigate();

  return (
    <Button variant="dark" onClick={() => navigate("/cart")}>
      🛒 <Badge bg="secondary">{quantity}</Badge>
    </Button>
  );
}

export default CartWidget;