export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
        Building Something <span className="gradient-text">Exceptional</span>
      </h1>
      <p className="mt-6 text-lg text-gray-400 max-w-2xl">
        Day 1: Project initialized with Midnight Obsidian & Electric Sapphire theme. 
        Navbar and Hero section coming tomorrow.
      </p>
      <div className="mt-12 p-6 glass-card">
        <p className="text-sm font-mono text-sapphire-light">
          $ git commit -m "feat: project initialization and theme setup"
        </p>
      </div>
    </div>
  );
}
