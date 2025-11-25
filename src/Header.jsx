import { icons } from "./constants";

export default function Header({ visible }) {
  return (
    <div className="relative w-full h-[calc(100vh-40px)] bg-cover transition-opacity duration-700">
      {!visible && (
        <h1 className="absolute top-30 left-1/2 -translate-x-1/2 text-7xl font-mono text-black select-none">
          PIOTR<span className="italic text-black/60">folio</span>
        </h1>
      )}
      {icons.map(({ id, src, label, top, left }, index) => (
        <div
          key={id}
          style={{
            position: "absolute",
            top,
            left,
            transitionDelay: `${index * 150}ms`,
          }}
          className={`w-20 text-center cursor-pointer select-none transition-opacity transform duration-500 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <img src={src} alt={label} className="mx-auto" />
          <div className="mt-1 text-xs font-mono text-black">{label}</div>
        </div>
      ))}
    </div>
  );
}
