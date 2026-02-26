function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="bg-[#0d5c3a] text-white py-14 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center gap-4 mb-4 text-2xl">
          <a 
            href="https://www.linkedin.com/in/paulo-brandao/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            LinkedIn
          </a>
          <a 
            href="https://www.instagram.com/iampauloh_/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            Instagram
          </a>
          <a 
            href="https://www.facebook.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            Facebook
          </a>
        </div>
        <div className="text-center">
          <p className="text-xl">
            Farmácia Vida | Copyright: {ano}
          </p>
          <p className=" text-indigo-300 mt-2 text-xl">
            Desenvolvido com React + TypeScript + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
