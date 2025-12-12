export default function Hero() {
  return (
    
    <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10 mt-20">
      <div className="flex flex-col justify-center">
        <h1 className="text-4xl font-extrabold leading-tight">
          <span className="text-blue-700">RUANG EKSPRESI</span><br />
          Wadah kreatif & Kompetitif<br />
          Mahasiswa
        </h1>

        <div className="flex gap-3 mt-5 flex-wrap">
          <span className="bg-yellow-100 text-sm px-3 py-1 rounded-full">Ideation</span>
          <span className="bg-green-100 text-sm px-3 py-1 rounded-full">Creation</span>
          <span className="bg-blue-100 text-sm px-3 py-1 rounded-full">Collaboration</span>
          <span className="bg-pink-100 text-sm px-3 py-1 rounded-full">Guidance & Support</span>
        </div>
      </div>

      <div>
        <img src="src\assets\hero.png" className="rounded-xl shadow" />
      </div>
    </section>
  );
}
