import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { fetchCategories, createProduct } from "../api/productApi";
import {
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Chip,
  FormHelperText,
} from "@mui/material";

const ProductForm = ({ onAdded }) => {
  const [categories, setCategories] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    fetchCategories().then((res) => setCategories(res.data.data));
  }, []);

  const onSubmit = async (data) => {
    try {
      await createProduct(data);
      reset({
        name: "",
        description: "",
        quantity: "",
        categories: [],
      });
      onAdded();
      alert("Product added successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error creating product");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ marginBottom: 20 }}>
      {/* PRODUCT NAME */}
      <TextField
        label="Product Name"
        fullWidth
        margin="normal"
        {...register("name", { required: "Product name is required" })}
        error={!!errors.name}
        helperText={errors.name?.message}
      />

      {/* DESCRIPTION */}
      <TextField
        label="Description"
        fullWidth
        margin="normal"
        multiline
        rows={3}
        {...register("description",{ required: "Description is required" })}
        error={!!errors.description}
        helperText={errors.description?.message}
      />

      {/* QUANTITY */}
      <TextField
        label="Quantity"
        type="number"
        fullWidth
        margin="normal"
        {...register("quantity", {
          required: "Quantity is required",
          min: {
            value: 0,
            message: "Quantity cannot be negative",
          },
        })}
        error={!!errors.quantity}
        helperText={errors.quantity?.message}
      />

      {/* CATEGORY SELECT */}
      <FormControl fullWidth margin="normal" error={!!errors.categories}>
        <InputLabel>Categories</InputLabel>
        <Select
          multiple
          defaultValue={[]}
          {...register("categories", {
            required: "Please select at least one category",
          })}
          renderValue={(selected) => (
            <div>
              {selected.map((val) => {
                const category = categories.find((c) => c._id === val);
                return (
                  <Chip
                    key={val}
                    label={category?.name}
                    style={{ marginRight: 5 }}
                  />
                );
              })}
            </div>
          )}
        >
          {categories.map((cat) => (
            <MenuItem key={cat._id} value={cat._id}>
              {cat.name}
            </MenuItem>
          ))}
        </Select>

        {/* Show category error */}
        {errors.categories && (
          <FormHelperText>{errors.categories.message}</FormHelperText>
        )}
      </FormControl>

      {/* SUBMIT BUTTON */}
      <Button variant="contained" color="primary" type="submit">
        Add Product
      </Button>
    </form>
  );
};

export default ProductForm;
