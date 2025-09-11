import { Col, Container, Image, Row } from "react-bootstrap";
import Counter from "./Counter";

function ItemDetail({ item }) {
  if (!item) return <p>Cargando producto...</p>;

  return (
    <Container className="mt-5">
      <Row className="align-items-center">
        <Col md={6} className="text-center">
          <Image src={item.thumbnail} fluid rounded />
        </Col>
        <Col md={6}>
          <h2>{item.title}</h2>
          <h4 className="text-success mb-3">${item.price}</h4>
          <p>{item.description}</p>
          <div className="mt-4">
            <Counter />
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ItemDetail;