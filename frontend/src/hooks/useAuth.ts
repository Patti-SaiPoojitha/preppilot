import { loginUser, getCurrentUser } from "../services/authService";
import { getToken, removeToken, saveToken } from "../utils/token";

export async function login(email: string, password: string) {
    const response = await loginUser({ email, password });
    saveToken(response.access_token);
    return response;
}

export async function getUser() {
    return await getCurrentUser();
}

export function logout() {
    removeToken();
    window.location.href = "/";
}

export function isAuthenticated() {
    return !!getToken();
}
