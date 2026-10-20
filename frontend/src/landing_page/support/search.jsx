import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";

function SearchBox({ placeholder = "Eg: how do I add funds?", onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
    else console.log("Searching for:", query);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2.5 }}>
      <TextField
        fullWidth
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        slotProps={{
          htmlInput: { "aria-label": "Search support" },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          backgroundColor: "#fff",
          borderRadius: 1,
          "& fieldset": { border: "none" },
        }}
      />
    </Box>
  );
}

export default SearchBox;
