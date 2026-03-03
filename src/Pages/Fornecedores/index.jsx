import { useEffect, useState } from "react";
import { api } from "../../Services/api";

export function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([]);

  useEffect(() => {
    api
      .get("/fornecedores")
      .then((res) => {
        setFornecedores(res.data);
      })
      .catch((err) => {
        console.error("Erro ao buscar fornecedores:", err);
      });
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto min-h-screen">
      <h1 className="text-3xl font-black text-emerald-800 mb-8 tracking-tight">
        Fornecedores - AGROVIDA
      </h1>

      {fornecedores.length === 0 ? (
        <p className="text-emerald-600 italic">
          Carregando fornecedores...
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fornecedores.map((fornecedor) => (
            <div
              key={fornecedor.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl font-bold text-emerald-800 mb-3">
                {fornecedor.nome}
              </h3>

              <div className="space-y-1 text-sm text-gray-600">
                <p><strong>CNPJ:</strong> {fornecedor.cnpj}</p>
                <p><strong>Telefone:</strong> {fornecedor.telefone}</p>
                <p><strong>Email:</strong> {fornecedor.email}</p>
                <p><strong>Endereço:</strong> {fornecedor.endereco}</p>
              </div>

              <div className="mt-4">
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full ${
                    fornecedor.status === "ativo"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {fornecedor.status?.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}