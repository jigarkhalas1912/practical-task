import { useState } from "react";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import { Button, Dialog, DialogTitle, DialogContent } from "@mui/material";

const ProductsPage = () => {
  const [refresh, setRefresh] = useState(false);
  const [open, setOpen] = useState(false);

  const handleAdded = () => {
    setRefresh(prev => !prev);
    setOpen(false); // close modal after submit
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Product Inventory</h1>

      {/* ADD PRODUCT BUTTON */}
      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpen(true)}
        style={{ marginBottom: 20 }}
      >
        Add Product
      </Button>

      {/* MODAL */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <ProductForm onAdded={handleAdded} />
        </DialogContent>
      </Dialog>

      {/* PRODUCT LIST */}
      <ProductList refresh={refresh} />
    </div>
  );
};

export default ProductsPage;
