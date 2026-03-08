<script lang="ts" setup>
import { Menu} from 'lucide-vue-next';
import { Instagram, Linkedin, Mail, ArrowUp} from 'lucide-vue-next';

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
    href: 'trabajo',
    onClick: () => scrollToSection('#trabajo')
  },

  {
    label: 'CONTACT',
    href: 'contacto',
    onClick: () => scrollToSection('#contacto')
  },

   {
    label: 'ABOUT ME',
    href: 'sobremi',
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
  <header class="flex flex-wrap justify-between items-center p-2 w-full text-[#484f7a] font-bold bg-[#eeefea] relative">
    <RouterLink :to="{ name: 'home' }" class="hover:text-[#f9b56e] transition-opacity">
      <h1 class="text-2xl px-4">Lucecicas</h1>
    </RouterLink>
    
    <Toggle class="sm:hidden" @click="videreMenu = !videreMenu">
      <Menu />
    </Toggle>

    <nav v-if="videreMenu" class="w-full sm:w-auto flex flex-col sm:flex-row items-center mt-4 sm:mt-0">
      <NavigationMenu>
        <NavigationMenuList class="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <NavigationMenuItem v-for="item in menuItems" :key="item.label">
            <RouterLink :to="{ name: item.href }">
              <NavigationMenuLink 
                :class="[
                  navigationMenuTriggerStyle(),
                  'rounded-none bg-transparent text-sm text-[#484f7a] transition-colors hover:text-blue-500 hover:bg-transparent px-4'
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

  <footer class="fixed bottom-0 left-0 w-full py-3 px-2 bg-[#eeefea] z-50 ">
    <div class="flex flex-row justify-start items-center gap-10 px-4 pb-2 text-[#484f7a]">
      
      <a href="https://instagram.com/lucecicas" target="" rel="" class="z-50">
        <Instagram class="w-6 h-6 hover:text-[#f9b56e] transition-colors cursor-pointer" />
      </a>

      <a href="https://linkedin.com/in/lucía-rodríguez-fernández-114113280" target="" rel="" class="z-50">
        <Linkedin class="w-6 h-6 hover:text-[#f9b56e] transition-colors cursor-pointer" />
      </a>

      <a href="mailto:lrodfer@upv.edu.es" class="z-50">
        <Mail class="w-6 h-6 hover:text-[#f9b56e] transition-colors cursor-pointer" />
      </a>

    </div>
  </footer>
  <footer>

    
  </footer>
</template>
<style scoped>

</style>