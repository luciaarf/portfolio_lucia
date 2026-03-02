<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';



</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#eeefea]">
    
    <Navegador />
    
    <main class=" flex flex-col flex-grow md:flex-row items-center justify-center gap-10 px-6 md:px-20 bg-[#eeefea]">
      
      <figure class="w-70 md:w-80 lg:w-100 shrink-0 flex justify-center ">
        <img 
          src="/public/imágenes/inicio/estrella_destello_portfolio_Mesa de trabajo 1.png"
          alt="Destellos" 
          class="w-full h-auto object-contain "
        />
      </figure>

      <header class="max-w-2xl text-center md:text-left">
        <h2 class="text-xl md:text-3xl font-titulo font-medium text-[#484f7a] ">
          Hi, I'm <span class="hover:text-[#f9b56e] transition-colors">Lucía Rodríguez</span> and I study Design at the Polytechnic University of Valencia
        </h2>
      </header>

    </main>

    

  </div>
</template>

<style scoped>

</style>