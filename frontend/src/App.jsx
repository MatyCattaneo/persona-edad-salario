import React from "react";
import { useEffect, useState } from "react";
import UsuarioForm from "./components/UsuarioForm";
import UsuarioTable from "./components/UsuarioTable";
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
} from "./services/UsuarioService";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEdit, setUsuarioEdit] = useState(null);

const cargarUsuarios = async () => {
  try {
    const data = await getUsuarios(); // usa axios internamente
    setUsuarios(data);
  } catch (err) {
    console.error("Error al cargar usuarios:", err);
  }
};

  useEffect(() => {
    cargarUsuarios();
  });

  const handleSubmit = async (usuario) => {
    if (usuarioEdit) {
      await updateUsuario(usuarioEdit.id, usuario);
      setUsuarioEdit(null);
    } else {
      await createUsuario(usuario);
    }
    cargarUsuarios();
  };

  const handleEdit = (usuario) => {
    setUsuarioEdit(usuario);
  };

  const handleDelete = async (id) => {
    await deleteUsuario(id);
    cargarUsuarios();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Gestión de Usuarios</h1>
      <UsuarioForm onSubmit={handleSubmit} usuarioEdit={usuarioEdit} />
      <UsuarioTable usuarios={usuarios} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default App;