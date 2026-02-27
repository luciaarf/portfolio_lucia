<script lang="ts" setup>
import { Menu} from 'lucide-vue-next';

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
    label: 'WORK',
    routeName: 'trabajo',
    onClick: () => scrollToSection('#trabajo')
  },

  {
    label: 'CONTACT',
    routeName: 'contacto',
    onClick: () => scrollToSection('#contacto')
  },

   {
    label: 'ABOUT ME',
    routeName: 'sobremi',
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
  <header class="flex flex-wrap justify-between items-center p-3 w-full text-[#484f7a] font-bold bg-[#eeefea]">
    <RouterLink :to="{ name: 'home' }" class="hover:opacity-80 transition-opacity">
      <h1 class="text-2xl ">Lucecicas</h1>
    </RouterLink>
    
    <Toggle class="sm:hidden" @click="videreMenu = !videreMenu">
      <Menu />
    </Toggle>

    <nav v-if="videreMenu" 
         class="w-full sm:w-auto flex flex-col sm:flex-row items-center mt-4 sm:mt-0">
      
      <NavigationMenu>
        <NavigationMenuList class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          
          <NavigationMenuItem v-for="item in menuItems" :key="item.label">
            <RouterLink :to="{ name: item.routeName }">
              <NavigationMenuLink 
                :class="[
                  navigationMenuTriggerStyle(),
                  'rounded-none bg-[#eeefea] text-md text-[#484f7a] transition-colors hover:text-blue-500 justify-center! px-4'
                ]"
              > 
                {{ item.label }}
              </NavigationMenuLink>
            </RouterLink>
          </NavigationMenuItem>

        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  </header>
</template>
<style scoped>

</style>