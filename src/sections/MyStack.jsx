
import { useState } from "react";
import { motion } from "framer-motion";
import "./MyStack.css";
import ScrollReveal from "../components/ScrollReveal";



const tools = [
  {
    name: "Framer",
    logo: "https://cdn.simpleicons.org/framer/0055FF",
    description:
      "Framer revolutionizes my web design workflow. It goes beyond a simple website builder, offering a visual playground where I can craft stunning and interactive websites without getting bogged down in complex code.",
  },
//  {
//   name: "FramerAuth",
//   logo: "https://cdn.simpleicons.org/framer/0055FF",
//   description: "FramerAuth adds real authentication to Framer sites. I use it to gate pages, manage member accounts, and personalise content per user.",
// },
  // {
  //   name: "Polar",
  //   logo: "https://cdn.simpleicons.org/polar/6366F1",
  //   description:
  //     "Polar handles the money side of my products. I use it to sell digital goods, run subscriptions, and manage licences without building billing from scratch.",
  // },
{
  name: "Claude",
  logo: "https://cdn.simpleicons.org/claude/D97757",
  description: "Claude is my thinking partner throughout a project. I lean on it for structuring content, refining copy, and untangling tricky logic.",
},
  // {
  //   name: "ChatGPT",
  //   logo:  "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/chatgpt.svg",
  //   description:
  //     "ChatGPT is my content generation and assistance tool. I leverage it for content ideas, copywriting, and problem-solving.",
  // },
  {
    name: "Figma",
    logo: "https://cdn.simpleicons.org/figma/F24E1E",
    description:
      "Figma is my collaborative design platform of choice. I utilize it to work seamlessly with team members and clients, facilitating real-time feedback and design iterations.",
  },
  {
    name: "Notion",
    logo: "https://cdn.simpleicons.org/notion/000000",
    description:
      "Notion helps me keep my projects organized. I use it for project management, task tracking, and as a central hub for documentation.",
  },
  {
    name: "Zapier",
    logo: "https://cdn.simpleicons.org/zapier/FF4A00",
    description:
      "Zapier connects the tools I use. I automate repetitive tasks, connect apps, and build workflows that save time.",
  },
  {
    name: "Airtable",
    logo: "https://cdn.simpleicons.org/airtable/18BFFF",
    description:
      "Airtable is my go-to solution for robust data organization. I harness its power to create structured databases, making information easily accessible.",
  },
  {
    name: "Shopify",
    logo: "https://cdn.simpleicons.org/shopify/7AB55C",
    description:
      "Shopify powers the commerce projects I build. I use it to manage products, inventory, and checkout, giving clients a dependable storefront backend.",
  },
  // {
  //   name: "Slack",
  //   logo:  "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/slack.svg",
  //   description:
  //     "Slack is the cornerstone of my collaborative workflow. It fosters a dynamic environment where teams can seamlessly exchange ideas, share files, and provide real-time feedback.",
  // },
  // {
  //   name: "Creative Cloud",
  //   logo:  "https://cdn.jsdelivr.net/npm/simple-icons@v16/icons/adobecreativecloud.svg",
  //   description:
  //     "Adobe Creative Cloud is my comprehensive toolkit for unleashing creative potential. It offers applications like Photoshop, Illustrator, and After Effects.",
  // },
];

// function ToolLogo({ name, logo, small = false }) {
//   const [imageFailed, setImageFailed] = useState(false);

//   return (
//     <div className={`stack-logo-wrapper ${small ? "small" : ""}`}>
//       {!imageFailed ? (
//         <img
//           src={logo}
//           alt={`${name} logo`}
//           className="stack-logo"
//           loading="lazy"
//           onError={() => setImageFailed(true)}
//         />
//       ) : (
//         <span className="stack-logo-fallback">
//           {name}
//         </span>
//       )}
//     </div>
//   );
// }

// function StackCard({ tool, index }) {
//   const [flipped, setFlipped] = useState(false);

//   return (
//     <motion.div
//       className="stack-card"
//       initial={{ opacity: 0, y: 25 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.15 }}
//       transition={{
//         duration: 0.5,
//         delay: (index % 3) * 0.08,
//       }}
//       onClick={() => setFlipped((prev) => !prev)}
//     >
//       <motion.div
//         className="stack-card-inner"
//         animate={{ rotateY: flipped ? 180 : 0 }}
//         transition={{
//           duration: 0.65,
//           ease: [0.22, 1, 0.36, 1],
//         }}
//       >
//         <div className="stack-card-face stack-card-front">
//           <ToolLogo name={tool.name} logo={tool.logo} />

//           <h3>{tool.name}</h3>

//           <span className="stack-tap">Tap to flip</span>
//         </div>

//         <div className="stack-card-face stack-card-back">
//           <ToolLogo
//             name={tool.name}
//             logo={tool.logo}
//             small
//           />

//           <h3>{tool.name}</h3>

//           <p>{tool.description}</p>

//           <span className="stack-tap">Tap to flip</span>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }



function ToolLogo({ tool }) {
  const [imageError, setImageError] = useState(false);

  if (imageError || !tool.logo) {
    return <span className="logo-fallback">{tool.name}</span>;
  }

  return (
    <img
      className="tool-logo-img"
      src={tool.logo}
      alt={`${tool.name} logo`}
      loading="lazy"
      onError={() => setImageError(true)}
    />
  );
}



function StackCard({ tool, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="stack-card-wrapper"
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        rotateX: 3,
        rotateY: -3,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
      whileTap={{ scale: 0.97 }}
      onClick={() => setFlipped(!flipped)}
      style={{ perspective: 1200 }}
    >
      <motion.div
        className="stack-card-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{
          type: "spring",
          stiffness: 90,
          damping: 16,
          mass: 0.8,
        }}
      >
        <div className="stack-card-face stack-card-front">
          <motion.div
            className="stack-logo"
            animate={{
              scale: flipped ? 0.9 : 1,
            }}
            whileHover={{ scale: 1.08, rotate: -4 }}
            transition={{ duration: 0.3 }}
          >
            <ToolLogo tool={tool} />
          </motion.div>

          <h3>{tool.name}</h3>

          <motion.span
            className="flip-hint"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Tap to flip ↗
          </motion.span>
        </div>

        <div className="stack-card-face stack-card-back">
          <span className="back-label">ABOUT THE TOOL</span>
          <h3>{tool.name}</h3>
          <p>{tool.description}</p>
          <span className="back-hint">Tap to return ↗</span>
        </div>
      </motion.div>
    </motion.div>
  );
}



export default function MyStack() {
  return (
    <section className="my-stack-section" id="stack">
 
<div className="stack-background" aria-hidden="true">
  {/* Soft ambient lighting */}
  <motion.div
    className="stack-glow stack-glow-one"
    animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
  />

  <motion.div
    className="stack-glow stack-glow-two"
    animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
  />

  {/* Floating decorative shapes */}
  <motion.div
    className="stack-shape shape-sphere"
    animate={{ y: [0, -25, 0], rotate: [0, 12, 0] }}
    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
  />

  <motion.div
    className="stack-shape shape-ring"
    animate={{ y: [0, 30, 0], rotate: [0, 180, 360] }}
    transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
  />

  <motion.div
    className="stack-shape shape-cube"
    animate={{ y: [0, -22, 0], rotate: [35, 75, 35] }}
    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
  />

  <motion.div
    className="stack-shape shape-orb"
    animate={{ y: [0, 18, 0], scale: [1, 1.15, 1] }}
    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
  />
</div>

      <ScrollReveal>

      <div className="my-stack-container">

        <div className="my-stack-heading">
          <h2>My Stack</h2>

          <p>
            My tech stack mirrors the vibrant diversity of the web itself.
            From the tools I use to design to the platforms I use to build,
            I stay well-equipped to bring ideas to life.
          </p>
        </div>

        <div className="stack-grid">
          {tools.map((tool, index) => (
            <StackCard
              key={tool.name}
              tool={tool}
              index={index}
            />
          ))}
        </div>

        <p className="stack-footer-note">
          Always learning. Always building. <span>✳</span>
        </p>

      </div>
       </ScrollReveal>
    </section>
  );
}
