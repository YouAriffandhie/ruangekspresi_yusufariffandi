export default function Pillars() {
  const data = [
    { title: "Ideation", color: "bg-yellow-100" },
    { title: "Creation", color: "bg-green-100" },
    { title: "Collaboration", color: "bg-blue-100" },
    { title: "Guidance & Support", color: "bg-pink-100" },
  ];

// Tambahkan deskripsi dan path logo untuk setiap pilar
const pillars = [
    {
        title: "Ideation",
        color: "bg-yellow-100",
        desc: "Mengembangkan ide-ide kreatif dan inovatif melalui brainstorming dan workshop ideation yang terarah.",
        logo: "src/assets/lampu.png",
    },
    {
        title: "Creation",
        color: "bg-green-100",
        desc: "Mewujudkan ide menjadi karya nyata dengan dukungan tools dan teknologi terkini.",
        logo: "src/assets/obeng.png",
    },
    {
        title: "Collaboration",
        color: "bg-blue-100",
        desc: "Bekerja sama dalam tim multidisiplin untuk menciptakan solusi yang komprehensif.",
        logo: "src/assets/orang2.png",
    },
    {
        title: "Guidance & Support",
        color: "bg-pink-100",
        desc: "Mendapat bimbingan dari mentor berpengalaman dan akses ke berbagai resources pembelajaran.",
        logo: "src/assets/topi.png",
    },
];

return (
    <section className="max-w-6xl mx-auto px-4 text-center py-20">
        <h2 className="text-2xl font-semibold">
            Empat Pilar <span className="text-blue-700">Ruang Ekspresi</span>
        </h2>
        <p className="mt-2 text-gray-600">
            komprehensif yang dirancang untuk mengembangkan potensi kreatif mahasiswa melalui pendekatan holistik 
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
            {pillars.map((item) => (
                <div
                    key={item.title}
                    className={`p-6 ${item.color} rounded-xl shadow flex flex-col items-center`}
                >
                    <img
                        src={item.logo}
                        alt={item.title}
                        className="w-12 h-12 mb-4"
                    />
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
            ))}
        </div>
    </section>
);
}