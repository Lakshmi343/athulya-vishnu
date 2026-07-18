import React, { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import InvitationEnvelope from '../components/InvitationEnvelope';
import Invitation from './Invitation';
import './Home.css';

const Home = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  return (
    <LayoutGroup>
      <motion.div 
        className="home-page-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="home-overlay"></div>
        <AnimatePresence>
          {!isOpened && (
            <motion.div 
              key="envelope"
              className="envelope-section"
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] } }}
            >
              <InvitationEnvelope onOpen={handleOpenInvitation} />
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence>
          {isOpened && (
            <Invitation key="invitation" />
          )}
        </AnimatePresence>
      </motion.div>
    </LayoutGroup>
  );
};

export default Home;
