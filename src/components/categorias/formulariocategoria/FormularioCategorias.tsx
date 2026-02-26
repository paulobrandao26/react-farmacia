import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categorias";
import { buscarCategoriaPorId, atualizarCategoria, criarCategoria } from "../../../services/Service";
import { FileText, Tag } from "lucide-react";

function FormularioCategoria() {

  const navigate = useNavigate();

  const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
    const data = await buscarCategoriaPorId(Number(id))
       setCategoria(data)
    } catch (error) {
      alert('Erro ao buscar categoria.')
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id)
    }
  }, [id])

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setCategoria({
      ...categoria,
      [e.target.name]: e.target.value
    })
  }

  function retornar() {
    navigate("/categorias")
  }

  async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)

    if (id !== undefined) {
      try {
        await atualizarCategoria(Number(id), categoria)
        alert('Categoria atualizada com sucesso!')
      } catch (error) {
        alert('Erro ao atualizar a categoria.')
      }
    } else {
      try {
       await criarCategoria(categoria)
        alert('Categoria cadastrada com sucesso!')
      } catch (error) {
        alert('Erro ao cadastrar a categoria.')
      }
    }

    setIsLoading(false)
    retornar()
  }

  return (
    <div className="min-h-screen bg-[#0a3d2e] flex flex-col items-center justify-center">
      <h1 className="text-4xl text-center my-8 text-emerald-700">
       🌿 {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
      </h1>
      <p className="text-gray-400 text-center text-sm mb-6">
          Organize seus produtos por categoria para facilitar a busca dos clientes.
      </p>
     <div className="bg-white rounded-2xl shadow-5xl p-10 w-1/2">
  
      <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome da Categoria</label>
          <div className="relative">
         <Tag className="absolute left-3 top-3 text-emerald-600" size={18} />
          <input
            type="text"
            placeholder="Digite o nome da categoria"
            name="nome"
            className="border-2 border-emerald-700 rounded p-2 pl-10 w-full focus:outline-none focus:border-emerald-400"
            value={categoria.nome}
            onChange={atualizarEstado}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
  <label htmlFor="descricao">Descrição</label>
  <div className="relative">
    <FileText className="absolute left-3 top-3 text-emerald-600" size={18} />
    <input
      type="text"
      placeholder="Descreva a categoria"
      name="descricao"
      className="border-2 border-emerald-700 rounded p-2 pl-10 w-full focus:outline-none focus:border-emerald-400"
      value={categoria.descricao}
      onChange={atualizarEstado}
    />
  </div>
</div>
        <button
          className="rounded text-white bg-emerald-600 hover:bg-emerald-800 w-1/2 py-2 mx-auto flex justify-center"
          type="submit">
          {isLoading ?
            <ClipLoader color="#ffffff" size={24} /> :
            <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
          }
        </button>
      </form>
    </div>
    </div>
  );
}

export default FormularioCategoria;