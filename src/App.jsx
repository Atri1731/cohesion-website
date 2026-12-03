


// import Navbar from "./components/Navbar";
// import Hero from "./sections/Hero";
// import About from "./sections/About";
// import MyStack from "./sections/MyStack";
// import Services from "./sections/Services";
// import Projects from "./sections/Projects";

// import "./App.css";

// function App() {
//   return (
//     <div className="website">
//       <Navbar />
//       <Hero />
// <About />
//       <MyStack />
//       <Services />
//       <Projects />
   
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import ProjectDetails from "./sections/ProjectDetails";
import MyStack from "./sections/MyStack";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import "./App.css";
import Signup from "./sections/Signup";

function Home() {
  return (
    <div className="website">
      <Navbar />
      <Hero />
      <About />
      <MyStack />
      <Services />
      <Projects />
      <Contact />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/projects/:slug"
          element={
            <>
              <Navbar />
              <ProjectDetails />

            </>
          }
        />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;