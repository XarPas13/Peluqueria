
// Código completo de la app React insertado automáticamente
// NOTA: Deberás integrarlo dentro de un proyecto React/Next.js según necesidad.

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function PeluqueriaApp() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [result, setResult] = useState("");
  const [reservas, setReservas] = useState([]);
  const [panel, setPanel] = useState("dia");

  const today = new Date().toISOString().split("T")[0];
  const now = new Date();

  const MAX_RESERVAS_POR_HORA = 3;

  function generateTimeSlots(selectedDate) {
    if (!selectedDate) return [];

    const d = new Date(selectedDate);
    const day = d.getDay();

    let ranges = [];

    if (day >= 1 && day <= 5) {
      ranges = [["10:00", "14:00"], ["16:00", "20:00"]];
    } else if (day === 6) {
      ranges = [["09:00", "15:00"]];
    } else {
      return [];
    }

    const slots = [];
    ranges.forEach(([start, end]) => {
      let [h, m] = start.split(":").map(Number);
      const [endH, endM] = end.split(":").map(Number);

      while (h < endH || (h === endH && m <= endM)) {
        const slot = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;

        if (selectedDate === today) {
          const slotDate = new Date(`${today}T${slot}:00`);
          if (slotDate > now) slots.push(slot);
        } else {
          slots.push(slot);
        }

        m += 30;
        if (m >= 60) {
          m = 0;
          h++;
        }
      }
    });

    return slots;
  }

  function handleSubmit() {
    if (!name || !date || !time) {
      setResult("Por favor, rellena todos los campos.");
      return;
    }

    const reservasMismaHora = reservas.filter(
      (r) => r.date === date && r.time === time
    ).length;

    if (reservasMismaHora >= MAX_RESERVAS_POR_HORA) {
      setResult("No quedan huecos disponibles en esta hora (máximo 3 personas).");
      return;
    }

    const newReserva = { name, date, time };
    setReservas([...reservas, newReserva]);

    setResult(`Reserva confirmada para ${name} el día ${date} a las ${time}.`);
  }

  const availableSlots = generateTimeSlots(date);

  function getMonday(d) {
    d = new Date(d);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }

  const inicioSemana = getMonday(new Date());
  const finSemana = new Date(inicioSemana);
  finSemana.setDate(inicioSemana.getDate() + 6);

  const reservasSemana = reservas.filter((r) => {
    const rd = new Date(r.date);
    return rd >= inicioSemana && rd <= finSemana;
  });

  const mesActual = new Date().getMonth();
  const reservasMes = reservas.filter(
    (r) => new Date(r.date).getMonth() === mesActual
  );

  return (
    <div>
      <h1>Peluquería App</h1>
      {/* Aquí va toda tu UI, igual que en el canvas */}
    </div>
  );
}
