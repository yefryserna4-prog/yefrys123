import { useEffect, useState } from "react";
import {
  getAppointments,
  createAppointment,
  deleteAppointment,
} from "../api/appointments.api";

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAppointments();
      setAppointments(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addAppointment = async (appointment) => {
    try {
      const newAppointment = await createAppointment(appointment);
      setAppointments((prev) => [newAppointment, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const removeAppointment = async (id) => {
    try {
      await deleteAppointment(id);
      setAppointments((prev) =>
        prev.filter((a) => a.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return {
    appointments,
    loading,
    error,
    addAppointment,
    removeAppointment,
    refetch: fetchAppointments,
  };
};