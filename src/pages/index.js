import { useEffect, useState } from "react";
import Navbar from "./components/navbar";
import About from "./components/about";
import Publications from "./components/publications";
import Research from "./components/research";
import Contact from "./components/contact";

export default function Home() {
  const welcomeText = "Welcome to my personal site";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const intervalId = setInterval(() => {
      index += 1;
      setTypedText(welcomeText.slice(0, index));

      if (index >= welcomeText.length) {
        clearInterval(intervalId);
      }
    }, 80);

    return () => clearInterval(intervalId);
  }, [welcomeText]);

  return (
    <main className="min-h-screen px-5 pt-28 pb-16 md:px-20 md:pt-24">
      <Navbar />

      <section className="welcome-wrap" aria-label="Welcome message">
        <h1 className="welcome-typing">{typedText}</h1>
      </section>

      <About />
      <Publications />
      <Research />
      <Contact />
    </main>
  );
}
