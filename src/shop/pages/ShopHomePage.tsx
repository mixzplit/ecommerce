import { Grid, Container, Typography } from "@mui/material";
import { useAppSelector } from "../../app/hooks";
import ProductCard from "../components/ProductCard";
import HeroBanner from "../components/HeroBanner";

export default function ShopHomePage() {
  const products = useAppSelector((state) => state.products.items);

  return (
    <>
      <HeroBanner />
      <Container sx={{ py: 6 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold">
          Productos disponibles
        </Typography>

        <Grid container spacing={4}>
          {products.map((product) => (
            <Grid  key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <ProductCard
                product={product}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
