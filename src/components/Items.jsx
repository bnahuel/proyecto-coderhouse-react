import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import { useNavigate } from "react-router-dom";

function Item({ item }) {
  const navigate = useNavigate();

  return (
    <Col lg={3} md={6} className="mb-4">
      <Card className="h-100">
        <Card.Img variant="top" src={item.thumbnail} />
        <Card.Body>
          <Card.Title>{item.title}</Card.Title>
          <Card.Text>{item.category}</Card.Text>
          <Button onClick={() => navigate(`/item/${item.id}`)}>
            Ver Más
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Item;