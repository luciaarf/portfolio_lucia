<script lang="ts" setup>
import { Menu} from 'lucide-vue-next';
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle
} from '@/components/ui/navigation-menu'

import { scrollToSection } from '@/utils/scrolltoSection';
import { Toggle } from '@/components/ui/toggle'
import { onMounted, onUnmounted, ref } from 'vue';

const menuItems = [
  

   {
    label: 'Trabajo',
    href: '#trabajo',
    onClick: () => scrollToSection('#trabajo')
  },

  {
    label: 'Contacto',
    href: '#contacto',
    onClick: () => scrollToSection('#contacto')
  },

   {
    label: 'Sobre mí',
    href: '#sobremi',
    onClick: () => scrollToSection('#sobremi')
  },
]

const videreMenu = ref<boolean>(true)

const handleResize = () => {
  if(window.innerWidth <= 640){
    videreMenu.value =false;
  }else{
    videreMenu.value =true;
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted (() =>{
  window.removeEventListener('resize', handleResize)

})
</script>

<template>
<header class="flex flex-row justify-between items-center p-3 w-full text-[#484f7a] font-bold bg-[#eeefea]">
  <h1 class="text-lg  uppercase ">Lucecicas</h1>
    
    <Button variant="secondary"  >
      <RouterLink to ="/menu">
      <Menu class="text-[#484f7a] size-6"/>
      </RouterLink>
    </Button>
<nav><
 <NavigationMenu>

            <NavigationMenuList class="flex flex-col sm:flex-row">


            <NavigationMenuItem v-for="item in menuItems" :key="item.label">

                <a 
                :href="item.href"
                @click.prevent="item.onClick ? item.onClick() : null"
                >
                <NavigationMenuLink :class="[navigationMenuTriggerStyle(),'rounded-none bg-[#eeefea] text-md text-[#484f7a] transition-colors hover:text-blue-500']"> 
                    {{ item.label }}
                </NavigationMenuLink>
                </a>


            </NavigationMenuItem>

        
            </NavigationMenuList>
        </NavigationMenu>
</nav>

</header>
</template>

<style scoped>

</style>