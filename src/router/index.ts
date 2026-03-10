import { createRouter, createWebHashHistory } from "vue-router";
import Home from "@/pages/home/Home.vue";
import ProyectosGaleria from "@/pages/trabajo/ProyectosGaleria.vue";
import ProyectoDetalle from "@/pages/trabajo/ProyectoDetalle.vue";
import Contacto from "@/pages/contacto/Contacto.vue";
import Sobremi from "@/pages/sobremi/Sobremi.vue";
import Stickers from "@/pages/stickers/Stickers.vue";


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
      
      children: [
        {
          path: '', 
          name: 'trabajo',
          component: ProyectosGaleria
        },
        {
          path: 'detalle/:id', 
          name: 'proyecto-detalle',
          component: ProyectoDetalle
        }
      ]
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
      path: '/stickers',
      name: 'stickers',
      component: Stickers
    },

    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})