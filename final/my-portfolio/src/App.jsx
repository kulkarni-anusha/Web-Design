import { useState } from "react";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./components/Home/Home";
import About from "./components/about/About";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Modal from "./components/modal/Modal";
import "./App.css";

function App() {
  const [page, setPage] = useState("Home");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return (
    <>
      <Header pageChange={handlePageChange} />
        {page === "Home" && <Home pageChange={handlePageChange} />}
        {page === "About" && <About />}
        {page === "Experience" && <Experience />}
        {page === "Projects" && <Projects />}
      <Footer openModal={openModal} />
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
}

export default App;
