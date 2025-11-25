import Win95Button from "../src/Win95Button.jsx";

export default function StartScreen({ onStart }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-inherit bg-opacity-40 backdrop-blur-md">
      <Win95Button onClick={onStart}>Start me</Win95Button>
    </div>
  );
}
