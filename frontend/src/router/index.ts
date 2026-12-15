import {createRouter, createWebHistory} from 'vue-router'
import RegisterView from "@/views/RegisterView.vue"
import LoginView from ""

const router = createRouter ({
    routes: [
        {
            //esimene router mida laetakse indexis, vaikeväärtusena
            path: "/",
            redirect: "/users"
        },
        
        {
            path: "/register",
            name: "register",
            component: RegisterView
        }, {
            path: "/login",
            name: "/login",
            component: LoginView
        }
    ],
})