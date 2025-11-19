import Usuario from "../models/Usuarios";

export const getUsuarios = async (req, res) => {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
};

export const createUsuario = async(req, res) => {
    const usuario = await Usuario.create(req.body);
    res.json(usuario);
};

export const updateUsuario = async(req, res) => {
    const { id } = req.params;
    await Usuario.update(req.body, { where: { id } });
    res.json({mensaje: "Usuario actualizado"});
};

export const deleteUsuario = async(req, res) => {
    const { id } = req.params;
    await Usuario.destroy( { where: { id } });
    res.json({mensaje: "Usuario eliminado"});
};