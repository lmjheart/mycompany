import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Team from './components/Team';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('주문제작 문의');

  const openModal = (title?: string) => {
    if (title) {
      setModalTitle(title);
    } else {
      setModalTitle('주문제작 문의');
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Adjust for sticky header height
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isModalOpen]);


  return (
    <div className="bg-ivory text-warm-brown font-body">
      <Header onNavClick={handleNavClick} onOrderClick={() => openModal()} />
      <main>
        <Hero />
        <Features />
        <Pricing onOrderClick={openModal} />
        <FAQ />
        <Team />
        <CTA onOrderClick={openModal}/>
      </main>
      <Footer />
      <Modal isOpen={isModalOpen} onClose={closeModal} title={modalTitle}>
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-warm-brown/80">이름</label>
            <input type="text" id="name" name="name" className="mt-1 block w-full px-3 py-2 bg-light-beige border border-warm-brown/20 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" />
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-warm-brown/80">연락처 (이메일 또는 전화번호)</label>
            <input type="text" id="contact" name="contact" className="mt-1 block w-full px-3 py-2 bg-light-beige border border-warm-brown/20 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent" />
          </div>
           <div>
            <label htmlFor="product" className="block text-sm font-medium text-warm-brown/80">원하는 소품 (선택)</label>
            <select id="product" name="product" className="mt-1 block w-full px-3 py-2 bg-light-beige border border-warm-brown/20 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent">
              <option>선택 안함</option>
              <option>감성 머그컵</option>
              <option>특별한 노트</option>
              <option>하나뿐인 액자</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-warm-brown/80">문의 내용 및 원하는 문구</label>
            <textarea id="message" name="message" rows={4} className="mt-1 block w-full px-3 py-2 bg-light-beige border border-warm-brown/20 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"></textarea>
          </div>
          <div className="text-right">
            <button type="submit" className="bg-accent text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-80 transition-all">
              문의 보내기
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default App;