import reactLogo from "@/assets/react-logo.png";

export default function Header() {
  return (
    <header className="bg-slate-900 p-8 flex items-center gap-2">
      <img src={reactLogo} className="w-10" />
      <span className="text-cyan-500 text-2xl font-bold">ReactFacts</span>
    </header>
  );
}
