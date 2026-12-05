import{useState,useEffect} from "react";

const navbar = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if(window.scrollY > 80){
        setActive(true)
      }else{
        setActive(false)
      }
    };

    window.addEventListener("scroll",handleScroll);
    return () => {
      removeEventListener("scroll",handleScroll)
    };
  }, []);

  return (
    <div className="navbar py-7 flex items-center justify-between">
      <div className="logo">
        <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent
        md:text-white">Portfolio</h1>
      </div>
      <ul className={`menu flex items-center sm:gap-10 gap-4 bg-white/30 backdrop-blur-md p-4 
      rounded-br-2xl rounded-bl-2xl transition-all duration-300 max-md:fixed max-md:left-1/2 
      max-md:-translate-x-1/2 md:static md:translate-x-0 md:opacity-100 md:bg-transparent md:transition-none z-40
      ${
        active 
          ? "top-0 opacity-100"
          : "-top-10 opacity-0"
          }`}>
        <li>
          <a href="#beranda" className="sm:text-lg text-basefont-medium">Beranda</a>
        </li>
        <li>
          <a href="#tentang" className="sm:text-lg text-basefont-medium">Tentang</a>
        </li>
        <li>
          <a href="#proyek" className="sm:text-lg text-base font-medium">Proyek</a>
        </li>
        <li>
          <a href="#kontak" className="sm:text-lg text-basefont-medium">Kontak</a>
        </li>
      </ul>
    </div>
  )
}

export default navbar