import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Banner from './components/Banner';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Banner />
      <main className="container my-5">
        <Routes>
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<BlogPost />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
