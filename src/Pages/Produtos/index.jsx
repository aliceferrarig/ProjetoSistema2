import { useEffect, useState } from 'react';
import { api } from '../../Services/api';
import { FormProduto } from './FormProduto';
import { toast } from 'sonner';

export function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [vendas, setVendas] = useState([]);

  function carregarDados() {
    api.get('/produtos').then(res => setProdutos(res.data));
    api.get('/vendas').then(res => setVendas(res.data));
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function excluirProduto(id, nome) {
    const jaVendido = vendas.some(v => v.produtoNome === nome);

    if (jaVendido) {
      toast.error(
        'Não é possível excluir: este produto possui vendas registradas.'
      );
      return;
    }

    toast(`Excluir o produto ${nome}?`, {
      description: 'Essa ação não pode ser desfeita.',
      duration: 8000,
      action: {
        label: 'Excluir',
        onClick: async () => {
          try {
            await api.delete(`/produtos/${id}`);
            toast.success('Produto removido com sucesso!');
            carregarDados();
          } catch (error) {
            toast.error('Erro ao excluir produto.');
          }
        }
      }
    });
  }

  const totalProdutos = produtos.length;

  const totalEstoque = produtos.reduce(
    (acc, p) => acc + (Number(p.estoque) || 0),
    0
  );

  const produtosBaixoEstoque = produtos.filter(
    p => Number(p.estoque) <= 10
  ).length;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-green-900 mb-8 border-b-4 border-green-700 inline-block">
        Gestão de Estoque
      </h1>

      {/* Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-green-50 border-l-8 border-green-700 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Produtos Cadastrados
          </p>
          <p className="text-3xl font-black text-green-800">
            {totalProdutos}
          </p>
        </div>

        <div className="bg-green-50 border-l-8 border-green-600 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Total em Estoque
          </p>
          <p className="text-3xl font-black text-green-800">
            {totalEstoque} un
          </p>
        </div>

        <div className="bg-green-50 border-l-8 border-green-500 p-6 rounded-2xl shadow-md">
          <p className="text-xs uppercase font-bold text-green-900 mb-1">
            Estoque Baixo
          </p>

          <p
            className={`text-3xl font-black ${
              produtosBaixoEstoque > 0
                ? 'text-yellow-600'
                : 'text-green-800'
            }`}
          >
            {produtosBaixoEstoque}
          </p>

          {produtosBaixoEstoque === 0 && (
            <p className="text-xs text-green-700 mt-1 font-semibold">
              Nenhum item crítico
            </p>
          )}

          {produtosBaixoEstoque > 0 && (
            <p className="text-xs text-yellow-700 mt-1 font-semibold">
              Atenção necessária
            </p>
          )}
        </div>

      </div>

      <FormProduto onProdutoCadastrado={carregarDados} />

      {/* Cards de produtos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {produtos.map((p) => {
          const estoqueBaixo = Number(p.estoque) <= 10;

          return (
            <div
              key={p.id}
              className="p-6 border border-green-100 rounded-2xl shadow-sm bg-white flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-xl text-green-900 mb-2">
                  {p.nome}
                </h3>

                <p className="text-2xl font-black text-green-700 mb-4">
                  R$ {Number(p.preco).toFixed(2)}
                </p>

                <div className="bg-green-50 p-3 rounded-lg flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase text-green-900">
                    Estoque
                  </span>

                  <span
                    className={`font-black ${
                      estoqueBaixo
                        ? 'text-yellow-600'
                        : 'text-green-800'
                    }`}
                  >
                    {p.estoque} un
                  </span>
                </div>

                {estoqueBaixo && (
                  <p className="text-xs text-yellow-700 font-semibold mb-4">
                    Estoque abaixo do ideal
                  </p>
                )}
              </div>

              <button
                onClick={() => excluirProduto(p.id, p.nome)}
                className="mt-auto bg-red-50 text-red-600 font-semibold py-2 rounded-lg hover:bg-red-100 transition"
              >
                Remover Produto
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}