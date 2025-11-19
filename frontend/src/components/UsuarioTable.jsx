import React, { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { Button } from "@mui/material";

const UsuarioTable = ({ usuarios = [], onEdit, onDelete }) => {
  console.log("Usuarios recibidos en la tabla:", usuarios);
  const columnHelper = createColumnHelper();
  
  const columns = useMemo(
    () => [
      columnHelper.accessor("id", { header: "ID" }),
      columnHelper.accessor("nombre", { header: "Nombre" }),
      columnHelper.accessor("edad", { header: "Edad" }),
      columnHelper.accessor("ingresos", {
        header: "Ingresos",
        cell: (info) => `$${info.getValue().toLocaleString("es-AR")}`,
      }),
      columnHelper.accessor("createdAt", {
        header: "Creado",
        cell: (info) =>
          new Date(info.getValue()).toLocaleDateString("es-AR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
          }),
      }),
      columnHelper.display({
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => onEdit(row.original)}
            >
              Editar
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={() => onDelete(row.original.id)}
              style={{ marginLeft: "0.5rem" }}
            >
              Eliminar
            </Button>
          </>
        ),
      }),
    ],
    [onEdit, onDelete]
  );

  const table = useReactTable({
    data: usuarios,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <table border="1" cellPadding="10" style={{ marginTop: "1rem", width: "100%" }}>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <th key={header.id}>
                {flexRender(header.column.columnDef.header, header.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UsuarioTable;