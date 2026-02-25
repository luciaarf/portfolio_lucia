import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/pages/home/Home.vue";
import Trabajo from "@/pages/trabajo/Trabajo.vue";
import Contacto from "@/pages/contacto/Contacto.vue";
import Sobremi from "@/pages/sobremi/Sobremi.vue";
import Menu from "@/pages/menu/Menu.vue";

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/trabajo',
      name: 'trabajo',
      component: Trabajo
    },
    {
      path: '/contacto',
      name: 'contacto',
      component: Contacto
    },
    {
      path: '/sobremi',
      name: 'sobremi',
      component: Sobremi
    },
    {
      path: '/menu',
      name: 'menu',
      component: Menu
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})