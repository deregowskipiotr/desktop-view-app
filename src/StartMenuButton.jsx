import { useState } from "react";

const windowsIconSVG = (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="16" height="7" fill="#00008B" />
    <rect y="9" width="16" height="7" fill="#0000FF" />
    <path d="M0 0L8 4V12L0 16V0Z" fill="#00BFFF" />
    <path d="M8 4L16 0V16L8 12V4Z" fill="#1E90FF" />
  </svg>
);

export default function StartMenuButton({ onStart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleStartClick = () => {
    if (onStart) onStart();
    setMenuOpen(false);
  };

  return (
    <div className="relative select-none">
      <button
        className="flex items-center px-1 py-0.5 bg-gray-200 border-2 border-gray-600 shadow-[3px_3px_0_0_rgb(255_255_255),-3px_-3px_0_0_rgb(128_128_128)] hover:bg-gray-100 active:shadow-inner focus:outline-none cursor-pointer"
        onClick={toggleMenu}
      >
        <div className="mr-1">{windowsIconSVG}</div>
        <span className="font-sans font-bold text-black">Start</span>
      </button>

      {menuOpen && (
        <div
          className="absolute bottom-full left-0 mb-1 bg-gray-200 border border-gray-600 shadow-lg rounded z-50 w-40 font-mono text-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="p-2 hover:bg-gray-300 cursor-pointer"
            onClick={handleStartClick}
          >
            Start Me
          </div>
          <hr className="border-gray-500" />
          <div className="p-2 hover:bg-gray-300 cursor-pointer">
            Programs &gt;
          </div>
          <div className="p-2 hover:bg-gray-300 cursor-pointer">Documents</div>
          <div className="p-2 hover:bg-gray-300 cursor-pointer">
            Settings &gt;
          </div>
          <div className="p-2 hover:bg-gray-300 cursor-pointer">Find</div>
          <div className="p-2 hover:bg-gray-300 cursor-pointer">Help</div>
          <div className="p-2 hover:bg-gray-300 cursor-pointer">Run...</div>
          <hr className="border-gray-500" />
          <div className="p-2 hover:bg-gray-300 cursor-pointer">
            Shut Down...
          </div>
        </div>
      )}
    </div>
  );
}
