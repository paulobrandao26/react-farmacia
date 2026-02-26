import axios from 'axios';
import type Categorias from '../models/Categorias';



const api = axios.create({
  baseURL: 'https://farmacia-js12.onrender.com',
});



export const buscarTodasCategorias = async (): Promise<Categorias[]> => {
  try {
    const resposta = await api.get<Categorias[]>('/categorias');
    return resposta.data;
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    throw error;
  }
};

export const buscarCategoriaPorId = async (id: number): Promise<Categorias> => {
  try {
    const resposta = await api.get<Categorias>(`/categorias/${id}`);
    return resposta.data;
  } catch (error) {
    console.error('Erro ao buscar categoria:', error);
    throw error;
  }
};

export const criarCategoria = async (categoria: Categorias): Promise<Categorias> => {
  try {
    const resposta = await api.post<Categorias>('/categorias', categoria);
    return resposta.data;
  } catch (error) {
    console.error('Erro ao criar categoria:', error);
    throw error;
  }
};

export const atualizarCategoria = async (id: number, categoria: Categorias): Promise<Categorias> => {
  try {
    const resposta = await api.put<Categorias>(`/categorias/${id}`, categoria);
    return resposta.data;
  } catch (error) {
    console.error('Erro ao atualizar categoria:', error);
    throw error;
  }
};

export const deletarCategoria = async (id: number): Promise<void> => {
  try {
    await api.delete(`/categorias/${id}`);
  } catch (error) {
    console.error('Erro ao deletar categoria:', error);
    throw error;
  }
};
