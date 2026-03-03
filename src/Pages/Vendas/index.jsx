import { useEffect, useState } from 'react';
import { api } from '../../Services/api';
import { FormVenda } from './FormVenda';

export function Vendas() {
  const [vendas, setVendas] = useState([]);

  function carregarVendas() {
    api.get('/vendas')
      .then(res => setVendas(res.data))
      .catch(err => console.error('Erro ao carregar vendas:', err));
  }

  useEffect(() => {
    carregarVendas();
  }, []);

  const faturamentoTotal = vendas.reduce(
    (acc, curr) => acc + (Number(curr.valorTotal) || 0),
    0
  );

  const totalPedidos = vendas.length;

  const ticketMedio =
    totalPedidos > 0 ? faturamentoTotal / totalPedidos : 0;

  const vendasOrdenadas = [...vendas].reverse();

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black mb-8 text-green-900 border-b-4 border-green-700 inline-block">
        Operação e Finanças
      </h1>

      {/* Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-green-50 border-l-8 border-green-700 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Faturamento Bruto
          </p>
          <p className="text-3xl font-black text-green-800">
            R$ {faturamentoTotal.toLocaleString('pt-BR', {
              minimumFractionDigits: 2
            })}
          </p>
        </div>

        <div className="bg-green-50 border-l-8 border-green-600 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Volume de Vendas
          </p>
          <p className="text-3xl font-black text-green-800">
            {totalPedidos}
          </p>
        </div>

        <div className="bg-green-50 border-l-8 border-green-500 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Ticket Médio
          </p>
          <p className="text-3xl font-black text-green-800">
            R$ {ticketMedio.toLocaleString('pt-BR', {
              minimumFractionDigits: 2
            })}
          </p>
        </div>

      </div>

      {/* Formulário */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-green-900 mb-4 uppercase">
          Nova Venda
        </h2>
        <FormVenda onVendaRealizada={carregarVendas} />
      </section>

      {/* Histórico */}
      <section>
        <h2 className="text-lg font-bold text-green-900 mb-4 uppercase">
          Histórico
        </h2>

        <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-green-100">
          <table className="w-full text-left">
            <thead className="bg-green-800 text-white">
              <tr>
                <th className="p-4 text-xs uppercase">Data</th>
                <th className="p-4 text-xs uppercase">Cliente</th>
                <th className="p-4 text-xs uppercase">Produto</th>
                <th className="p-4 text-xs uppercase text-center">Qtd</th>
                <th className="p-4 text-xs uppercase text-right">Valor</th>
              </tr>
            </thead>
            <tbody>
              {vendasOrdenadas.map(v => (
                <tr
                  key={v.id}
                  className="hover:bg-green-50 border-b border-green-100"
                >
                  <td className="p-4 text-sm text-gray-500">
                    {v.data || '---'}
                  </td>
                  <td className="p-4 font-semibold text-gray-700">
                    {v.clienteNome}
                  </td>
                  <td className="p-4 text-gray-600">
                    {v.produtoNome}
                  </td>
                  <td className="p-4 text-center text-gray-600">
                    {v.quantidade}
                  </td>
                  <td className="p-4 text-right font-bold text-green-700">
                    R$ {Number(v.valorTotal).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}