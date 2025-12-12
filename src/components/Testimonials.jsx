export default function Testimonials() {
  const data = [
    {
      name: "Budi Santoso",
      major: "Mahasiswa Sistem Informasi",
      text: "Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.",
      photo: "src/assets/muka2.png",
    },
    {
      name: "Siti Rahmawati",
      major: "Mahasiswa Teknik Informatika",
      text: "Materi praktikum sangat aplikatif dan mudah dipahami. Dosen dan asisten juga sangat membantu.",
      photo: "src/assets/muka2.png",
    },
    {
      name: "Andi Pratama",
      major: "Mahasiswa Ilmu Komputer",
      text: "Lingkungannya suportif dan banyak kesempatan untuk mengembangkan skill melalui project nyata.",
      photo: "src/assets/muka2.png",
    },
    {
      name: "Dewi Lestari",
      major: "Mahasiswa Sistem Informasi",
      text: "Belajar jadi lebih menyenangkan karena banyak kegiatan kolaboratif dan diskusi kelompok.",
      photo: "src/assets/muka2.png",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-2xl font-semibold text-center mb-10">
        Apa Kata <span className="text-blue-700">Mahasiswa?</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
  {data.map((t, i) => (
    <div
      key={i}
      className="bg-white p-6 rounded-2xl shadow font-poppins focus:outline-none">
      <div className="flex flex-row items-center gap-4">
        <img
          src={t.photo}
          className="w-16 h-16 rounded-full object-cover"
        />

        <div>
          <h3 className="font-bold">{t.name}</h3>
          <p className="text-blue-700 text-sm">{t.major}</p>
        </div>
      </div>

      <p className="text-gray-700 mt-3">{t.text}</p>
    </div>
  ))}
</div>
    </section>
  );
}