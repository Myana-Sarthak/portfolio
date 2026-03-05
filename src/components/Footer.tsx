export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Vinay Myana. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#home" className="text-gray-500 hover:text-orange-500 text-sm transition-colors">Home</a>
          <a href="#about" className="text-gray-500 hover:text-orange-500 text-sm transition-colors">About</a>
          <a href="#contact" className="text-gray-500 hover:text-orange-500 text-sm transition-colors">Contact</a>
        </div>
        <p className="text-gray-500 text-sm">
          Designed for Professional Excellence
        </p>
      </div>
    </footer>
  );
}
