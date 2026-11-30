//get from a localStorage to fetch user data....



//validate account for protected route
export default AdminOnlyAccount = ({children}) => {
    const API_URL = ( import.meta.env.VITE_API_URL || "http://localhost:5050/api").replace(/\/$/, "");

  const mainAPI = `${API_URL}/auth/admin/validate`;

}
