import { Box, Button, Typography, Stack } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { deleteProduct, addProduct, updateProduct } from "../productSlice";
import type { Product } from "../types";
import ProductForm from "../components/ProductForm";
import BaseDialog  from "../../../components/ui/BaseDialog";

export default function ProductListPage() {
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.items);
  const [open, setOpen] = useState(false);

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "name", headerName: "Nombre", flex: 1, editable: true },
    { field: "price", headerName: "Precio", width: 150, editable: true, type: "number" },
    {
      field: "actions",
      headerName: "Acciones",
      width: 150,
      renderCell: (params) => (
        <Button
          color="error"
          onClick={() => dispatch(deleteProduct(params.row.id))}
        >
          Eliminar
        </Button>
      ),
    },
  ];

  const handleCreate = (data: Omit<Product, "id">) => {
    dispatch(
      addProduct({
        id: Date.now(),
        ...data,
      })
    );
    setOpen(false);
  };

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h5">Listado de Productos</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Nuevo Producto
        </Button>
      </Stack>

      <Box sx={{ height: 400 }}>
        <DataGrid
          rows={products}
          columns={columns}
          editMode="row"
          processRowUpdate={(newRow) => {
            dispatch(updateProduct(newRow));
            return newRow;
          }}
          pageSizeOptions={[5, 10]}
        />
      </Box>

{/*       <Dialog open={open} onClose={() => setOpen(false)}>
        <ProductForm onSubmit={handleCreate} />
      </Dialog> */}

      <BaseDialog
        open={open}
        title="Nuevo Producto"
        onClose={() => setOpen(false)}
      >
        <ProductForm onSubmit={handleCreate} />
      </BaseDialog>

    </Box>
  );
}
