import { useState } from "react";
import { useClients } from "../hooks/useClients";

const ClientsPage = () => {
  const { clients, loading, error, addClient, removeClient } = useClients();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone) {
      alert("Nombre y teléfono son obligatorios");
      return;
    }

    await addClient({
      name: form.name,
      phone: form.phone,
      email: form.email || null,
      status: "active",
    });

    setForm({ name: "", phone: "", email: "" });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar este cliente?"
    );
    if (!confirmDelete) return;

    await removeClient(id);
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-6">
    
    <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-8">

      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Gestión de Clientes
      </h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <input
          type="text"
          placeholder="Teléfono"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white rounded-xl px-6 py-3 hover:bg-indigo-700 transition font-semibold shadow-md"
        >
          Crear Cliente
        </button>
      </form>

      {/* ESTADOS */}
      {loading && <p className="text-gray-500">Cargando...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && clients.length === 0 && (
        <p className="text-gray-500 text-center">No hay clientes aún</p>
      )}

      {/* LISTA */}
      <div className="space-y-4">
        {clients.map((client) => (
          <div
            key={client.id}
            className="flex justify-between items-center bg-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <div>
              <p className="font-bold text-gray-800">{client.name}</p>
              <p className="text-gray-500 text-sm">{client.phone}</p>
            </div>

            <button
              onClick={() => handleDelete(client.id)}
              className="text-red-500 hover:text-red-700 font-medium"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

    </div>
  </div>
);
};

export default ClientsPage;