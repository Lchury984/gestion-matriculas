import React, { useEffect, useState } from "react";
import api from "../api/client.js";

export default function Materias() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ codigo: "", nombre: "", creditos: 0 });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const { data } = await api.get("/materias");
      setItems(data.data);
    } catch (err) {
      setError("Error al cargar materias");
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function save(e) {
  e.preventDefault();

  const { codigo, nombre, creditos } = form;

  /* Validaciones */

  if (!/^[A-Z0-9]{1,7}$/.test(codigo)) {
    setError("Formato de código incorrecto");
    //setError("Máximo 7 caracteres");
    return;
  }

  if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/.test(nombre)) {
    setError("Nombre Incorrecto");
    return;
  }

  if (!/^\d+$/.test(creditos) || parseInt(creditos) < 1 || parseInt(creditos) > 5) {
    setError("Numero de créditos inválido (1-5)");
    return;
  }

  try {
    if (editing) {
      await api.put(`/materias/${editing}`, form);
    } else {
      await api.post("/materias", form);
    }

    setForm({ codigo: "", nombre: "", creditos: 0 });
    setEditing(null);
    setError("");
    load();
  } catch (err) {
    setError("Error al guardar la materia");
  }
}


  function edit(item) {
    setForm(item);
    setEditing(item.id);
  }

  async function del(id) {
    if (confirm("¿Eliminar esta materia?")) {
      try {
        await api.delete(`/materias/${id}`);
        load();
      } catch {
        setError("Error al eliminar");
      }
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", padding: "32px" }}>
      <div style={{
        width: "100%",
        maxWidth: "900px",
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
                "linear-gradient(135deg, var(--txt), rgba(229, 231, 235, .7))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Gestión de Materias
          </h2>
          <p
            style={{
              margin: "0",
              color: "rgba(229, 231, 235, .6)",
              fontSize: "14px",
            }}
          >
            Crear, editar y administrar información de materias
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
          <input placeholder="Código" value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} required style={inputStyle} />
          <input placeholder="Nombre" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} required style={inputStyle} />
          <input placeholder="Créditos" type="number" value={form.creditos} onChange={e => setForm({ ...form, creditos: Number(e.target.value) })} required style={inputStyle} />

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
            {editing ? "Actualizar Materia" : "Crear Materia"}
          </button>
        </form>

        {/* Tabla */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", color: "var(--txt)" }}>
            <thead>
              <tr style={{ background: "rgba(255,255,255,.06)" }}>
                <th style={thStyle}>Código</th>
                <th style={thStyle}>Nombre</th>
                <th style={thStyle}>Créditos</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map(it => (
                <tr key={it.id} style={{ borderBottom: "1px solid rgba(255,255,255,.08)" }}>
                  <td style={tdStyle}>{it.codigo}</td>
                  <td style={tdStyle}>{it.nombre}</td>
                  <td style={tdStyle}>{it.creditos}</td>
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

const thStyle = { textAlign: "left", padding: "12px", fontWeight: "600", color: "rgba(229,231,235,.8)" };
const tdStyle = { padding: "12px", color: "rgba(229,231,235,.8)" };
const btnSmall = { marginRight: "8px", padding: "6px 12px", borderRadius: "8px", border: "none", background: "linear-gradient(135deg, var(--acc), #0ea5e9)", cursor: "pointer" };
