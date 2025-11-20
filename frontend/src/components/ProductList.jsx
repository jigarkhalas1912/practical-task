import { useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "../api/productApi";
import { Chip, Button } from "@mui/material";

const ProductsList = ({ refresh }) => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
//   const [selectedCategories, setSelectedCategories] = useState([]);

  const loadProducts = () => {
    fetchProducts({
      page,
      search,
    //   categories: selectedCategories,
    }).then(res => {
      setProducts(res.data.data);
      setPagination(res.data.pagination);
    });
  };
  useEffect(() => {
    loadProducts();
  }, [page, search, refresh]);
  console.log(products)
  return (
    <div>
      <input
        placeholder="Search by product name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ margin: "10px 0", padding: 8, width: "50%" }}
      />

      {/* <CategoryFilter
        selected={selectedCategories}
        onChange={setSelectedCategories}
      /> */}

      <div style={{ marginTop: 20 }}>
        {products.map(p => (
          <div
            key={p._id}
            style={{
              padding: 15,
              border: "1px solid #ddd",
              borderRadius: 6,
              marginBottom: 10,
            }}
          >
            <h3>{p.name}</h3>
            <p>{p.description}</p>

            <div style={{ display: "flex", gap: 5 }}>
              {p.categories.map(c => (
                <Chip key={c._id} label={c.name} />
              ))}
            </div>

            <small>Added on: {new Date(p.createdAt).toLocaleDateString()}</small>

            <div>
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => {
                  deleteProduct(p._id).then(() => loadProducts());
                }}
                style={{ marginTop: 10 }}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={{ marginTop: 20 }}>
        {Array.from({ length: pagination.totalPages || 1 }).map((_, i) => (
          <Button
            key={i}
            variant={page === i + 1 ? "contained" : "outlined"}
            onClick={() => setPage(i + 1)}
            style={{ marginRight: 5 }}
          >
            {i + 1}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ProductsList;
