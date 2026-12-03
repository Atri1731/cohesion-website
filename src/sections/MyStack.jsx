
import { useState } from "react";
import { motion } from "framer-motion";
import "./MyStack.css";

const tools = [
  {
    name: "Framer",
    logo: "https://cdn.simpleicons.org/framer/0055FF",
    description:
      "Framer revolutionizes my web design workflow. It goes beyond a simple website builder, offering a visual playground where I can craft stunning and interactive websites without getting bogged down in complex code.",
  },
  {
    name: "FramerAuth",
    logo: "https://cdn.simpleicons.org/framer/0055FF",
    description:
      "FramerAuth adds real authentication to Framer sites. I use it to gate pages, manage member accounts, and personalise content per user.",
  },
  {
    name: "Polar",
    logo: "https://cdn.simpleicons.org/polar/6366F1",
    description:
      "Polar handles the money side of my products. I use it to sell digital goods, run subscriptions, and manage licences without building billing from scratch.",
  },
  {
    name: "Claude",
    logo: "https://cdn.simpleicons.org/anthropic/D97757",
    description:
      "Claude is my thinking partner throughout a project. I lean on it for structuring content, refining copy, and untangling tricky logic.",
  },
  {
    name: "ChatGPT",
    logo: "https://cdn.simpleicons.org/openai/10A37F",
    description:
      "ChatGPT is my content generation and assistance tool. I leverage it for content ideas, copywriting, and problem-solving.",
  },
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
  {
    name: "Slack",
    logo: "https://cdn.simpleicons.org/slack/611F69",
    description:
      "Slack is the cornerstone of my collaborative workflow. It fosters a dynamic environment where teams can seamlessly exchange ideas, share files, and provide real-time feedback.",
  },
  {
    name: "Creative Cloud",
    logo: "https://cdn.simpleicons.org/adobecreativecloud/DA1F26",
    description:
      "Adobe Creative Cloud is my comprehensive toolkit for unleashing creative potential. It offers applications like Photoshop, Illustrator, and After Effects.",
  },
];

function ToolLogo({ name, logo, small = false }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className={`stack-logo-wrapper ${small ? "small" : ""}`}>
      {!imageFailed ? (
        <img
          src={logo}
          alt={`${name} logo`}
          className="stack-logo"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="stack-logo-fallback">
          {name}
        </span>
      )}
    </div>
  );
}

function StackCard({ tool, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      className="stack-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
      }}
      onClick={() => setFlipped((prev) => !prev)}
    >
      <motion.div
        className="stack-card-inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="stack-card-face stack-card-front">
          <ToolLogo name={tool.name} logo={tool.logo} />

          <h3>{tool.name}</h3>

          <span className="stack-tap">Tap to flip</span>
        </div>

        <div className="stack-card-face stack-card-back">
          <ToolLogo
            name={tool.name}
            logo={tool.logo}
            small
          />

          <h3>{tool.name}</h3>

          <p>{tool.description}</p>

          <span className="stack-tap">Tap to flip</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MyStack() {
  return (
    <section className="my-stack-section" id="stack">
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
    </section>
  );
}
