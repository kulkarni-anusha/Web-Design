import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import Destination from './Destination';  
import Planner from './Planner';
import Modal from './Modal';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home openModal={() => setIsModalOpen(true)} />;
      case 'destination':  
        return <Destination setCurrentPage={setCurrentPage} />;
      case 'planner':
        return <Planner />;
      default:
        return <Home openModal={() => setIsModalOpen(true)} />;
    }
  };

  return (
    <div className="app">
      <Header setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}