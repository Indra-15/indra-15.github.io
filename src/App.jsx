import DataImage from "./data"
import {listTools, listProyek} from "./data"

function App() {

  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img src={DataImage.QuotesImage} alt="HeroImage" className="w-10 rounded-md" loading="lazy"/>
            <div className="flex flex-col">
              <q>
                In the life, you need to try. If you try and you don't achive, it's not a fail. It's fail if you dont try
              </q>
              <p className="text-sm text-zinc-400">Marc Márquez - MotoGP Former</p>
            </div>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hi, I'm Indra</h1>
          <p className="text-base/loose mb-6 opacity-50">
            Lulusan S-1 Teknik Informatika (IPK 3,67) dengan keahlian pada pengembangan aplikasi Java, 
            pengelolaan database MySQL, dan analisis data menggunakan bahasa pemrogramman Python. 
            Berpengalaman membangun Sistem Pendukung 
            Keputusan (SPK), sistem informasi perpustakaan sekolah, serta model prediksi machine learning 
            dengan fondasi teknis jaringan komputer dasar.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            {/* Download cv untuk desktop
            <a href="./assets/cv/CV_Indra.pdf" download="CV_Indra.pdf"
            className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">
              Download CV <i className="ri-download-line ri-lg"></i></a> */}
            {/* Desktop */}
            <a
              href="/assets/cv/CV_Indra.pdf"
              download="CV_Indra.pdf"
              className="hidden md:inline-block bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>

            {/* Mobile */}
            <a
              href="/assets/cv/CV_Indra.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block md:hidden bg-violet-700 p-4 rounded-2xl hover:bg-violet-600"
            >
              View CV <i className="ri-eye-line ri-lg"></i>
            </a>
            <a href="#proyek" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">
              Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-125 md:ml-auto 
        animate__animated animate__fadeInUp animate__delay-4s" loading="lazy"/>
      </div>

      {/* tentang */}
      <div className="tentang mt-32 py-10" id="tentang">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
        data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
        <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md mb-10 sm:hidden" loading="lazy"/>
          <p className="text-base/loose sm:text-justify mb-10">
            Ketertarikan saya pada dunia teknologi dimulai sejak menempuh pendidikan SMK, di mana saya 
            membangun fondasi pemahaman mengenai infrastruktur dan konfigurasi jaringan komputer dasar. 
            Bekal teknis tersebut kemudian saya kembangkan selama menempuh studi S-1 Teknik Informatika dengan 
            berfokus pada rekayasa perangkat lunak serta analisis data.
          </p>
          <p className="text-base/loose sm:text-justify sm:indent-12 mb-10">
            Melalui berbagai proyek implementasi lapangan maupun akademik, saya terbiasa terlibat dalam siklus 
            pengembangan sistem secara menyeluruh—mulai dari analisis kebutuhan, perancangan arsitektur basis data, 
            pengembangan aplikasi sistem informasi perpustakaan dan Sistem Pendukung Keputusan (metode AHP), 
            hingga pemodelan prediktif berbasis machine learning. Bagi saya, esensi dari pengembangan teknologi 
            adalah menghadirkan solusi yang efisien, terstruktur, dan tepat guna bagi pengguna. Sebagai fresh g
            raduate, saya memiliki komitmen tinggi untuk terus berkembang, cepat beradaptasi dengan standar industri, 
            dan siap berkontribusi secara aktif di dalam tim pengembangan perangkat lunak maupun pengolahan data.
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden" loading="lazy"/>
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  10 <span className="text-violet-500">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4 <span className="text-violet-500">+</span>
                </h1>
                <h1>Tahun Pengalaman</h1>
              </div>
            </div>
          </div>
        </div>

        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4"
          data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
            Tools yang dipakai
          </h1>
          <p className="xl:w-2/5 lg:w-2/4 mg:w-2/5 sm:w-3/4 w-full text-base/loose opacity-50"
          data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Berikut adalah beberapa tools dan bahasa pemrograman yang saya kuasai:
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 
          grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md 
              hover:bg-zinc-800 group" key={tool.id} data-aos="fade-up" data-aos-duration="1000" 
              data-aos-delay={tool.dad} data-aos-once="true">
                <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" loading="lazy"/>
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* tentang */}

      {/* Proyek */}
      <div className="proyek mt-32 py-10" id="proyek">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" 
        data-aos-duration="1000" data-aos-once="true">
          Proyek
          </h1>
        <p className="text-base/loose text-center opacity-50" 
        data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Berikut ini adalah bebrapa proyek yang telah saya buat.
        </p>
        <div className="proyek-box mt-14 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listProyek.map((proyek) => (
              <div key={proyek.id} className="p-4 bg-zinc-800 rounded-md" 
              data-aos="fade-up" data-aos-duration="1000" data-aos-delay={proyek.dad} data-aos-once="true">
                <img src={proyek.gambar} alt="Proyek Image" loading="lazy"/>
                <div>
                  <h1 className="text-2xl font-bold my-4">{proyek.nama}</h1>
                  <h1 className="text-base/loose mb-4">{proyek.desk}</h1>
                  <div className="flex flex-wrap gap-2">
                    {proyek.tools.map((tool, index) => (
                      <p className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold" key={index}>
                        {tool}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 text-center">
                    {/* <a href="https://github.com/Indra-15/" className="bg-violet-700 p-3 rounded-lg block border
                    bg-zinc-600 hover:bg-violet-600">Lihatt Website</a> */}
                    <a href={proyek.link}
                      target="_blank" rel="noopener noreferrer"
                      className="bg-violet-700 p-3 rounded-lg block border
                      bg-zinc-600 hover:bg-violet-600">
                      Lihat Hasil
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      {/* Proyek */}

      {/* kontak */}
      <div className="kontak mt-32 sm:p-10 p-0" id="kontak">
        <h1 className="text-4xl mb-2 font-bold text-center" 
        data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Kontak
        </h1>
        <p className="text-base/loose text-center mb-10 opacity-50"
        data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Info detail? Silahkan hubungi saya.
        </p>
        <form action="https://formsubmit.co/indra.44pratama@gmail.com" method="POST" 
        className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" autoComplete="off"
        data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500" data-aos-once="true">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input type="text" name="nama" placeholder="Masukan Nama..." 
              className="border border-zinc-500 p-2 rounded-md" required/>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Email</label>
              <input type="email" name="email" placeholder="Masukan Email..." 
              className="border border-zinc-500 p-2 rounded-md" required/>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold" htmlFor="pesan">Nama Lengkap</label>
              <textarea name="pesan" id="pesan" cols="45" rows="7" placeholder="Pesan.." 
              className="border border-zinc-500 p-2 rounded-md" required>
              </textarea>
            </div>
            <div className="text-center">
              <button type="submit" className="bg-violet-700 p-3 rounded-lg w-full cursor-pointer border
                    bg-zinc-600 hover:bg-violet-600">Kirim Pesan</button>
            </div>
          </div>
        </form>
      </div>
      {/* kontak */}
    </>
  )
}

export default App
