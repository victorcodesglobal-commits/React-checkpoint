import React from 'react';
// Importing specific components from react-bootstrap
import { Navbar, Container, Row, Col, Card, Button } from 'react-bootstrap';

function App() {
  return (
    <>
      {/* 1. Navbar Component */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">My React App</Navbar.Brand>
        </Container>
      </Navbar>

      {/* Main Content Area */}
      <Container className="mt-5">
        
        {/* 2. Heading */}
        <h1 className="text-center mb-4">Welcome to My First React Checkpoint</h1>
        
        {/* 3. Grid Row containing 3 Cards */}
        <Row className="g-4">
          
          {/* Card 1 */}
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Feature One</Card.Title>
                <Card.Text>
                  This is the first card showcasing how easily components can be built using React Bootstrap utilities.
                </Card.Text>
                <Button variant="primary">Explore</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 2 */}
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Feature Two</Card.Title>
                <Card.Text>
                  React fragments allow you to group a list of children without adding extra nodes to the DOM tree.
                </Card.Text>
                <Button variant="success">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Card 3 */}
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>Feature Three</Card.Title>
                <Card.Text>
                  Bootstrap grids make managing responsive behavior across multiple screen sizes seamless.
                </Card.Text>
                <Button variant="danger">Get Started</Button>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </>
  );
}

export default App;