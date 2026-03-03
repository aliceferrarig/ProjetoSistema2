import { useState, useEffect } from 'react';
import { api } from '../../Services/api';
import { toast } from 'sonner';

export function FormVenda({ onVendaRealizada }) {
  const [clientes, setClientes] = useState([]);
  const [produtos, setProdutos] = useState([]);
  const [venda, setVenda] = useState({
    clienteId: '',
    produtoId: '',
    quantidade: 1
  });

  useEffect(() => {
    api.get('/clientes')
      .then(res => setClientes(res.data))
      .catch(err => console.error('Erro ao buscar clientes:', err));

    api.get('/produtos')
      .then(res => setProdutos(res.data))
      .catch(err => console.error('Erro ao buscar produtos:', err));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const cliente = clientes.find(
      c => String(c.id) === String(venda.clienteId)
    );

    const produto = produtos.find(
      p => String(p.id) === String(venda.produtoId)
    );

    if (!cliente || !produto) {
      toast.error('Erro ao localizar cliente ou produto.');
      return;
    }

    const valorTotal = produto.preco * venda.quantidade;

    const novaVenda = {
      clienteNome: cliente.nomeFazenda,
      produtoNome: produto.nome,
      quantidade: Number(venda.quantidade),
      valorTotal,
      data: new Date().toLocaleDateString()
    };

    try {
      await api.post('/vendas', novaVenda);
      toast.success('Venda registrada com sucesso!');
      onVendaRealizada();

      // Reset do formulário
      setVenda({
        clienteId: '',
        produtoId: '',
        quantidade: 1
      });
    } catch (error) {
      toast.error('Erro ao registrar venda.');
      console.error(error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-4 gap-4 items-end border border-green-100"
    >
      <div>
        <label className="block text-sm font-semibold text-gray-700">
          Cliente
        </label>
        <select
          required
          value={venda.clienteId}
          className="w-full border border-green-200 focus:border-green-600 focus:outline-none p-2 rounded-lg"
          onChange={e =>
            setVenda({ ...venda, clienteId: e.target.value })
          }
        >
          <option value="">Selecione</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>
              {c.nomeFazenda}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700">
          Produto
        </label>
        <select
          required
          value={venda.produtoId}
          className="w-full border border-green-200 focus:border-green-600 focus:outline-none p-2 rounded-lg"
          onChange={e =>
            setVenda({ ...venda, produtoId: e.target.value })
          }
        >
          <option value="">Selecione</option>
          {produtos.map(p => (
            <option key={p.id} value={p.id}>
              {p.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700">
          Quantidade
        </label>
        <input
          type="number"
          min="1"
          value={venda.quantidade}
          className="w-full border border-green-200 focus:border-green-600 focus:outline-none p-2 rounded-lg"
          onChange={e =>
            setVenda({ ...venda, quantidade: e.target.value })
          }
        />
      </div>

      <button
        type="submit"
        className="bg-green-700 text-white font-bold p-2 rounded-lg hover:bg-green-800 transition"
      >
        Finalizar Venda
      </button>
    </form>
  );
}