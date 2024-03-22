export type IUser = {
    id?: string
    username?: string
    email: string
    password: string
    fullName: string
    role?: 'admin' | 'user'
    token?: string
}

export type IUserLogin = {
    email: string
    password: string
    role?: 'admin' | 'user'
}

export type IUserRegister = {
    fullName: string
    email: string
    password: string
    role?: 'admin' | 'user'
}

export type AuthContextType = {
    session: IUser | undefined;
    isAuthenticated: boolean;
    saveSession: (session: IUser) => void;
    removeSession: () => void;
}