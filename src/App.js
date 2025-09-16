import React from 'react';
import { Card, Container } from 'react-bootstrap';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';

const firstName = "Jean"; // Change cette variable pour tester

const App = () => {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: '22rem' }} className="shadow-sm">
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <h4>
          {firstName ? `Hello, ${firstName} !` : "Hello, there !"}
        </h4>
        {firstName && (
          <img
            src="/assets/images/casque.jpeg" alt="Casque"


            className="mt-2 rounded-circle"
          />
        )}
      </div>
    </Container>
  );
};

export default App;
