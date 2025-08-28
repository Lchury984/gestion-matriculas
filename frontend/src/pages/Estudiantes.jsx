import React, { useEffect, useState } from "react";
import api from "../api/client.js";

export default function Estudiantes() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    cedula: "",
    nombres: "",
    apellidos: "",
    email: "",
    telefono: "",
  });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const { data } = await api.get("/estudiantes");
      setItems(data.data);
    } catch (err) {
      setError("Error al cargar los estudiantes");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e) {
  e.preventDefault();

  const { cedula, nombres, apellidos, email, telefono } = form;

  /* Validaciones */

  if (!/^\d{10}$/.test(cedula)) {
    setError("La cédula debe tener 10 dígitos numéricos");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("Correo electrónico inválido");
    return;
  }

  if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/.test(nombres)) {
    setError("Los nombres solo pueden contener letras y espacios");
    return;
  }
  if (!/^[A-Za-zÁÉÍÓÚáéíóúñÑ ]+$/.test(apellidos)) {
    setError("Los apellidos solo pueden contener letras y espacios");
    return;
  }

  if (!/^09\d{8}$/.test(telefono)) {
    setError("El teléfono debe tener 10 dígitos y comenzar con '09'");
    return;
  }


  try {
    if (editing) {
      await api.put(`/estudiantes/${editing}`, form);
    } else {
      await api.post("/estudiantes", form);
    }

    setForm({ cedula: "", nombres: "", apellidos: "", email: "", telefono: ""});
    setEditing(null);
    setError("");
    load();
  } catch (err) {
    setError("Error al guardar el estudiante");
  }
}


  function edit(item) {
    setForm(item);
    setEditing(item.id);
  }

  async function del(id) {
    if (confirm("¿Eliminar este estudiante?")) {
      try {
        await api.delete(`/estudiantes/${id}`);
        load();
      } catch (err) {
        setError("Error al eliminar estudiante");
      }
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "32px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1000px",
          background:
            "linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.03))",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: "20px",
          padding: "32px",
          boxShadow: "0 20px 60px rgba(0,0,0,.4), 0 0 0 1px rgba(255,255,255,.05)",
        }}
      >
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
            Gestión de Estudiantes
          </h2>
          <p
            style={{
              margin: "0",
              color: "rgba(229, 231, 235, .6)",
              fontSize: "14px",
            }}
          >
            Crear, editar y administrar información estudiantil
          </p>
        </div>

        {/* Error global */}
        {error && (
          <div
            style={{
              marginBottom: "16px",
              padding: "12px",
              borderRadius: "8px",
              background: "rgba(239, 68, 68, .1)",
              border: "1px solid rgba(239, 68, 68, .2)",
              color: "#fecaca",
              fontSize: "14px",
            }}
          >
            {error}
          </div>
        )}

        {/* Formulario */}
        <form
          onSubmit={save}
          style={{
            display: "grid",
            gap: "16px",
            marginBottom: "32px",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          }}
        >
          {[
            { name: "cedula", label: "Cédula", type: "text" },
            { name: "nombres", label: "Nombres", type: "text" },
            { name: "apellidos", label: "Apellidos", type: "text" },
            { name: "email", label: "Correo electrónico", type: "email" },
            { name: "telefono", label: "Teléfono", type: "text" },
          ].map((field) => (
            <div key={field.name}>
              <label
                style={{
                  display: "block",
                  fontSize: "14px",
                  fontWeight: "500",
                  marginBottom: "6px",
                  color: "rgba(229, 231, 235, .8)",
                }}
              >
                {field.label}
              </label>
              <input
                value={form[field.name]}
                onChange={(e) =>
                  setForm({ ...form, [field.name]: e.target.value })
                }
                type={field.type}
                required={field.name !== "telefono"}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,.12)",
                  background: "rgba(255,255,255,.03)",
                  color: "var(--txt)",
                  fontSize: "14px",
                  transition: "all 0.2s ease",
                }}
                onFocus={(e) => {
                  e.target.style.border = "1px solid var(--acc)";
                  e.target.style.background = "rgba(255,255,255,.06)";
                }}
                onBlur={(e) => {
                  e.target.style.border = "1px solid rgba(255,255,255,.12)";
                  e.target.style.background = "rgba(255,255,255,.03)";
                }}
              />
            </div>
          ))}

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
            {editing ? "Actualizar Estudiante" : "Crear Estudiante"}
          </button>
        </form>

        {/* Tabla */}
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "var(--txt)",
              fontSize: "14px",
            }}
          >
            <thead>
              <tr style={{ background: "rgba(255,255,255,.06)" }}>
                <th style={thStyle}>Cédula</th>
                <th style={thStyle}>Nombres</th>
                <th style={thStyle}>Apellidos</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Teléfono</th>
                <th style={thStyle}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr
                  key={it.id}
                  style={{
                    borderBottom: "1px solid rgba(255,255,255,.08)",
                  }}
                >
                  <td style={tdStyle}>{it.cedula}</td>
                  <td style={tdStyle}>{it.nombres}</td>
                  <td style={tdStyle}>{it.apellidos}</td>
                  <td style={tdStyle}>{it.email}</td>
                  <td style={tdStyle}>{it.telefono}</td>
                  <td style={tdStyle}>
                    <button
                      style={actionBtn}
                      onClick={() => edit(it)}
                    >
                      Editar
                    </button>
                    <button
                      style={{ ...actionBtn, background: "#dc2626", color: "#fff" }}
                      onClick={() => del(it.id)}
                    >
                      Eliminar
                    </button>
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

const thStyle = {
  textAlign: "left",
  padding: "12px",
  fontWeight: "600",
  color: "rgba(229, 231, 235, .8)",
};

const tdStyle = {
  padding: "12px",
  color: "rgba(229, 231, 235, .8)",
};

const actionBtn = {
  marginRight: "8px",
  padding: "6px 12px",
  borderRadius: "8px",
  border: "none",
  background: "linear-gradient(135deg, var(--acc), #0ea5e9)",
  color: "#001018",
  fontSize: "13px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.2s ease",
};
