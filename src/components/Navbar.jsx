export default function Navbar() {
  return (
    <nav className="w-full border-b bg-white fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

        <div className="flex items-center font-bold text-xl text-blue-700">
          <img src="src/assets/Logo.png" alt="Logo" className="w-8 h-8 mr-2" />
          <a href="#hero">Ruang Ekspresi</a>
        </div>

        <div className="hidden md:flex gap-6">
          <a href="#hero" className="hover:text-blue-600">Home</a>
          <a href="#program" className="hover:text-blue-600">Program</a>
          <a href="#projects" className="hover:text-blue-600">Project</a>
          <a href="#testimonials" className="hover:text-blue-600">Testimonials</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </div>

      </div>
    </nav>
  );
}
