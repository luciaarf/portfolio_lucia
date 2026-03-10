<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';
import { onMounted } from 'vue';

onMounted(() => window.scrollTo(0, 0));

</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#f7f7f7] overflow-x-hidden">
    
    <Navegador />
    <Scroll/>
    <main class="relative grow flex flex-col items-center justify-center px-6 md:px-20 py-10">
      
      <figure class="w-60 md:w-64 lg:w-80 shrink-0 flex justify-center mb-8 md:mb-0 md:absolute md:left-10 lg:left-20 md:top-10  transition-all duration-500">
        <img 
          src="/imágenes/inicio/estrella_destello_portfolio_Mesa de trabajo 1.png"
          alt="Destellos" 
          class="w-full h-auto object-contain opacity-80 md:opacity-100 animados"
        />
      </figure>

      <figure class="hidden md:flex w-60 md:w-64 lg:w-80 shrink-0 justify-center mb-8 md:mb-0 md:absolute md:right-10 lg:right-20 md:bottom-10 transition-all duration-500">
  <img 
    src="/imágenes/inicio/bucle_portfolio_Mesa de trabajo 1.png"
    alt="Destellos" 
    class="w-full h-auto object-contain opacity-80 md:opacity-100 animados"
  />
</figure>

      <div class="max-w-3xl text-center z-10">
        <h1 class="text-4xl md:text-7xl font-bold text-[#484f7a] leading-tight">
          Hi! I'm <span class="hover:text-[#f9b56e] transition-colors duration-300">Lucía Rodríguez</span>
        </h1>

        <h2 class="text-lg md:text-2xl font-titulo font-regular text-[#484f7a] pt-4"

        >I'm a design student in Valencia specializing in graphic and editorial projects. I’m a big fan of typography, music and crafts. I focus on creating solid visual concepts with a delicate, multidisciplinary touch.</h2>
      </div>

    </main>
  </div>
</template>


<style scoped>
.animados {
  animation: mover 3s ease-in-out infinite;
}

@keyframes mover {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
</style>