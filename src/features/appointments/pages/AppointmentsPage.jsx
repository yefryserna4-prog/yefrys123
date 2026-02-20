import { useState } from "react";
import { useAppointments } from "../hooks/useAppointments";
import { useClients } from "../../clients/hooks/useClients";
import { useServices } from "../../services/hooks/useServices";

const AppointmentsPage = () => {
  const {
    appointments,
    loading,
    error,
    addAppointment,
    removeAppointment,
  } = useAppointments();

  const { clients } = useClients();
  const { services } = useServices();

  const [form, setForm] = useState({
    client_id: "",
    service_id: "",
    date_time: "",
    notes: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.client_id || !form.service_id || !form.date_time) {
      alert("Todos los campos son obligatorios");
      return;
    }

    await addAppointment({
      client_id: form.client_id,
      service_id: form.service_id,
      date_time: form.date_time,
      notes: form.notes || null,
      status: "scheduled",
    });

    setForm({
      client_id: "",
      service_id: "",
      date_time: "",
      notes: "",
    });
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar esta cita?"
    );
    if (!confirmDelete) return;

    await removeAppointment(id);
  };

  return (
    <div>
      <h1>Citas</h1>

      
      <form onSubmit={handleSubmit}>
        <select
          value={form.client_id}
          onChange={(e) =>
            setForm({ ...form, client_id: e.target.value })
          }
        >
          <option value="">Seleccionar cliente</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>

        <select
          value={form.service_id}
          onChange={(e) =>
            setForm({ ...form, service_id: e.target.value })
          }
        >
          <option value="">Seleccionar servicio</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={form.date_time}
          onChange={(e) =>
            setForm({ ...form, date_time: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Notas (opcional)"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
        />

        <button type="submit">Crear cita</button>
      </form>

      <hr />

      
      {loading && <p>Cargando citas...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!loading && appointments.length === 0 && (
        <p>No hay citas aún</p>
      )}

      
      <ul>
        {appointments.map((appointment) => (
          <li key={appointment.id}>
            <strong>{appointment.clients?.name}</strong> -{" "}
            {appointment.services?.name} -{" "}
            {new Date(appointment.date_time).toLocaleString()}
            <button onClick={() => handleDelete(appointment.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AppointmentsPage;