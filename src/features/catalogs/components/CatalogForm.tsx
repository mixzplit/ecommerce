import {
  Box,
  TextField,
  Typography,
/*   Checkbox,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton, */
  Button,
  Stack,
  Autocomplete
} from "@mui/material";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppSelector } from "../../../app/hooks";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(3, "El nombre es obligatorio"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  initialData?: {
    name: string;
    productIds: number[];
  };
  onSubmit: (data: { name: string; productIds: number[] }) => void;
}

export default function CatalogForm({ initialData, onSubmit }: Props) {
  const products = useAppSelector((state) => state.products.items);

  const {
    register,
    handleSubmit,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialData?.name || "",
    },
  });

  const [selected, setSelected] = useState<number[]>(
    initialData?.productIds || []
  );

/*   const toggleProduct = (id: number) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((p) => p !== id)
        : [...prev, id]
    );
  };
 */
  return (
    <Box
      component="form"
      onSubmit={handleSubmit((data) =>
        onSubmit({ ...data, productIds: selected })
      )}
    >
      <TextField
        fullWidth
        label="Nombre del Catálogo"
        margin="normal"
        {...register("name")}
      />

      <Typography variant="subtitle1" sx={{ mt: 2 }}>
        Seleccionar Productos
      </Typography>

{/*       <List dense>
        {products.map((product) => (
          <ListItem disablePadding key={product.id}>
            <ListItemButton onClick={() => toggleProduct(product.id)}>
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={selected.includes(product.id)}
                />
              </ListItemIcon>
              <ListItemText
                primary={product.name}
                secondary={`$${product.price}`}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List> */}

      <Autocomplete
        multiple
        limitTags={4}
        options={products.filter(
            (product) => !selected.includes(product.id)
        )}
        getOptionLabel={(option) =>
          `[${option.id}] ${option.name} - $${option.price}`
        }
        value={products.filter((p) =>
          selected.includes(p.id)
        )}
        onChange={(_, value) => {
          setSelected(value.map((v) => v.id));
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Buscar y seleccionar productos"
            margin="normal"
          />
        )}
      />


      <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
        <Button type="submit" variant="contained" disabled={selected.length === 0}>
          Guardar
        </Button>
      </Stack>
    </Box>
  );
}
