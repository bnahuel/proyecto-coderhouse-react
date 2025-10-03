import { useContext } from "react";
import { Button, Form } from "react-bootstrap";
import CustomContext from "../context/CustomProvider.jsx";
import { serverTimestamp } from "firebase/firestore";
import { createOrder } from "../firebase/db";

function Checkout() {
  const { cartItems, getTotalPrice, clearCart } = useContext(CustomContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const email = form.email.value;
    const name = form.name.value;
    const phone = form.phone.value;

    const order = {
      buyer: { email, name, phone },
      total: getTotalPrice(),
      items: cartItems,
      date: serverTimestamp()
    };

    await createOrder(order);
    clearCart();
    alert("Compra realizada con éxito ✅");
  };

  if (cartItems.length === 0) return <div>No hay productos en el carrito</div>;

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email</Form.Label>
        <Form.Control type="email" required />
      </Form.Group>

      <Form.Group className="mb-3" controlId="name">
        <Form.Label>Nombre</Form.Label>
        <Form.Control type="text" required />
      </Form.Group>

      <Form.Group className="mb-3" controlId="phone">
        <Form.Label>Teléfono</Form.Label>
        <Form.Control type="text" required />
      </Form.Group>

      <Button type="submit" variant="primary">Finalizar Compra</Button>
    </Form>
  );
}

export default Checkout;