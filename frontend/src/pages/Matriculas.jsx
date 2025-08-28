import React, { useEffect, useState } from "react";
import api from "../api/client.js";

export default function Matriculas() {
  const [items, setItems] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ estudiante: "", materia: "", periodo: "2025A", estado: "activa" });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const [st, sb, en] = await Promise.all([
        api.get("/estudiantes"),
        api.get("/materias"),
        api.get("/matriculas")
      ]);
      setStudents(st.data.data);
      setSubjects(sb.data.data);
      setItems(en.data.data);
    } catch {
      setError("Error al cargar datos");
    }
  }
  useEffect(() => { load(); }, []);

  async function save(e) {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/matriculas/${editing}`, form);
      } else {
        await api.post("/matriculas", form);
      }
      setForm({ estudiante: "", materia: "", periodo: "2025A", estado: "activa" });
      setEditing(null);
      setError("");
      load();
    } catch {
      setError("Estudiante ya matriculado en esta materia");
    }
  }

  function edit(item) {
    setForm({ estudiante: item.estudiante.id, materia: item.materia.id, periodo: item.periodo, estado: item.estado });
    setEditing(item.id);
  }

  async function del(id) {
    if (confirm("¿Eliminar esta matrícula?")) {
      try {
        await api.delete(`/matriculas/${id}`);
        load();
      } catch {
        setError("Error al eliminar matrícula");
      }
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", padding: "32px" }}>
      <div style={{
        width: "100%",
        maxWidth: "1100px",
        background: "linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03))",
        border: "1px solid rgba(255,255,255,.12)",
        borderRadius: "20px",
        padding: "32px",
        boxShadow: "0 20px 60px rgba(0,0,0,.4), 0 0 0 1px rgba(255,255,255,.05)",
      }}>
        
        {/* Encabezado */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h2
            style={{
              margin: "0 0 8px",
              fontSize: "24px",
              fontWeight: "600",
              background:
                "linear-gradient(135deg, var(--txt), rgba(229, 235, 235, 0.7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Gestión de Matrículas
          </h2>
          <p
            style={{
              margin: "0",
              color: "rgba(229, 231, 235, .6)",
              fontSize: "14px",
            }}
          >
            Crear, editar y administrar información de matrículas
          </p>
        </div>

        {error && <div style={{
          marginBottom: "16px",
          padding: "12px",
          borderRadius: "8px",
          background: "rgba(239, 68, 68, .1)",
          border: "1px solid rgba(239, 68, 68, .2)",
          color: "#fecaca"
        }}>{error}</div>}

        {/* Formulario */}
        <form onSubmit={save} style={{
          display: "grid",
          gap: "16px",
          marginBottom: "32px",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
        }}>
          {/* Estudiante */}
          <select
            value={form.estudiante}
            onChange={e => setForm({ ...form, estudiante: e.target.value })}
            required
            style={inputStyle}
          >
            <option value="" style={{ color: "var(--txt)" }}>-- Estudiante --</option>
            {students.map(s => (
              <option key={s.id} value={s.id} style={{ color: "black" }}>
                {s.nombres} {s.apellidos}
              </option>
            ))}
          </select>

          {/* Materia */}
          <select
            value={form.materia}
            onChange={e => setForm({ ...form, materia: e.target.value })}
            required
            style={inputStyle}
          >
            <option value="" style={{ color: "var(--txt)" }}>-- Materia --</option>
            {subjects.map(s => (
              <option key={s.id} value={s.id} style={{ color: "black" }}>
                {s.codigo} - {s.nombre}
              </option>
            ))}
          </select>

          <input placeholder="Periodo" value={form.periodo} onChange={e => setForm({ ...form, periodo: e.target.value })} required style={inputStyle} />

          <select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })} style={inputStyle}>
            <option value="activa">Activa</option>
            <option value="retirada">Retirada</option>
          </select>

          <button
            type="submit"
            style={{
              gridColumn: "1 / -1",
              padding: "14px",
              fontSize: "15px",
              fontWeight: "600",
              borderRadius: "12px",
              background:
                "linear-gradient(135deg, var(--acc), #0ea5e9)",
              border: "none",
              color: "#001018",
              cursor: "pointer",
              transition: "all 0.2s ease",
              boxShadow: "0 4px 20px rgba(56, 189, 248, .3)",
            }}
          >
            {editing ? "Actualizar Matrícula" : "Crear Matrícula"}
          </button>
        </form>

        {/* Tabla */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--txt)" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,.06)" }}>
                <th style={thStyle}>Estudiante</th>
                <th style={thStyle}>Materia</th>
                <th style={thStyle}>Periodo</th>
                <th style={thStyle}>Estado</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id} style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}>
                  <td style={tdStyle}>{it.estudiante?.nombres} {it.estudiante?.apellidos}</td>
                  <td style={tdStyle}>{it.materia?.codigo} - {it.materia?.nombre}</td>
                  <td style={tdStyle}>{it.periodo}</td>
                  <td style={tdStyle}>{it.estado}</td>
                  <td style={tdStyle}>
                    <button style={btnSmall} onClick={() => edit(it)}>Editar</button>
                    <button style={{ ...btnSmall, background: "#dc2626", color: "#fff" }} onClick={() => del(it.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,.12)",
  background: "rgba(255,255,255,.03)",

  color: "var(--txt)"
};

const btnMain = {
  gridColumn: "1 / -1",
  padding: "14px",
  borderRadius: "12px",
  background: "linear-gradient(135deg, var(--acc), #0ea5e9)",
  border: "none",
  fontWeight: "600",
  cursor: "pointer"
};

const thStyle = { textAlign: "left", padding: "12px", fontWeight: "600", color: "rgba(229, 235, 231, 0.8)" };
const tdStyle = { padding: "12px", color: "rgba(230, 235, 229, 0.8)" };
const btnSmall = { marginRight: "8px", padding: "6px 12px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg, var(--acc), #0ea5e9)", cursor: "pointer" };
