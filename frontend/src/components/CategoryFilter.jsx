import { useEffect, useState } from "react";
import { fetchCategories } from "../api/productApi";
import { MenuItem, Select, Chip, InputLabel, FormControl } from "@mui/material";

const CategoryFilter = ({ selected, onChange }) => {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    fetchCategories().then(res => setCats(res.data.data));
  }, []);

  return (
    <FormControl fullWidth>
      <InputLabel>Filter by Categories</InputLabel>
      <Select
        multiple
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        renderValue={(selected) => (
          <div style={{ display: "flex", gap: 5 }}>
            {selected.map(val => {
              const category = cats.find(c => c._id === val);
              return <Chip label={category?.name} key={val} />;
            })}
          </div>
        )}
      >
        {cats.map(cat => (
          <MenuItem key={cat._id} value={cat._id}>
            {cat.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default CategoryFilter;
