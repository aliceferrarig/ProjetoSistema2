import { useState } from 'react';
import { api } from '../../Services/api';
import { toast } from 'sonner';

export function FormProduto({ onProdutoCadastrado }) {
  const [novoProduto, setNovoProduto] = useState({
    nome: '',
    preco: '',
    estoque: ''
  });

  async function handleSubmit(e) {
    e.preventDefault();

    const produtoFormatado = {
      ...novoProduto,
      preco: Number(novoProduto.preco),
      estoque: Number(novoProduto.estoque)
    };

    try {
      await api.post('/produtos', produtoFormatado);
      toast.success('Produto cadastrado com sucesso!');
      setNovoProduto({ nome: '', preco: '', estoque: '' });
      onProdutoCadastrado();
    } catch (error) {
      toast.error('Erro ao cadastrar produto.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md mb-10 grid grid-cols-1 md:grid-cols-4 gap-4 items-end border border-green-100"
    >
      <div>
        <label className="block text-xs font-bold text-green-900 uppercase mb-1">
          Nome do Insumo
        </label>
        <input
          required
          type="text"
          className="w-full border border-green-200 p-2 rounded-lg focus:border-green-700 focus:outline-none"
          placeholder="Ex: Ureia Agrícola"
          value={novoProduto.nome}
          onChange={e =>
            setNovoProduto({ ...novoProduto, nome: e.target.value })
          }
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-green-900 uppercase mb-1">
          Preço (R$)
        </label>
        <input
          required
          type="number"
          step="0.01"
          className="w-full border border-green-200 p-2 rounded-lg focus:border-green-700 focus:outline-none"
          placeholder="0.00"
          value={novoProduto.preco}
          onChange={e =>
            setNovoProduto({ ...novoProduto, preco: e.target.value })
          }
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-green-900 uppercase mb-1">
          Qtd Inicial
        </label>
        <input
          required
          type="number"
          min="0"
          className="w-full border border-green-200 p-2 rounded-lg focus:border-green-700 focus:outline-none"
          placeholder="0"
          value={novoProduto.estoque}
          onChange={e =>
            setNovoProduto({ ...novoProduto, estoque: e.target.value })
          }
        />
      </div>

      <button
        type="submit"
        className="bg-green-700 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-800 transition"
      >
        + Adicionar
      </button>
    </form>
  );
}