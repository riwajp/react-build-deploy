import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import NotFound from "./components/NotFound";

const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));

function App() {
  const siteName = import.meta.env.VITE_SITE_NAME;

  useEffect(() => {
    document.title = siteName;
  }, [siteName]);

  return (
    <Router>
      <Navbar />
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
