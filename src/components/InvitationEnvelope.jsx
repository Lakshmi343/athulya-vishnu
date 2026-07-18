import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './InvitationEnvelope.css';

const InvitationEnvelope = ({ onOpen }) => {
  const [stage, setStage] = useState('idle'); // 'idle' | 'interacting' | 'detaching' | 'rising'

  const handleSealClick = () => {
    if (stage !== 'idle') return;
    
    // 1. Interaction (Wax seal compresses, glows, vibrates)
    setStage('interacting');
    
    // 2. Detachment & Flap opens
    setTimeout(() => {
      setStage('detaching');
    }, 600); // 0.6s for interaction

    // 3. Card rising & zooming
    setTimeout(() => {
      setStage('rising');
    }, 1800); // Wait for flap to open (1.2s)
    
    // 4. Trigger seamless layout expansion
    setTimeout(() => {
      onOpen();
    }, 3200);
  };

  return (
    <div className="envelope-3d-wrapper">
      {/* 1. Base structure layer */}
      <img src="/assets/wedding.png" className="envelope-base-spacer" alt="" />
      
      {/* 2. Back of the envelope */}
      <div className="envelope-back-inside"></div>

      {/* Golden Light & Dust Particles inside */}
      <AnimatePresence>
        {(stage === 'detaching' || stage === 'rising') && (
          <motion.div 
            className="envelope-inside-light"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
             <div className="dust-particle dp-1"></div>
             <div className="dust-particle dp-2"></div>
             <div className="dust-particle dp-3"></div>
             <div className="dust-particle dp-4"></div>
             <div className="dust-particle dp-5"></div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. The Invitation Card that slides out */}
      <motion.div 
        layoutId="invitation-card-container"
        className="envelope-inner-card"
        initial={{ y: "10%", rotateX: 0, rotateY: 0 }} 
        animate={
          stage === 'rising' ? { 
            y: "-65%", 
            scale: 1.05, 
            rotateX: 10,
            rotateY: -5,
            boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
            zIndex: 100 
          } : { 
            y: "10%", 
            scale: 1, 
            rotateX: 0, 
            rotateY: 0,
            boxShadow: "0 0 0 rgba(0,0,0,0)",
            zIndex: 2
          }
        }
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="inner-card-content">
           <AnimatePresence>
             {(stage === 'detaching' || stage === 'rising') && (
               <motion.div
                 initial={{ opacity: 0, y: 15 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 1.5, duration: 0.8 }}
               >
                 <h3 className="gold-text" style={{ fontFamily: "'Playfair Display', serif", fontStyle: "normal", marginBottom: "15px", fontSize: "1rem", letterSpacing: "3px" }}>
                   WELCOME TO OUR WEDDING
                 </h3>
               </motion.div>
             )}
           </AnimatePresence>
           <h2 className="cursive-text maroon-text names-inner"><span style={{ fontFamily: "'Alex Brush', cursive", fontSize: "1.25em", marginRight: "2px" }}>A</span>thulya & Vishnu</h2>
           <p className="accent-text gold-text tagline-inner">TOGETHER FOREVER</p>
        </div>
      </motion.div>

      {/* 4. Bottom Body Layer of the envelope */}
      <div className="envelope-body-layer">
        <img src="/assets/wedding.png" alt="Envelope Body" />
      </div>

      {/* 5. Top Flap Layer (Flips open) */}
      <motion.div 
        className="envelope-flap-layer"
        initial={{ rotateX: 0 }}
        animate={(stage === 'detaching' || stage === 'rising') ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 10 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src="/assets/wedding.png" alt="Envelope Flap" className="flap-front" />
        <div className="flap-back"></div>
      </motion.div>

      {/* 6. Clickable Wax Seal */}
      <AnimatePresence>
        {(stage === 'idle' || stage === 'interacting') && (
          <motion.div 
            className="wax-seal-container"
            onClick={handleSealClick}
            style={{ x: "-50%", y: "-50%", transformOrigin: "center center" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={
              stage === 'interacting' ? {
                scale: [1, 0.85, 0.9],
                rotate: [0, -2, 2, -2, 0],
                filter: "brightness(1.5) drop-shadow(0 0 20px rgba(197, 160, 89, 0.8))",
                opacity: 1
              } : {
                scale: 1,
                rotate: 0,
                filter: "brightness(1) drop-shadow(0 0 0px rgba(197, 160, 89, 0))",
                opacity: 1
              }
            }
            exit={{ scale: 1.5, opacity: 0, y: "100%" }}
            transition={{ duration: stage === 'interacting' ? 0.6 : 0.4 }}
          >
            <motion.div 
              className="floating-open-text"
              animate={{ x: "-50%", y: [0, -8, 0], opacity: [0.8, 1, 0.8] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            >
              OPEN
              <div className="glow-bloom"></div>
              <div className="particle particle-1"></div>
              <div className="particle particle-2"></div>
              <div className="particle particle-3"></div>
            </motion.div>
            
            <div className="energy-ring"></div>
            
            <div className="wax-seal-btn pulse-glow"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InvitationEnvelope;
