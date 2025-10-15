import AsyncStorage from '@react-native-async-storage/async-storage';
const USERS_KEY = 'users:v1';
const SESSION_KEY = 'session:v1';

type User = { name: string; email: string; password: string; createdAt: number };
type UsersDict = Record<string, User>;

async function loadUsers(): Promise<UsersDict> {
    const raw = await AsyncStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : {};
}

async function saveUsers(users: UsersDict) {
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function addUser(name: string, email: string, password: string) {
    const users = await loadUsers();
    const key = email.trim().toLowerCase();
    if (users[key]) throw new Error('E-mail já cadastrado.');
    users[key] = { name, email: key, password, createdAt: Date.now() };
    await saveUsers(users);
}

export async function listUsers(): Promise<User[]> {
    const users = await loadUsers();
    return Object.values(users);
}

export async function login(email: string, password: string) {
    const users = await loadUsers();
    const key = email.trim().toLowerCase();
    const user = users[key];
    if (!user) return null;
    const ok = password === user.password;
    return ok ? user : null;
}

export async function setSession(email: string) {
    await AsyncStorage.setItem(SESSION_KEY, email.toLowerCase());
}

export async function getSession(): Promise<string | null> {
    return AsyncStorage.getItem(SESSION_KEY);
}

export async function clearSession() {
    await AsyncStorage.removeItem(SESSION_KEY);
}
