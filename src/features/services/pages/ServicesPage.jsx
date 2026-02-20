import { useState } from "react";
import { useServices } from "../hooks/useServices";

const ServicesPage = () => {
  const {
    services,
    loading,
    error,
    addService,
    removeService,
    editService,
  } = useServices();

  const [form, setForm] = useState({
    name: "",
    duration_minutes: "",
    price_cents: "",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.duration_minutes || !form.price_cents) {
      alert("Nombre, duración y precio son obligatorios");
      return;
    }

    await addService({
      name: form.name,
      duration_minutes: Number(form.duration_minutes),
      price_cents: Number(form.price_cents),
      description: form.description || null,
      is_active: true,
    });

    setForm({
      name: "",
      duration_minutes: "",
      price_cents: "",
      description: "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar este servicio?"
    );
    if (!confirmDelete) return;

    await removeService(id);
  };

 
  const handleToggle = async (service) => {
  const previousState = service.is_active;

  try {
    await editService(service.id, {
      is_active: !previousState,
    });
  } catch (err) {
    alert("Error al actualizar el estado");
  }
};

  return (
    <div>
      <h1>Servicios</h1>

     
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Duración (min)"
          value={form.duration_minutes}
          onChange={(e) =>
            setForm({ ...form, duration_minutes: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Precio (centavos)"
          value={form.price_cents}
          onChange={(e) =>
            setForm({ ...form, price_cents: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Descripción (opcional)"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <button type="submit">Crear servicio</button>
      </form>

      <hr />

      
      {loading && <p>Cargando servicios...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && services.length === 0 && (
        <p>No hay servicios aún</p>
      )}

     
      <ul>
  {services
    .filter((service) => service) // 🔥 elimina undefined
    .map((service) => (
      <li key={service.id}>
        <strong>{service.name}</strong> - {service.duration_minutes} min - $
        {(service.price_cents / 100).toFixed(2)}{" "}
        {service.is_active ? "✅ Activo" : "❌ Inactivo"}

        <button onClick={() => handleToggle(service)}>
          {service.is_active ? "Desactivar" : "Activar"}
        </button>

        <button onClick={() => handleDelete(service.id)}>
          Eliminar
        </button>
      </li>
    ))}
</ul>
    </div>
  );
};

export default ServicesPage;