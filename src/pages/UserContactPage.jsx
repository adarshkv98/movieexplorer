import React from 'react'
import NavBar from '../components/NavBar'
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap'

function UserContactPage() {
  return (
    <div>
         <NavBar/>


             <Container fluid className="bg-light py-5 min-vh-100">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-lg border-0">
            <Card.Body className="p-4">
              <h2 className="text-center mb-4">Contact Us</h2>
              <p className="text-center text-muted mb-4">
                Have a question or feedback? We'd love to hear from you!
              </p>
              <Form>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formMessage">
                  <Form.Label>Your Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="Type your message..." required />
                </Form.Group>

                <div className="d-grid">
                  <Button variant="primary" type="submit">
                    Send Message
                  </Button>
                </div>
              </Form>

              <div className="text-center text-muted mt-4">
                Or email us directly at <br />
                <strong>contact@movieexplorer.com</strong>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>

    </div>
  )
}

export default UserContactPage