import {
  Card,
  /* CardContent, */
  CardMedia,
  Typography,
  Button,
  Box,
  Chip
} from "@mui/material";
import { useAppDispatch } from "../../app/hooks";
import { addToCart, toggleCart } from "../../features/cart/cartSlice";
import type { Product } from "../../features/products/types";

type Props = {
  product: Product
};

export default function ProductCard({ product }: Props) {

  const dispatch = useAppDispatch();
  const hasDiscount = (product.discountPercentage ?? 0) > 0; //product.discountPercentage && product.discountPercentage > 0;
  const finalPrice = hasDiscount
    ? product.price * (1 - product.discountPercentage! / 100)
    : product.price;

  console.log(product);

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 3,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease",
        "&:hover": {
          transform: "translateY(-6px)"
        }
      }}
    >
      <Box position="relative">
        {hasDiscount && (
          <Chip
            label={`${product.discountPercentage}% OFF`}
            color="secondary"
            sx={{
              position: "absolute",
              top: 16,
              left: 16,
              fontWeight: "bold",
              zIndex: 2
            }}
          />
        )}

        <CardMedia
          component="img"
          height="180"
          image={product.image || "https://via.placeholder.com/300"}
          alt={product.name}
        />
      </Box>


{/*       <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>
          {product.name}
        </Typography>

        <Typography variant="h5" color="primary" fontWeight="bold">
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent> */}

      <Box sx={{ flexGrow: 1, p: 2 }}>
        <Typography variant="h6" gutterBottom>
          {product.name}
        </Typography>

        {hasDiscount ? (
          <>
            <Typography
              variant="body2"
              sx={{ textDecoration: "line-through", color: "text.secondary" }}
            >
              ${product.price.toFixed(2)}
            </Typography>

            <Typography variant="h5" color="error" fontWeight="bold">
              ${finalPrice.toFixed(2)}
            </Typography>
          </>
        ) : (
          <Typography variant="h5" color="primary" fontWeight="bold">
            ${product.price.toFixed(2)}
          </Typography>
        )}
      </Box>



      <Box p={2}>
        <Button variant="contained" fullWidth
            onClick={() => {
              dispatch(addToCart(product));
              dispatch(toggleCart(true));
            }}
        >
          Agregar al carrito
        </Button>
      </Box>
    </Card>
  );
}
