export default function Win95File({ label = "My File.txt" }) {
  return (
    <div className="w-16 select-none cursor-pointer">
      {/* Classic Windows 95 file icon */}
      <div
        className="bg-gray-200 border-2 border-gray-400 shadow-[3px_3px_0_0_rgb(255_255_255),-3px_-3px_0_0_rgb(128_128_128)]"
        style={{ aspectRatio: "2/3" }}
      >
        {/* File top-right folded corner */}
        <div
          className="absolute bg-gray-400 border-l-2 border-b-2 border-gray-600"
          style={{
            width: 10,
            height: 10,
            top: -2,
            right: -2,
            clipPath: "polygon(100% 0, 0 0, 100% 100%)",
          }}
        />
        {/* File lines to simulate text */}
        <div className="mt-4 mx-2 space-y-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-1 w-full bg-gray-400 rounded-sm" />
          ))}
          <div className="h-1 w-3/4 bg-gray-400 rounded-sm" />
        </div>
      </div>
      <div className="text-xs font-mono mt-1 text-center text-black">
        {label}
      </div>
    </div>
  );
}
