// import { motion } from "framer-motion";
// import { ArrowUpRight, ArrowRight } from "lucide-react";
// import heroImg from "../assets/hero.png";
// import "./Hero.css";

// function FloatingShapes() {
//   const shapes = [
//     { className: "shape-orange", duration: 5 },
//     { className: "shape-purple", duration: 6 },
//     { className: "shape-blue", duration: 7 },
//     { className: "shape-green", duration: 5.5 },
//     { className: "shape-yellow", duration: 6.5 },
//     { className: "shape-pink", duration: 5 },
//   ];

//   return (
//     <div className="floating-shapes">
//       {shapes.map((shape, index) => (
//         <motion.div
//           key={shape.className}
//           className={`shape ${shape.className}`}
//           animate={{
//             y: [0, -18, 0, 15, 0],
//             rotate: [0, 15, 0, -15, 0],
//           }}
//           transition={{
//             duration: shape.duration,
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: index * 0.3,
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// function Hero() {
//   return (
//     <section className="hero-section" id="home">
//       <FloatingShapes />
//       <div className="hero-background-title" aria-hidden="true">
//   LARRY BRONX
// </div>

//       <div className="hero-top">

//         <motion.div
//           className="client-info"
//           initial={{ opacity: 0, x: 30 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.5 }}
//         >
//           <div className="avatar-group">
//             <img src="https://i.pravatar.cc/100?img=47" alt="Client" />
//             <img src="https://i.pravatar.cc/100?img=12" alt="Client" />
//             <img src="https://i.pravatar.cc/100?img=32" alt="Client" />
//           </div>
//           <p><strong>80+</strong> Happy Clients</p>
//         </motion.div>
//       </div>

//       <div className="hero-main">
//         <motion.div
//           className="hero-copy"
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.9, delay: 0.3 }}
//         >
//           <p className="hello-label">HELLO THERE! 👋</p>

//           <h2>
//             Hi, I'm
//             <br />
//             <span>Larry!</span>
//           </h2>

//           <div className="hero-tags">
//             <span>Collaborative Team Player</span>
//             <span>UX/UI Expertise</span>
//           </div>

//           <div className="hero-buttons">
//             <a href="#contact" className="primary-button">
//               Let's Work Together! <ArrowUpRight size={18} />
//             </a>

//             <a href="#contact" className="secondary-button">
//               Contact Me
//             </a>
//           </div>
//         </motion.div>
// {/*
//         <motion.div
//           className="profile-area"
//           initial={{ opacity: 0, scale: 0.85 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, delay: 0.4 }}
//         >
//           <div className="profile-circle" />

//           <img
//             src={heroImg}
//             alt="Larry Bronx"
//             className="profile-image"
//           />

//           <motion.div
//             className="profile-note note-one"
//             animate={{ y: [0, -12, 0] }}
//             transition={{ duration: 4, repeat: Infinity }}
//           >
//             ✦ Creative Mind
//           </motion.div>

//           <motion.div
//             className="profile-note note-two"
//             animate={{ y: [0, 12, 0] }}
//             transition={{ duration: 5, repeat: Infinity }}
//           >
//             ✳ Let's create!
//           </motion.div>
//         </motion.div> */}

// <div className="profile-area">
//   <div className="portrait-marquee">
//     <div className="marquee-track">
//       <span>CREATIVE DESIGNER ✳ UI/UX DESIGNER ✳ </span>
//       <span>CREATIVE DESIGNER ✳ UI/UX DESIGNER ✳ </span>
//     </div>
//   </div>

//   <div className="profile-circle" />

//   <img
//     src={heroImg}
//     alt="Larry Bronx"
//     className="profile-image"
//   />

//   <motion.div
//     className="profile-note note-one"
//     animate={{ y: [0, -12, 0] }}
//     transition={{ duration: 4, repeat: Infinity }}
//   >
//     ✦ Creative Mind
//   </motion.div>

//   <motion.div
//     className="profile-note note-two"
//     animate={{ y: [0, 12, 0] }}
//     transition={{ duration: 5, repeat: Infinity }}
//   >
//     ✳ Let's create!
//   </motion.div>
// </div>

//       </div>

//       <div className="hero-bottom">
//         <p>DESIGNING DIGITAL EXPERIENCES</p>

//         <a href="#about" className="hero-scroll">
//           SCROLL TO EXPLORE <ArrowRight size={17} />
//         </a>

//         <span className="hero-indicator">01 / 07</span>
//       </div>
//     </section>
//   );
// }

// export default Hero;

// import { motion } from "framer-motion";
// import { ArrowUpRight, ArrowDown } from "lucide-react";
// import heroImg from "../assets/hero.png";
// import "./Hero.css";

// function FloatingShapes() {
//   const shapes = [
//     { className: "shape-orange", duration: 5 },
//     { className: "shape-purple", duration: 6 },
//     { className: "shape-blue", duration: 7 },
//     { className: "shape-green", duration: 5.5 },
//     { className: "shape-yellow", duration: 6.5 },
//     { className: "shape-pink", duration: 5 },
//   ];

//   return (
//     <div className="floating-shapes">
//       {shapes.map((shape, index) => (
//         <motion.div
//           key={shape.className}
//           className={`shape ${shape.className}`}
//           animate={{
//             y: [0, -18, 0, 15, 0],
//             rotate: [0, 15, 0, -15, 0],
//           }}
//           transition={{
//             duration: shape.duration,
//             repeat: Infinity,
//             ease: "easeInOut",
//             delay: index * 0.3,
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// function Hero() {
//   return (
//     <section className="hero-section" id="home">

//       {/* Floating 3D Shapes */}
//       <FloatingShapes />

//       {/* Top Introduction */}
//       <motion.div
//         className="hero-intro"
//         initial={{ opacity: 0, y: -25 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         <h2>
//           Hi, I'm <span>Larry!</span>
//         </h2>
//         <p>Branding</p>
//       </motion.div>

//       {/* Infinite Sliding Background Text */}
//       <div className="hero-marquee" aria-hidden="true">
//         <div className="marquee-track">
//           <span>LARRY BRONX  </span>
//           <span>LARRY BRONX  </span>
//           <span>LARRY BRONX  </span>
//           <span>LARRY BRONX  </span>
//         </div>
//       </div>

//       {/* Center Profile */}
//       <motion.div
//         className="profile-area"
//         initial={{ opacity: 0, scale: 0.8, y: 40 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.3 }}
//       >
//         <div className="profile-circle"></div>

//         <img
//           src={heroImg}
//           alt="Larry Bronx"
//           className="profile-image"
//         />

//         <motion.div
//           className="profile-note note-one"
//           animate={{ y: [0, -12, 0] }}
//           transition={{ duration: 4, repeat: Infinity }}
//         >
//           ✦ Creative Mind
//         </motion.div>

//         <motion.div
//           className="profile-note note-two"
//           animate={{ y: [0, 12, 0] }}
//           transition={{ duration: 5, repeat: Infinity }}
//         >
//           ✳ Let's create!
//         </motion.div>
//       </motion.div>

//       {/* Happy Clients */}
//       <motion.div
//         className="hero-clients"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.8 }}
//       >
//         <div className="avatar-group">
//           <img src="https://i.pravatar.cc/100?img=47" alt="Client" />
//           <img src="https://i.pravatar.cc/100?img=12" alt="Client" />
//           <img src="https://i.pravatar.cc/100?img=32" alt="Client" />
//         </div>

//         <p>
//           <strong>80+</strong> Happy Clients
//         </p>
//       </motion.div>

//       {/* CTA */}
//       <motion.div
//         className="hero-cta"
//         initial={{ opacity: 0, y: 25 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 1 }}
//       >
//         <a href="#contact" className="hero-primary-button">
//           Let's Work Together! <ArrowUpRight size={19} />
//         </a>

//         <a href="#contact" className="hero-secondary-button">
//           Contact Me
//         </a>
//       </motion.div>

//       {/* Bottom */}
//       <div className="hero-bottom">
//         <span>DESIGNING DIGITAL EXPERIENCES</span>

//         <a href="#about">
//           SCROLL TO EXPLORE <ArrowDown size={16} />
//         </a>

//         <span>01 / 07</span>
//       </div>

//     </section>
//   );
// }

// export default Hero;

// import { motion, AnimatePresence } from "framer-motion";
// import { useEffect, useState } from "react";
// import { ArrowUpRight, ArrowDown } from "lucide-react";
// import "./Hero.css";

// function FloatingShapes() {
//   const shapes = [
//     {
//       className: "shape-orange",
//       src: "https://framerusercontent.com/images/0f09LEy6qZK1Y9gL9T6AG622ZZ8.png",
//     },
//     {
//       className: "shape-purple",
//       src: "https://framerusercontent.com/images/m3YA9HpmQG8c9ThSe5XusCzYw.png",
//     },
//     {
//       className: "shape-blue",
//       src: "https://framerusercontent.com/images/lZLqIoLGAjMHHOlhOwugYSASrjc.png",
//     },
//     {
//       className: "shape-turquoise",
//       src: "https://framerusercontent.com/images/l1KkpEI9tJzqQPgJDNKytRuxgeI.png",
//     },
//     {
//       className: "shape-green",
//       src: "https://framerusercontent.com/images/LUkmo3gFVQOfp5kvltA05Mc6K4.png",
//     },
//     {
//       className: "shape-yellow",
//       src: "https://framerusercontent.com/images/jaVohrUAKzleX6rjxEEOPrqeysw.png",
//     },
//   ];

//   return (
//     <div className="floating-shapes" aria-hidden="true">
//       {shapes.map((shape, index) => (
//         <motion.img
//           key={shape.className}
//           src={shape.src}
//           alt=""
//           className={`shape ${shape.className}`}
//           animate={{
//             y: [0, -12, 0, 12, 0],
//             rotate: [0, 5, 0, -5, 0],
//           }}
//           transition={{
//             duration: 5 + index * 0.5,
//             repeat: Infinity,
//             ease: "easeInOut",
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// function Hero() {
//   const roles = [
//     "Branding",
//     "Web Design",
//     "UI/UX Design",
//     "Creative Direction",
//     "Digital Experiences",
//   ];

//   const [roleIndex, setRoleIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setRoleIndex((prev) => (prev + 1) % roles.length);
//     }, 2200);

//     return () => clearInterval(interval);
//   }, [roles.length]);

//   return (
//     <section className="hero-section" id="home">
//       <FloatingShapes />

//       {/* Centered introduction */}
//       <motion.div
//         className="hero-intro"
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         <h2>
//           Hi, I'm <span>Larry!</span>
//         </h2>
//         <div className="hero-role">
//           <AnimatePresence mode="wait">
//             <motion.p
//               key={roles[roleIndex]}
//               initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
//               animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//               exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
//               transition={{ duration: 0.4 }}
//             >
//               {roles[roleIndex]}
//             </motion.p>
//           </AnimatePresence>
//         </div>
//       </motion.div>

//       {/* Sliding background typography */}
//       <div className="hero-marquee" aria-hidden="true">
//         <div className="marquee-track">
//           <span>LARRY BRONX</span>
//           <span>LARRY BRONX</span>
//           <span>LARRY BRONX</span>
//           <span>LARRY BRONX</span>
//         </div>
//       </div>

//       {/* Centered portrait */}
//       <motion.div
//         className="profile-area"
//         initial={{ opacity: 0, scale: 0.9, y: 25 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.2 }}
//       >
//         <div className="profile-circle" />

//         <img
//           src="https://framerusercontent.com/images/CVICQI4s8tTiJBrNEN8nOXCzdK0.png?height=1344&width=896"
//           alt="Larry Bronx"
//           className="profile-image"
//         />
//       </motion.div>

//       {/* Happy clients */}
//       <motion.div
//         className="hero-clients"
//         initial={{ opacity: 0, y: 15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.7 }}
//       >
//         <div className="avatar-group">
//           <img src="https://i.pravatar.cc/100?img=47" alt="Client" />
//           <img src="https://i.pravatar.cc/100?img=12" alt="Client" />
//           <img src="https://i.pravatar.cc/100?img=32" alt="Client" />
//         </div>

//         <p>
//           <strong>80+</strong> Happy Clients
//         </p>
//       </motion.div>

//       {/* Action buttons */}
//       <motion.div
//         className="hero-cta"
//         initial={{ opacity: 0, y: 15 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.9 }}
//       >
//         <a href="#contact" className="hero-primary-button">
//           Let's Work Together! <ArrowUpRight size={18} />
//         </a>

//         <a href="#contact" className="hero-secondary-button">
//           Contact Me
//         </a>
//       </motion.div>

//       {/* Bottom information */}
//       <div className="hero-bottom">
//         <span>DESIGNING DIGITAL EXPERIENCES</span>

//         <a href="#about">
//           SCROLL TO EXPLORE <ArrowDown size={16} />
//         </a>

//         <span>01 / 07</span>
//       </div>
//     </section>
//   );
// }

// export default Hero;

import {motion, AnimatePresence} from "framer-motion";
import {useEffect, useState} from "react";
import {ArrowUpRight, ArrowDown} from "lucide-react";
import "./Hero.css";

function FloatingShapes() {
  const shapes = [
    {
      className: "shape-orange",
      src: "https://framerusercontent.com/images/0f09LEy6qZK1Y9gL9T6AG622ZZ8.png",
    },
    {
      className: "shape-purple",
      src: "https://framerusercontent.com/images/m3YA9HpmQG8c9ThSe5XusCzYw.png",
    },
    {
      className: "shape-blue",
      src: "https://framerusercontent.com/images/lZLqIoLGAjMHHOlhOwugYSASrjc.png",
    },
    {
      className: "shape-turquoise",
      src: "https://framerusercontent.com/images/l1KkpEI9tJzqQPgJDNKytRuxgeI.png",
    },
    {
      className: "shape-green",
      src: "https://framerusercontent.com/images/LUkmo3gFVQOfp5kvltA05Mc6K4.png",
    },
    {
      className: "shape-yellow",
      src: "https://framerusercontent.com/images/jaVohrUAKzleX6rjxEEOPrqeysw.png",
    },
  ];

  return (
    <div className="floating-shapes" aria-hidden="true">
      {shapes.map((shape, index) => (
        <motion.img
          key={shape.className}
          src={shape.src}
          alt=""
          className={`shape ${shape.className}`}
          animate={{
            y: [0, -12, 0, 12, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration: 5 + index * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  const roles = [
    "Branding",
    "Collaborative Team Player",
    "UI/UX Expertise",
    "HTML5/CSS3 Mastery",
    "Product Design",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" id="home">
      <FloatingShapes />

      {/* CENTER INTRODUCTION */}
      <motion.div
        className="hero-intro"
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8}}
      >
        <h2>
          Hi, I'm <span>Larry!</span>
        </h2>

        <div className="hero-role">
          <AnimatePresence mode="wait">
            <motion.p
              key={roles[roleIndex]}
              initial={{opacity: 0, y: 15, filter: "blur(5px)"}}
              animate={{opacity: 1, y: 0, filter: "blur(0px)"}}
              exit={{opacity: 0, y: -15, filter: "blur(5px)"}}
              transition={{duration: 0.4}}
            >
              {roles[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* SLIDING BACKGROUND TEXT */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>LARRY BRONX  </span>
          <span>LARRY BRONX  </span>
          <span>LARRY BRONX  </span>
          <span>LARRY BRONX  </span>
        </div>
      </div>

      {/* 3D FLIPPING PROFILE CARD */}
      <motion.div
        className="profile-area"
        initial={{opacity: 0, scale: 0.9, y: 25}}
        animate={{opacity: 1, scale: 1, y: 0}}
        transition={{duration: 1, delay: 0.2}}
      >
        <div className="profile-card-inner">
          {/* FRONT SIDE */}
          <div className="profile-card-front">
            <div className="profile-circle" />

            <img
              src="https://framerusercontent.com/images/CVICQI4s8tTiJBrNEN8nOXCzdK0.png?height=1344&width=896"
              alt="Larry Bronx"
              className="profile-image"
            />

            <span className="profile-hover-hint">HOVER TO EXPLORE ✳</span>
          </div>

          {/* BACK SIDE */}

          <div className="profile-card-back scroll-card">
            <div className="scroll-circle">
              <svg viewBox="0 0 220 220" className="scroll-text-svg">
                <defs>
                  <path
                    id="scrollTextPath"
                    d="M110 110 m-82 0 a82 82 0 1 1 164 0 a82 82 0 1 1 -164 0"
                  />
                </defs>

                <circle cx="110" cy="110" r="83" fill="none" stroke="#222" />
                <circle cx="110" cy="110" r="57" fill="none" stroke="#222" />

                <text className="scroll-circle-text">
                  <textPath href="#scrollTextPath">
                    SCROLL DOWN ✦ AND KNOW ME BETTER ✦
                  </textPath>
                </text>
              </svg>

              <div className="scroll-arrow">
                <ArrowDown size={43} strokeWidth={1.1} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* HAPPY CLIENTS */}
      <motion.div
        className="hero-clients"
        initial={{opacity: 0, y: 15}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.7}}
      >
        <div className="avatar-group">
          <img src="https://i.pravatar.cc/100?img=47" alt="Client" />
          <img src="https://i.pravatar.cc/100?img=12" alt="Client" />
          <img src="https://i.pravatar.cc/100?img=32" alt="Client" />
        </div>

        <p>
          <strong>80+</strong> Happy Clients
        </p>
      </motion.div>

      {/* ACTION BUTTONS */}
      <motion.div
        className="hero-cta"
        initial={{opacity: 0, y: 15}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.9}}
      >
        <a href="#contact" className="hero-primary-button">
          Let's Work Together!
          <ArrowUpRight size={18} />
        </a>

        <a href="#contact" className="hero-secondary-button">
          Contact Me
        </a>
      </motion.div>

      {/* BOTTOM INFORMATION */}
      <div className="hero-bottom">
        <span>DESIGNING DIGITAL EXPERIENCES</span>

        <a href="#about">
          SCROLL TO EXPLORE <ArrowDown size={16} />
        </a>

        <span>01 / 07</span>
      </div>
    </section>
  );
}

export default Hero;
