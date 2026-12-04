import {motion} from "framer-motion";
import "./Services.css";

const services = [
  {
    number: "01",
    title: "Website Design & Development",
    description:
      "Transform your vision into a reality. This service encompasses crafting beautiful and user-friendly websites that not only captivate visitors but also guide them towards specific actions, whether it's making a purchase, signing up for a newsletter, or contacting you. Our process involves understanding your target audience, designing intuitive user experiences, and developing visually stunning and functional websites.",
    image:
      "https://framerusercontent.com/images/nSf6ya4FcQ5iCpFIBAboozmlgzA.png?height=1024&width=1024",
  },
  {
    number: "02",
    title: "Landing Page Design",
    description:
      "Landing pages are laser-focused on specific marketing goals. I design high-impact landing pages that grab attention, communicate your value proposition clearly, and seamlessly convert visitors into leads or paying customers. From compelling headlines to captivating visuals and clear calls to action, every element has a purpose.",
    image:
      "https://framerusercontent.com/images/3YQ5k1hZdNkPRgquxbSfEunCE.png?height=1024&width=1024",
  },
  {
    number: "03",
    title: "E-commerce Design",
    description:
      "Your online store should be a seamless shopping experience. I create user-friendly and visually appealing e-commerce websites that showcase your products beautifully and make it easy for customers to browse, discover products, and complete purchases. The focus is on intuitive navigation, clear product information, and a smooth checkout experience.",
    image:
      "https://framerusercontent.com/images/fbDdTEyddMlUKyioryX3T3M3I.png?height=1024&width=1024",
  },
  {
    number: "04",
    title: "Website Prototyping",
    description:
      "Don't wait until development begins to see your website come to life. I create interactive prototypes that simulate the final user experience. These prototypes help visualize interactions, test user flows, and gather valuable feedback before development begins.",
    image:
      "https://framerusercontent.com/images/un1NlasO4xdJ3ogUjNzC5U3NsU.png?height=1024&width=1024",
  },
  {
    number: "05",
    title: "Responsive Design",
    description:
      "Your website needs to look great and function flawlessly across all devices. I build responsive experiences that adapt to desktops, tablets, and smartphones, delivering a consistent and enjoyable experience for every visitor.",
    image:
      "https://framerusercontent.com/images/gshDWTLuPfNPn8ZUFpq49jhvIPk.png?height=1024&width=1024",
  },
  {
    number: "06",
    title: "Content Management System Integration",
    description:
      "Take control of your website content. I integrate content management systems that make it easy to update text, add pages, and manage images without needing to touch code. This keeps your website flexible and easy to maintain.",
    image:
      "https://framerusercontent.com/images/2YMs3TUoFSk6OAJu3tquJSjY.png?height=1024&width=1024",
  },
  {
    number: "07",
    title: "Website Maintenance & Support",
    description:
      "Your website is an ongoing investment. I provide ongoing maintenance and support to help keep your website secure, up to date, and running smoothly. This includes updates, performance checks, bug fixes, and troubleshooting.",
    image:
      "https://framerusercontent.com/images/eiTxkfpr6msnt5xKhves6aFLlTw.png?height=1024&width=1024",
  },
  {
    number: "08",
    title: "Brand Identity Design",
    description:
      "Your website should feel like a natural extension of your brand. I help create a cohesive visual identity through thoughtful color palettes, typography, logos, and design elements that make your brand recognizable and memorable.",
    image:
      "https://framerusercontent.com/images/YnQwe4Efg37DiOr8IRYEfPzKE.png?height=1024&width=1024",
  },
  {
    number: "09",
    title: "SEO Optimization",
    description:
      "Get discovered by the right audience. I apply essential search engine optimization practices, including clean page structure, relevant metadata, and performance improvements, to help your website become easier to find.",
    image:
      "https://framerusercontent.com/images/snuvetWlg8kNNuH4rBY2aSQch5c.png?height=1024&width=1024",
  },
  {
    number: "10",
    title: "Website Accessibility Audit",
    description:
      "Websites should be accessible to everyone. I review website usability, contrast, navigation, and accessibility considerations to help create more inclusive digital experiences.",
    image:
      "https://framerusercontent.com/images/3YQ5k1hZdNkPRgquxbSfEunCE.png?height=1024&width=1024",
  },
  {
    number: "11",
    title: "Design System Creation",
    description:
      "Build consistency into every part of your digital experience. I create reusable design components, typography rules, colors, and interface patterns that make future design and development work easier.",
    image:
      "https://framerusercontent.com/images/5PoEhJTKleU3AaFM5T9aYtiqo.png?height=1024&width=1024",
  },
  {
    number: "12",
    title: "User Experience Research & Testing",
    description:
      "Put your users at the center of the design process. I focus on understanding user needs, identifying usability issues, and improving navigation and interactions to make websites more intuitive and effective.",
    image:
      "https://framerusercontent.com/images/7Xrs4S6qdC6EyvyrM1EGw533im4.png?height=1024&width=1024",
  },
];

// function ServiceItem({service, index}) {
//   return (
//     <motion.article
//       className="service-item"
//       initial={{opacity: 0, y: 35}}
//       whileInView={{opacity: 1, y: 0}}
//       viewport={{once: true, amount: 0.15}}
//       transition={{duration: 0.7}}
//     >
//       {/* LEFT: Number and title */}
//       <div className="service-left">
//         <span className="service-number">{service.number}</span>

//         <h3>{service.title}</h3>
//       </div>

//       {/* RIGHT: Description and image */}
//       <div className="service-right">
//         <p>{service.description}</p>

//         {service.image && (
//           <motion.div
//             className="service-art"
//             initial={{opacity: 0, scale: 0.8, rotate: -8}}
//             whileInView={{opacity: 1, scale: 1, rotate: 0}}
//             viewport={{once: true, amount: 0.2}}
//             transition={{
//               duration: 0.8,
//               delay: 0.15,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//           >
//             <motion.img
//               src={service.image}
//               alt=""
//               loading="lazy"
//               animate={{
//                 y: [0, -12, 0],
//                 rotate: [0, 3, 0],
//               }}
//               transition={{
//                 duration: 5 + (index % 3),
//                 repeat: Infinity,
//                 ease: "easeInOut",
//               }}
//             />
//           </motion.div>
//         )}
//       </div>
//     </motion.article>
//   );
// }

// export default function Services() {
//   return (
//     <section className="services-section" id="services">
//       <div className="services-container">
//         <motion.div
//           className="services-heading"
//           initial={{opacity: 0, y: 25}}
//           whileInView={{opacity: 1, y: 0}}
//           viewport={{once: true}}
//           transition={{duration: 0.6}}
//         >
//           <span className="services-eyebrow">WHAT I CAN DO</span>
//           <h2>Services</h2>
//           <p>
//             Thoughtful design and development solutions to bring your digital
//             ideas to life.
//           </p>
//         </motion.div>

//         <div className="services-list">
//           {services.map((service, index) => (
//             <ServiceItem key={service.number} service={service} index={index} />
//           ))}
//         </div>

//         <div className="services-bottom">
//           <span>Have a project in mind?</span>
//           <a href="#contact">
//             Let's work together <span>↗</span>
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }



function ServiceItem({ service, index }) {
  return (
    <motion.article
      className="service-item"
      initial={{ opacity: 0, y: 55 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.8,
        delay: 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="service-left">
        <div className="service-number-mask">
          <span className="service-number">{service.number}</span>
        </div>

        <div className="service-title-wrap">
          <span className="service-label">
            SERVICE — {String(index + 1).padStart(2, "0")}
          </span>

          <h3>{service.title}</h3>
        </div>
      </div>

      <div className="service-right">
        <p>{service.description}</p>

        <div className="service-art">
          <motion.div
            className="service-art-glow"
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.45, 0.75, 0.45],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.img
            src={service.image}
            alt={service.title}
            loading="lazy"
            initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            animate={{
              y: [0, -13, 0],
              rotate: [0, 4, 0],
            }}
            transition={{
              opacity: { duration: 0.7, delay: 0.2 },
              scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 6 + (index % 3), repeat: Infinity, ease: "easeInOut" },
              y: { duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut" },
            }}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-bg-shape services-bg-one" />
      <div className="services-bg-shape services-bg-two" />

      <div className="services-container">
        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="services-eyebrow">
            <span className="eyebrow-dot" />
            WHAT I BRING TO THE TABLE
          </span>

          <h2>
            Turning ideas into
            <span> digital experiences.</span>
          </h2>

          <p>
            From the first spark of an idea to the final pixel,
            I create meaningful digital experiences that look
            beautiful, work seamlessly, and make an impact.
          </p>
        </motion.div>

        <div className="services-list">
          {services.map((service, index) => (
            <ServiceItem
              key={service.number}
              service={service}
              index={index}
            />
          ))}
        </div>

        <motion.div
          className="services-bottom"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <span className="services-bottom-label">HAVE SOMETHING IN MIND?</span>
            <h3>Let's make it happen.</h3>
          </div>

          <a href="#contact" className="services-cta">
            Let's work together
            <span>↗</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
