import Header from "@/components/Header";
import Content from "@/components/Content";

export default function App() {
  return (
    <main className="max-w-2xl mx-auto bg-slate-800 border-4 border-white rounded-xl shadow-lg overflow-hidden">
      <Header />

      <Content />
    </main>
  );
}
