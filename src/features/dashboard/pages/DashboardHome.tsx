import { Card, CardContent, Typography, Grid } from "@mui/material";
import { useAppSelector } from "../../../app/hooks";

export default function DashboardHome() {
  const products = useAppSelector(state => state.products.items);

  return (
    <Grid container spacing={2}>
      <Grid size={4}>
        <Card>
          <CardContent>
            <Typography variant="h6">Productos</Typography>
            <Typography variant="h4">{products.length}</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
