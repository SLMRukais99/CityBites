export function login(token) {
  localStorage.setItem('admin_token', token);
}
export function logout() {
  localStorage.removeItem('admin_token');
}
export function getToken() {
  return localStorage.getItem('admin_token');
}
export function isAuthenticated() {
  return !!getToken();
}