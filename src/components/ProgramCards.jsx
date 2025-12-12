export default function ProgramCards() {
  const programs = [
    
    {
      title: "Career Talks",
      desc: "Sesi sharing dari praktisi industri dan alumni sukses",
      color: "bg-yellow-100",
    },
    {
      title: "Extra Classes",
      desc: "Kelas tambahan skill development dan workshop teknis",
      color: "bg-green-100",
    },
    {
      title: "Project Work",
      desc: "Mengerjakan project nyata dengan bimbingan mentor",
      color: "bg-blue-100",
    },
    {
      title: "Mentoring",
      desc: "Sesi konsultasi personal dengan mentor berpengalaman",
      color: "bg-pink-100",
    },
  ];
  

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-6">
      {programs.map((p) => (
        <div
          key={p.title}
          className={`${p.color} p-6 rounded-2xl shadow`}
        >
          <h3 className="font-semibold">{p.title}</h3>
          <p className="text-sm text-gray-600 mt-2">{p.desc}</p>
        </div>
      ))}
    </section>
  );
}
