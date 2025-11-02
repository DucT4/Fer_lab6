import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <Container className="py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 mb-3">Contact Us</h1>
        <p className="lead text-muted">
          Have questions? We'd love to hear from you!
        </p>
      </div>

      <Row>
        <Col lg={8} className="mx-auto">
          <Card className="shadow-sm">
            <Card.Body className="p-4">
              {submitted && (
                <div className="alert alert-success" role="alert">
                  Thank you for your message! We'll get back to you soon.
                </div>
              )}

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Subject *</Form.Label>
                  <Form.Control
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="What is this about?"
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Your message here..."
                  />
                </Form.Group>

                <Button variant="primary" type="submit" size="lg">
                  Send Message
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={4} className="text-center mb-4">
          <div className="mb-3" style={{ fontSize: '3rem' }}>📍</div>
          <h5>Address</h5>
          <p className="text-muted">
            123 Orchid Street<br />
            Ho Chi Minh City, Vietnam
          </p>
        </Col>
        <Col md={4} className="text-center mb-4">
          <div className="mb-3" style={{ fontSize: '3rem' }}>📧</div>
          <h5>Email</h5>
          <p className="text-muted">
            info@orchids.com<br />
            support@orchids.com
          </p>
        </Col>
        <Col md={4} className="text-center mb-4">
          <div className="mb-3" style={{ fontSize: '3rem' }}>📞</div>
          <h5>Phone</h5>
          <p className="text-muted">
            +84 123 456 789<br />
            Mon-Fri: 9AM - 6PM
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
