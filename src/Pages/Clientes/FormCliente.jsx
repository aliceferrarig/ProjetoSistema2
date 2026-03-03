import { useState, useEffect } from "react";
import { api } from "../../Services/api";
import { toast } from "sonner";

export function FormCliente({
  onClienteCadastrado,
  clienteEditando,
  cancelarEdicao,
}) {
  const [novoCliente, setNovoCliente] = useState({
    nomeFazenda: "",
    proprietario: "",
    whatsapp: "",
    email: "",
  });

  useEffect(() => {
    if (clienteEditando) {
      setNovoCliente(clienteEditando);
    }
  }, [clienteEditando]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (clienteEditando) {
        await api.put(`/clientes/${clienteEditando.id}`, novoCliente);
        toast.success("Cliente atualizado com sucesso!");
      } else {
        await api.post("/clientes", novoCliente);
        toast.success("Cliente cadastrado com sucesso!");
      }

      setNovoCliente({
        nomeFazenda: "",
        proprietario: "",
        whatsapp: "",
        email: "",
      });

      onClienteCadastrado();
    } catch (error) {
      toast.error("Erro ao salvar cliente.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow-md mb-10 border border-gray-100"
    >
      <h2 className="text-2xl font-bold text-emerald-800 mb-6">
        {clienteEditando ? "Editar Cliente" : "Cadastrar Cliente"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input
          required
          type="text"
          placeholder="Nome da Fazenda"
          value={novoCliente.nomeFazenda}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, nomeFazenda: e.target.value })
          }
          className="w-full border p-3 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          required
          type="text"
          placeholder="Proprietário"
          value={novoCliente.proprietario}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, proprietario: e.target.value })
          }
          className="w-full border p-3 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          required
          type="tel"
          placeholder="WhatsApp"
          value={novoCliente.whatsapp}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, whatsapp: e.target.value })
          }
          className="w-full border p-3 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none"
        />

        <input
          required
          type="email"
          placeholder="Email"
          value={novoCliente.email}
          onChange={(e) =>
            setNovoCliente({ ...novoCliente, email: e.target.value })
          }
          className="w-full border p-3 rounded-md focus:ring-2 focus:ring-emerald-500 outline-none"
        />
      </div>

      <div className="mt-8 flex gap-4">
        <button className="bg-emerald-700 text-white font-bold py-3 px-6 rounded-md hover:bg-emerald-800 transition-all shadow-sm">
          {clienteEditando ? "Salvar Alterações" : "Cadastrar Cliente"}
        </button>

        {clienteEditando && (
          <button
            type="button"
            onClick={cancelarEdicao}
            className="bg-gray-200 text-gray-700 font-bold py-3 px-6 rounded-md hover:bg-gray-300 transition-all"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}