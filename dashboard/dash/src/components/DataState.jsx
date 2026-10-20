import { Alert, LinearProgress } from "@mui/material";

const DataState = ({ loading, error }) => {
  if (loading) return <LinearProgress sx={{ mb: 2 }} />;
  if (error)
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    );
  return null;
};

export default DataState;
