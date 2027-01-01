import { useGetMeQuery, useLogoutMutation } from "../services/authApi.js";

const Dashboard = () => {
  // ProtectedRoute pehle hi user la chuka hai, ye cache se milta hai
  const { data } = useGetMeQuery();
  // logout ke baad getMe dobara chalta hai, 401 pe ProtectedRoute login pe bhejta hai
  const [logout, { isLoading }] = useLogoutMutation();

  return (
    <div>
      <h2>Welcome, {data.user.name}</h2>
      <p>{data.user.email}</p>
      <button
        type="button"
        className="login-btn"
        onClick={() => logout()}
        disabled={isLoading}
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
