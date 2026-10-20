import { useEffect, useState } from "react";
import api from "./api";

export default function useApi(path) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api
      .get(path)
      .then((res) => !cancelled && setData(res.data))
      .catch(
        () =>
          !cancelled &&
          setError("Could not load data. Is the backend running on port 3002?"),
      )
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [path]);

  return { data, loading, error };
}
