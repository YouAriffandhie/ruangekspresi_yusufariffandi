import { useEffect } from "react";

export default function Slider() {
  useEffect(() => {
    if (window.Swiper) {
      new window.Swiper(".mySwiper", {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 30,
        direction: "horizontal",
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
},

      });
    }
  }, []);

  return (
    <section className="px-4 py-20 bg-gray-50">
      <h2 className="text-center text-2xl font-semibold mb-10">
        Showcase <span className="text-blue-700">Student Projects</span>
      </h2>

      <div className="max-w-6xl mx-auto shadow-lg rounded-2xl bg-white p-6 ">
        <div className="swiper mySwiper relative">
          <div className="swiper-pagination mt-6"></div>
          <div className="swiper-wrapper">

            {/* ✅ SLIDE 1 */}
            <div className="swiper-slide p-6 rounded-2xl shadow-2xl shadow-gray-300 flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <span className="text-sm bg-blue-100 px-3 py-1 rounded-full">UI/UX Design</span>
                <h3 className="text-xl font-bold mt-3">Creative Portfolio Platform</h3>
                <p className="mt-2 text-gray-600">
                  Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas
                </p>
                <h4 className="ml-12 mt-4 font-semibold">Tim Pembuat :</h4>
                <div className="flex flex-col mt-3 space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center ml-4">
                      <img src="src/assets/muka1.png" className="ml-9 w-10 h-10 rounded-full border-2 border-white" />
                    <div className="ml-3">
                      <span className="font-bold text-gray-700 block">Yusuf Ariffandi</span>
                      <span className="text-sm text-gray-600 block">Frontend Developer</span>
                    </div>
                </div>

                  ))}
                  <span className="ml-3 text-sm text-gray-600">+5 anggota tim lainnya</span>
                </div>
                <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
                  <img className="inline-block mr-2" src="src/assets/panah.png" />
                  Live Demo
                </button>
              </div>
              <div className="flex-1">
                <img src="src/assets/hero.png" className="rounded-2xl border" />
              </div>
            </div>

            {
            <div className="swiper-slide p-6 bg-white rounded-2xl shadow flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <span className="text-sm bg-blue-100 px-3 py-1 rounded-full">Web Development</span>
                <h3 className="text-xl font-bold mt-3">Creative Portfolio Platform</h3>
                <p className="mt-2 text-gray-600">
                  Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas
                </p>
                <h4 className="ml-12 mt-4 font-semibold">Tim Pembuat :</h4>
                <div className="flex flex-col mt-3 space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center ml-4">
                      <img src="src/assets/muka1.png" className="ml-9 w-10 h-10 rounded-full border-2 border-white" />
                    <div className="ml-3">
                      <span className="font-bold text-gray-700 block">Yusuf Ariffandi</span>
                      <span className="text-sm text-gray-600 block">Frontend Developer</span>
                    </div>
                </div>

                  ))}
                  <span className="ml-3 text-sm text-gray-600">+5 anggota tim lainnya</span>
                </div>
                <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
                  <img className="inline-block mr-2" src="src/assets/panah.png" />
                  Live Demo
                </button>
              </div>
              <div className="flex-1">
                <img src="src/assets/hero.png" className="rounded-2xl border border-pink-300" />
              </div>
            </div>
            }
            {
             <div className="swiper-slide p-6 bg-white rounded-2xl shadow flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <span className="text-sm bg-blue-100 px-3 py-1 rounded-full">Mobile Development</span>
                <h3 className="text-xl font-bold mt-3">Creative Portfolio Platform</h3>
                <p className="mt-2 text-gray-600">
                  Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas
                </p>
                <h4 className="ml-12 mt-4 font-semibold">Tim Pembuat :</h4>
                <div className="flex flex-col mt-3 space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center ml-4">
                      <img src="src/assets/muka1.png" className="ml-9 w-10 h-10 rounded-full border-2 border-white" />
                    <div className="ml-3">
                      <span className="font-bold text-gray-700 block">Yusuf Ariffandi</span>
                      <span className="text-sm text-gray-600 block">Frontend Developer</span>
                    </div>
                </div>

                  ))}
                  <span className="ml-3 text-sm text-gray-600">+5 anggota tim lainnya</span>
                </div>
                <button className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center">
                  <img className="inline-block mr-2" src="src/assets/panah.png" />
                  Live Demo
                </button>
              </div>
              <div className="flex-1">
                <img src="src/assets/hero.png" className="rounded-2xl border border-pink-300" />
              </div>
            </div>
            }

          </div>

          {/* Tombol navigasi */}
          <div className="swiper-button-next absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer text-gray-600 hover:text-gray-900">
          </div>
          <div className="swiper-button-prev absolute top-1/2 left-4 transform -translate-y-1/2 cursor-pointer text-gray-600 hover:text-gray-900">
          </div>
        </div>
        
      </div>
    </section>
  );
}