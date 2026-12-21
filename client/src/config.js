// The address of our backend server.
// On the real website it comes from VITE_API_URL.
// On our own computer it is localhost.
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// If the server says the login is not valid any more (status 401),
// forget the saved login and send the student to the login page.
// It returns true when everything is fine.
export function checkLogin(res) {
  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login?expired=1";
    return false;
  }
  return true;
}
