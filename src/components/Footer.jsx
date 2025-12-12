export default function Footer() {
  return (
    <footer className="bg-[#0F66C3] text-white py-10 px-6 border-t-2 border-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        <div className="flex flex-row gap-4">
          <img
            src="src/assets/footer.png"
            alt="logo footer"
            className="w-10 h-16 object-contain"/>
          <div>
            
            <h3 className="mt-1 text-xl font-light">ruang <br/>ekspresi</h3>
            <p className="text-sm mt-5 opacity-90 leading-relaxed">
              Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan potensi melalui
              ideation, creation, collaboration, dan guidance.
            </p>

          <div className="mt-3 text-sm space-y-3 opacity-90">

              <div className="flex items-start gap-3">
            <img
                  src="src/assets/arrows.png"
                  alt="icon lokasi"
                  className="mt-5 w-7 h-7"/>
                <div>
                  <p className="mt-5">Jl. MT Haryono No.193, Kec. Lowokwaru, Kota Malang, Jawa Timur 65145</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/email.png"
                  alt="icon email"
                  className="ml-1 w-5 h-5"
                />
                <p>ruang_ekspresi@metamedia.ac.id</p>
              </div>

              {/* Telepon */}
              <div className="flex items-center gap-3">
                <img
                  src="src/assets/telpon.png"
                  alt="icon telepon"
                  className="ml-1 w-5 h-5"
                />
                <p>(0341) 88553</p>
              </div>

            </div>
          </div>
        </div>

        {/* ----- MIDDLE: Quick Links ----- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><a href="#hero" className="hover:opacity-100">Home</a></li>
            <li><a href="#pillars" className="hover:opacity-100">About</a></li>
            <li><a href="#projects" className="hover:opacity-100">Report</a></li>
            <li><a href="#projects" className="hover:opacity-100">Projects</a></li>
            <li><a href="#testimonials" className="hover:opacity-100">Collaborations</a></li>
            <li><a href="#" className="hover:opacity-100">Contact</a></li>
          </ul>
        </div>

        {/* ----- RIGHT: Programs ----- */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Programs</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><a href="#" className="hover:opacity-100">Career Talks</a></li>
            <li><a href="#" className="hover:opacity-100">Industrial Class</a></li>
            <li><a href="#" className="hover:opacity-100">Project Work</a></li>
            <li><a href="#" className="hover:opacity-100">Mentoring</a></li>
          </ul>
        </div>

      </div>

      {/* ----- Copyright ----- */}
      <div className="text-center text-xs mt-10 opacity-80">
        © 2025 Ruang Ekspresi | All Rights Reserved
      </div>
    </footer>
  );
}
