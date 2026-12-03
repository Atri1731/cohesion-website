
// import { motion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";
// import "./About.css";

// const aboutCards = [
//   {
//     id: 1,
//     text: "Greetings! I'm Larry, and I navigate the exciting world of web design, where every pixel serves a purpose. Combining a deep understanding of user experience with a knack for transforming ideas into visually stunning interfaces, I approach each project with a burning passion to craft something truly remarkable.",
//   },
//   {
//     id: 2,
//     text: "My web design journey began with a solid foundation in design principles, meticulously honed through years of formal education. I hold a degree in Graphic Design from XYZ University, where I not only acquired technical expertise but also developed a profound appreciation for the beautiful union of aesthetics and functionality.",
//   },
//   {
//     id: 3,
//     text: "My tech stack mirrors the vibrant diversity of the web itself. From HTML5, CSS3 and JavaScript to design tools like Adobe Creative Suite and Sketch, I stay well-equipped. But I keep pushing boundaries, exploring emerging technologies and design trends so my work stays both timeless and cutting-edge.",
//   },
// ];


// function AboutDecorations() {
//   return (
//     <div className="about-decorations" aria-hidden="true">

//       {/* Purple floating 3D shape */}
//       <motion.img
//         src="https://framerusercontent.com/images/53osOsH2OP7bAyFNQKbXOVwk.png?height=1024&width=1024"
//         className="about-purple-shape"
//         alt=""
//         animate={{
//           y: [0, -18, 0, 15, 0],
//           rotate: [0, 4, 0, -3, 0],
//           x: [0, 5, 0],
//         }}
//         transition={{
//           duration: 13,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />

//       {/* Blue floating 3D shape */}
//       <motion.img
//         src="https://framerusercontent.com/images/en9G6oaN8j6IT8H0gpgIS69gXg4.png?height=2048&width=2048"
//         className="about-blue-shape"
//         alt=""
//         animate={{
//           y: [0, 16, 0, -12, 0],
//           rotate: [0, -4, 0, 3, 0],
//           x: [0, -6, 0],
//         }}
//         transition={{
//           duration: 16,
//           repeat: Infinity,
//           ease: "easeInOut",
//         }}
//       />

//     </div>
//   );
// }


// const testimonials = [
//   {
//     id: 1,
//     name: "Sarah Jones",
//     role: "Marketing Manager, Green Earth Solar",
//     image:
//       "https://framerusercontent.com/images/21y9kg3DMhOUBxbQ3y9CwHNPQO8.png?height=192&width=192",
//     quote:
//       "Larry transformed our website with a beautiful, user-friendly design. The improved navigation helped increase leads, and customers love the experience.",
//   },
//   {
//     id: 2,
//     name: "David Lee",
//     role: "CEO, Technovation Inc.",
//     image:
//       "https://framerusercontent.com/images/2JNdM2O0RnZg1BcZHNgDWoMrhKA.png?height=192&width=192",
//     quote:
//       "Larry understood our business and audience perfectly. His design reflects our brand identity, and his continued support gives us peace of mind.",
//   },
//   {
//     id: 3,
//     name: "Emily Garcia",
//     role: "Founder, The Painted Palette",
//     image:
//       "https://framerusercontent.com/images/lQFJ89Y2vFBRt0WU8OFpJ3ZkPlA.png?height=192&width=192",
//     quote:
//       "Larry made getting a professional website affordable and stress-free. He guided us throughout and created a beautiful showcase for our artwork.",
//   },
// ];


// function About() {
//   return (
//     <section className="about-section" id="about">

//       <AboutDecorations />

//       {/* Heading */}
//       <div className="about-heading">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//         >
//           About Me
//         </motion.h2>
//       </div>

//       {/* Stacking cards */}
//       <div className="about-cards">

//         {aboutCards.map((card, index) => (
//           <div
//             key={card.id}
//             className={`about-card-stage stage-${index + 1}`}
//           >
//             <motion.div
//               className="about-card"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.15 }}
//               transition={{
//                 duration: 0.65,
//                 ease: "easeOut",
//               }}
//             >
//               <p>{card.text}</p>
//             </motion.div>


// {/* KIND WORDS FROM CLIENTS */}
// <section className="kind-words-section">

//   <motion.div
//     className="kind-words-heading"
//     initial={{ opacity: 0, y: 25 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     viewport={{ once: true }}
//     transition={{ duration: 0.7 }}
//   >
//     <p>TESTIMONIALS</p>
//     <h2>Kind words from Clients</h2>
//   </motion.div>

//   <div className="testimonial-grid">
//     {testimonials.map((client, index) => (
//       <motion.article
//         className="testimonial-card"
//         key={client.id}
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.2 }}
//         transition={{
//           duration: 0.6,
//           delay: index * 0.15,
//         }}
//       >
//         <div className="testimonial-top">
//           <span className="quote-symbol">“</span>
//           <span className="testimonial-stars">★★★★★</span>
//         </div>

//         <p className="testimonial-quote">
//           {client.quote}
//         </p>

//         <div className="testimonial-client">
//           <img src={client.image} alt={client.name} />

//           <div>
//             <h3>{client.name}</h3>
//             <p>{client.role}</p>
//           </div>
//         </div>
//       </motion.article>
//     ))}
//   </div>

// </section>

//           </div>
//         ))}

//       </div>

//       {/* CV button */}
//       <motion.div
//         className="about-cv-wrapper"
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.7 }}
//       >
//         <a href="/cv.pdf" className="about-cv-button">
//           Read My CV
//           <ArrowUpRight size={20} />
//         </a>
//       </motion.div>

//     </section>
//   );
// }

// export default About;




import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./About.css";

const aboutCards = [
  {
    id: 1,
    text: "Greetings! I'm Larry, and I navigate the exciting world of web design, where every pixel serves a purpose. Combining a deep understanding of user experience with a knack for transforming ideas into visually stunning interfaces, I approach each project with a burning passion to craft something truly remarkable.",
  },
  {
    id: 2,
    text: "My web design journey began with a solid foundation in design principles, meticulously honed through years of formal education. I hold a degree in Graphic Design from XYZ University, where I not only acquired technical expertise but also developed a profound appreciation for the beautiful union of aesthetics and functionality.",
  },
  {
    id: 3,
    text: "My tech stack mirrors the vibrant diversity of the web itself. From HTML5, CSS3 and JavaScript to design tools like Adobe Creative Suite and Sketch, I stay well-equipped. But I keep pushing boundaries, exploring emerging technologies and design trends so my work stays both timeless and cutting-edge.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Jones",
    role: "Marketing Manager, Green Earth Solar",
    image: "https://framerusercontent.com/images/21y9kg3DMhOUBxbQ3y9CwHNPQO8.png?height=192&width=192",
    quote: "Larry transformed our website with a beautiful, user-friendly design. The improved navigation helped increase leads, and customers love the experience.",
  },
  {
    id: 2,
    name: "David Lee",
    role: "CEO, Technovation Inc.",
    image: "https://framerusercontent.com/images/2JNdM2O0RnZg1BcZHNgDWoMrhKA.png?height=192&width=192",
    quote: "Larry understood our business and audience perfectly. His design reflects our brand identity, and his continued support gives us peace of mind.",
  },
  {
    id: 3,
    name: "Emily Garcia",
    role: "Founder, The Painted Palette",
    image: "https://framerusercontent.com/images/lQFJ89Y2vFBRt0WU8OFpJ3ZkPlA.png?height=192&width=192",
    quote: "Larry made getting a professional website affordable and stress-free. He guided us throughout and created a beautiful showcase for our artwork.",
  },
];

function AboutDecorations() {
  return (
    <div className="about-decorations" aria-hidden="true">
      <motion.img
        src="https://framerusercontent.com/images/53osOsH2OP7bAyFNQKbXOVwk.png?height=1024&width=1024"
        className="about-purple-shape"
        alt=""
        animate={{
          y: [0, -18, 0, 15, 0],
          rotate: [0, 4, 0, -3, 0],
          x: [0, 5, 0],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src="https://framerusercontent.com/images/en9G6oaN8j6IT8H0gpgIS69gXg4.png?height=2048&width=2048"
        className="about-blue-shape"
        alt=""
        animate={{
          y: [0, 16, 0, -12, 0],
          rotate: [0, -4, 0, 3, 0],
          x: [0, -6, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

function About() {
  return (
    <section className="about-section" id="about">

      <AboutDecorations />

      {/* ABOUT HEADING */}
      <div className="about-heading">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          About Me
        </motion.h2>
      </div>

      {/* ABOUT CARDS */}
      <div className="about-cards">
        {aboutCards.map((card, index) => (
          <div
            key={card.id}
            className={`about-card-stage stage-${index + 1}`}
          >
            <motion.div
              className="about-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                ease: "easeOut",
              }}
            >
              <p>{card.text}</p>
            </motion.div>
          </div>
        ))}
      </div>

      {/* CV BUTTON */}
      <motion.div
        className="about-cv-wrapper"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <a href="/cv.pdf" className="about-cv-button">
          Read My CV
          <ArrowUpRight size={20} />
        </a>
      </motion.div>

      {/* TESTIMONIALS - OUTSIDE ABOUT CARDS */}
      <section className="kind-words-section">

        <motion.div
          className="kind-words-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p>TESTIMONIALS</p>
          <h2>Kind words from Clients</h2>
        </motion.div>

        <div className="testimonial-grid">
          {testimonials.map((client, index) => (
            <motion.article
              className="testimonial-card"
              key={client.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              <div className="testimonial-top">
                <span className="quote-symbol">“</span>
                <span className="testimonial-stars">★★★★★</span>
              </div>

              <p className="testimonial-quote">
                {client.quote}
              </p>

              <div className="testimonial-client">
                <img src={client.image} alt={client.name} />
                <div>
                  <h3>{client.name}</h3>
                  <p>{client.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

    </section>
  );
}

export default About;
