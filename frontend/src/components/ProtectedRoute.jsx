import { Navigate, Outlet } from "react-router";
import { useGetMeQuery } from "../services/authApi.js";

const ProtectedRoute = () => {
  const { data, isError, isFetching } = useGetMeQuery();

  // isFetching: login ke turant baad wapas login pe jane se bachata hai
  if (isFetching) return <p>Loading...</p>;
  if (isError || !data) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
