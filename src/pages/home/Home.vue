<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import { Instagram, Linkedin, Mail} from 'lucide-vue-next';


</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#eeefea]">
    
    <Navegador />
    
    <main class="flex-grow flex flex-col md:flex-row items-center justify-center gap-10 px-6 md:px-20 bg-white">
      
      <figure class="w-40 md:w-64 lg:w-80 shrink-0 flex justify-center">
        <img 
          src="/imágenes/inicio/destellos_portfolio_Mesa de trabajo 1.png" 
          alt="Destellos" 
          class="w-full h-auto object-contain"
        />
      </figure>

      <header class="max-w-2xl text-center md:text-left">
        <h2 class="text-xl md:text-3xl font-titulo font-medium text-[#484f7a] leading-tight">
          Hola, soy <span class="hover:text-[#f9b56e] transition-colors">Lucía Rodríguez</span> y estudio Diseño y Tecnologías Creativas en la Universidad Politécnica de Valencia.
        </h2>
      </header>

    </main>

    <footer class="py-2">
      <div class="flex flex-row justify-center items-center gap-10 text-[#484f7a]">
        <Instagram class="w-8 h-8 hover:text-[#f9b56e] transition-colors " />
        <Linkedin class="w-8 h-8 hover:text-[#f9b56e] transition-colors " />
        <Mail class="w-8 h-8 hover:text-[#f9b56e] transition-colors " />
      </div>
    </footer>

  </div>
</template>

<style scoped>

</style>