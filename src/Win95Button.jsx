export default function Win95Button({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="
        bg-gray-200
        text-black
        font-sans
        font-bold
        px-5
        py-2
        select-none
        rounded-none
        border-2
        border-gray-400
        shadow-[3px_3px_0_0_rgb(255_255_255),-3px_-3px_0_0_rgb(128_128_128)]
        active:shadow-[inset_2px_2px_0_0_rgb(128_128_128),inset_-2px_-2px_0_0_rgb(255_255_255)]
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        cursor-pointer
        transition
      "
    >
      {children}
    </button>
  );
}
