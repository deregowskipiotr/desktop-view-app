import { useState, useEffect } from "react";
import Header from "./Header";
import Taskbar from "./Taskbar";

export default function App() {
  const [started, setStarted] = useState(false);
  const [iconsVisible, setIconsVisible] = useState(false);

  useEffect(() => {
    if (started) {
      const audio = new Audio("/startsound/Windows_95.mp3");
      audio.play().catch(() => {});
      const timer = setTimeout(() => setIconsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [started]);

  return (
    <>
      <Header visible={iconsVisible} />
      <Taskbar onStart={() => setStarted(true)} />
    </>
  );
}
