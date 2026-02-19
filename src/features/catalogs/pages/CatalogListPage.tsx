import {
  Box,
  Button,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import {
  addCatalog,
  deleteCatalog,
  updateCatalog
} from "../catalogSlice";
import BaseDialog from "../../../components/ui/BaseDialog";
import CatalogForm from "../components/CatalogForm";
import type { Catalog } from "../types";

export default function CatalogListPage() {
  const catalogs = useAppSelector(
    (state) => state.catalogs.items
  );

  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Catalog | null>(null);
  const [search, setSearch] = useState("");

  const columns: GridColDef<Catalog>[] = [
    { field: "id", headerName: "ID", width: 90 },
    { field: "name", headerName: "Nombre", flex: 1 },
    {
      field: "productCount",
      headerName: "Cantidad Productos",
      width: 200,
      /* flex: 1, */
      /*valueGetter: (_value, row) =>
        row.productIds.length, */
      renderCell: (params) => (
          <Chip
            label={`${params.row.productIds.length} productos`}
            size="small"
            variant="outlined"
            sx={{
              borderColor: "#1976d2",
              color: "#1976d2",
            }}
          />
      ),
    },
    {
      field: "actions",
      headerName: "Acciones",
      width: 150,
      renderCell: (params) => (
        <>
          <Button
            onClick={() => setEditing(params.row)}
          >
            Editar
          </Button>

          <Button
            color="error"
            onClick={() =>
              dispatch(deleteCatalog(params.row.id))
            }
          >
            Eliminar
          </Button>
        </>
      ),
    },
  ];

  const filteredCatalogs = catalogs.filter((catalog) =>
    catalog.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        mb={3}
      >
        <Typography variant="h5">
          Catálogos
        </Typography>

        <Button
          variant="contained"
          onClick={() => setOpen(true)}
        >
          Nuevo Catálogo
        </Button>
      </Stack>

      {/* Busqueda en Datagrid */}
      <TextField
        size="small"
        label="Buscar catálogo"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 2, maxWidth: 300 }}
      />


      <Box sx={{ height: 500, width: "100%" /* minWidth: 0 */ }}>
        <DataGrid
          rows={filteredCatalogs}
          columns={columns}
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: {
              paginationModel: {pageSize: 5, page: 0},
            }
          }}
        />
      </Box>

      <BaseDialog
        open={open || !!editing}
        title={editing ? "Editar Catálogo" : "Nuevo Catálogo"}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
      >
        <CatalogForm
          initialData={
                editing
                  ? {
                      name: editing.name,
                      productIds: editing.productIds,
                    }
                  : undefined
              }
              onSubmit={(data) => {
                if (editing) {
                  dispatch(
                    updateCatalog({
                      id: editing.id,
                      ...data,
                    })
                  );
                } else {
                  dispatch(
                    addCatalog({
                      id: Date.now(),
                      ...data,
                    })
                  );
                }

                setOpen(false);
                setEditing(null);
              }}
        />
      </BaseDialog>
    </Box>
  );
}
