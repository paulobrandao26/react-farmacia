
import minhaImagem from '../../assets/imagem-farm.png'

function Home() {
  return (

    <div className="bg-[#0a3d2e] min-h-screen w-full flex flex-row items-center gap-8 px-12">

      <div className="flex flex-col gap-2 w-1/2">

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-emerald-400 pl-24 tracking-tight drop-shadow-[0_0_30px_rgba(52,211,153,0.5)]">
          Farmácia <span className="text-transparent [-webkit-text-stroke:2px_#34d399]">Vida</span>
        </h1>
        <p className="pl-24 text-xl md:text-2xl text-emerald-100/40 mt-4 italic font-serif hover:text-emerald-300 hover:drop-shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all duration-500 cursor-default">
          Onde a vida começa a melhorar.
        </p>
        
      </div>

      <div className="w-1/2 flex justify-center">

        <img src={minhaImagem} alt="Imagem Página Home" className="w-2/3" />

      </div>

    </div>
  )
}

export default Home