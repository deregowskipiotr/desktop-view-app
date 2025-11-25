import { useEffect, useState } from "react";
import StartMenuButton from "./StartMenuButton";
import { systemTrayIcons } from "./constants";

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  const formattedDate = time.toLocaleDateString();

  return (
    <div className="flex flex-col items-center text-xs font-mono ml-4 select-none leading-tight">
      <span>{formattedTime}</span>
      <span>{formattedDate}</span>
    </div>
  );
}

export default function Taskbar({ onStart }) {
  return (
    <div
      className="
        fixed bottom-0 left-0 w-full h-10
        bg-[#C0C0C0] 
        border-t-2 border-white
        border-b-2
        flex items-center px-2 select-none
        shadow-[inset_1px_1px_0_#FFFFFF,inset_-1px_-1px_0_#7B7B7B]
      "
    >
      {/* Start Button with dropdown */}
      <StartMenuButton onStart={onStart} />

      {/* Center Search */}
      <div className="grow mx-4">
        <input
          type="text"
          placeholder="Search"
          className="
            w-full px-2 py-[3px] text-xs font-mono
            border-2 border-gray-600
            shadow-[3px_3px_0_rgb(255,255,255),-3px_-3px_0_rgb(128,128,128)]
            outline-none focus:border-blue-200
            bg-[#C0C0C0]
          "
        />
      </div>

      {/* System Tray */}
      <div className="flex items-center space-x-3 text-black">
        {systemTrayIcons.map(({ id, src, alt }) => (
          <img key={id} src={src} alt={alt} className="w-5 h-5 cursor-pointer" />
        ))}
        <Clock />
      </div>
    </div>
  );
}
