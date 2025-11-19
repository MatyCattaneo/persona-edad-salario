import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import usuarioRoutes from "./src/routes/usuarios.js"
import sequelize from "./src/config/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/usuarios", usuarioRoutes);

sequelize.sync({ alter: true })
  .then(() => {
    console.log("✅ Base de datos sincronizada");
    app.listen(3001, () => console.log("Servidor corriendo en puerto 3001"));
  })
  .catch(err => console.error("❌ Error al sincronizar la base de datos:", err));

app.listen(3001, () => console.log("Servidor corriendo en puerto 3001"));

/*app.use("/saludo", async (req, res) => {
  
    res.send("Hola Mundo!!");
  
});

app.use("/", async (req, res) => {
  
    res.send("Mi servidor!!");
  
});*/