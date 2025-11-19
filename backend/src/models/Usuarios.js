import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Usuario = sequelize.define("Usuario", {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    edad: {
        type: DataTypes.INTEGER,
        validate: {min: 0}
    },
    ingresos: {
        type: DataTypes.DOUBLE,
        validate: {min: 0}
    }
});

export default Usuario;