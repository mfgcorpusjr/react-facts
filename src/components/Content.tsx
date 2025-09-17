import reactLogoHalf from "@/assets/react-logo-half.png";

const facts = [
  "Was first released in 2013",
  "Was originally created by Jordan Walke",
  "Has well over 100k on Github",
  "Is maintained by Meta",
  "Powers thousands of enterprise apps, including mobile app",
];

export default function Content() {
  return (
    <div
      className="p-8 bg-no-repeat bg-right"
      style={{ backgroundImage: `url(${reactLogoHalf})` }}
    >
      <h2 className="mb-8 text-slate-100 text-3xl font-bold">
        Fun Facts about React
      </h2>

      <ul className="space-y-4 text-slate-400">
        {facts.map((fact) => (
          <li key={fact}>
            <span className="text-cyan-500 text-xl">&#8226;</span> {fact}
          </li>
        ))}
      </ul>
    </div>
  );
}
