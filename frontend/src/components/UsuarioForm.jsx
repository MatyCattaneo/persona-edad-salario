import React from "react";
import { useState, useEffect } from "react";
import { TextField, Button } from "@mui/material";

const UsuarioForm = ({ onSubmit, usuarioEdit }) => {
  const [usuario, setUsuario] = useState({ nombre: "", ingresos: "", edad: "" });

  useEffect(() => {
    if (usuarioEdit) setUsuario(usuarioEdit);
  }, [usuarioEdit]);

  const handleChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(usuario);
    // Si no estás editando, limpia el formulario
    if (!usuarioEdit) {
      setUsuario({ nombre: "", ingresos: "", edad: "" });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: "1rem",
        alignItems: "center",
        marginBottom: "1rem",
      }}
    >
      <TextField
        label="Nombre"
        name="nombre"
        value={usuario.nombre}
        onChange={handleChange}
        required
      />
      <TextField
        label="Ingresos"
        name="ingresos"
        type="number"
        value={usuario.ingresos}
        onChange={handleChange}
        required
      />
      <TextField
        label="Edad"
        name="edad"
        type="number"
        value={usuario.edad}
        onChange={handleChange}
        required
      />
      <Button type="submit" variant="contained" color="primary">
        {usuarioEdit ? "Actualizar" : "Crear"}
      </Button>
    </form>
  );
};

export default UsuarioForm;
