 import type {IUser, IUserLogin, IUserRegister} from "@/types/user";
import {defineStore} from "pinia";
import {ref} from 'vue';
import {useCookies} from "vue3-cookies";

const authSessionKey = '__YUM_VUE_AUTH__'

const {cookies} = useCookies();

const fakeUser: IUser = {
    id: '1',
    fullName: 'coderthemes',
    username: 'useryum',
    email: 'user@coderthemes.com',
    password: 'password',
    role: 'admin',
    token: authSessionKey
}
export const useAuthStore = defineStore('auth-store', () => {

    const session = ref(cookies.get(authSessionKey) ?? undefined)

    const saveSession = (user: IUser) => {
        cookies.set(authSessionKey, JSON.stringify(user))
        session.value = JSON.stringify(user)
    }

    const removeSession = () => {
        if (session.value) {
            cookies.remove(authSessionKey)
            session.value = JSON.stringify(undefined)
        }
    }

    const isAuthenticated = () => cookies.isKey(authSessionKey)

    const handleLogin = (user: IUserLogin) => {
        if (user.role === 'admin') {
            if (user.email == fakeUser.email && user.password == fakeUser.password) {
                saveSession(fakeUser)
                return isAuthenticated()
            }
        }
        if (user.role === 'user') {
            if (user.email == fakeUser.email && user.password == fakeUser.password) {
                saveSession(fakeUser)
                return isAuthenticated()
            }
        }
        return false
    }

    const handleRegister = (user: IUserRegister) => {
        if (user.role === 'admin') {
            if (user.fullName != '' && user.email != '' && user.password != '') {
                saveSession(user)
                return isAuthenticated()
            }
        }
        if (user.role === 'user') {
            if (user.fullName != '' && user.email != '' && user.password != '') {
                saveSession(user)
                return isAuthenticated()
            }
        }
        return false
    }


    const handleLogout = () => {
        removeSession()
    }

    return {
        session, isAuthenticated, saveSession, removeSession, handleLogin, handleRegister, handleLogout
    }
})
