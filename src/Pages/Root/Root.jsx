import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../../Component/Navbar/Navbar';
import Footer from '../../Component/Footer/Footer'
import Container from '../../Component/Container/Container';

const Root = () => {
  return (
    <div>
      <Container>
        <Navbar />
        <Outlet />
        <Footer />
      </Container>
    </div>
  );
};

export default Root;
