import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Container, Card } from "react-bootstrap";

function App() {
  return (
    <>
      <div className="App">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand>First React App</Navbar.Brand>
          </Container>
        </Navbar>

        <Container className="mt-4">
          <h1>Welcome to React</h1>

          <div className="d-flex gap-3 mt-3">
            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 1</Card.Title>
                <Card.Text>First card</Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 2</Card.Title>
                <Card.Text>Second card</Card.Text>
              </Card.Body>
            </Card>

            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Card 3</Card.Title>
                <Card.Text>Third card</Card.Text>
              </Card.Body>
            </Card>
          </div>
        </Container>
      </div>
    </>
  );
}

export default App;
