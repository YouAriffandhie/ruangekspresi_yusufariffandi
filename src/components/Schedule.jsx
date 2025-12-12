export default function Schedule() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-center text-2xl font-semibold">
        Jadwal & <span className="text-blue-700">Program Kegiatan</span>
      </h2>

      <p className="text-center text-gray-600 mt-2">
        Program terstruktur untuk mengoptimalkan pembelajaran dan pengembangan skill setiap Sabtu
      </p>

      <div className="bg-white shadow-xl rounded-2xl mt-10 p-8">
        <div className="text-center font-semibold mb-3"><img src="src\assets\kalender.png" alt="foto" className="inline-block w-6 h-6" /> Setiap Sabtu</div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-blue-100 p-6 rounded-xl">
            <img src="src\assets\jam.png" alt="jam" className="text-center mx-auto" />
            <h3 className="font-semibold text-center">Sesi Pagi</h3>
            <p className="text-blue-700 font-bold mt-1 text-center">09.00 – 12.00 WIB</p>
            <p className="text-sm text-gray-600 mt-2 text-center">
              Workshop, Career Talks, dan Extra Classes intensif
            </p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-xl">
            <img src="src\assets\jam.png" alt="jam" className="text-center mx-auto" />
            <h3 className="font-semibold text-center">Sesi Sore</h3>
            <p className="text-blue-700 font-bold mt-1 text-center">16.00 – 19.00 WIB</p>
            <p className="text-sm text-gray-600 mt-2 text-center">
              Project Work, Mentoring, dan Collaboration Session
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
