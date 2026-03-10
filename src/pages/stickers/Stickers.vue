<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';
import { ref, onMounted } from 'vue';

onMounted(() => window.scrollTo(0, 0));

const mostrar = ref(false);

const descargarYMostrar = () => {
  mostrar.value = true;

  const link = document.createElement('a');
  link.href = '/archivos/Stickers_Lucecicas.zip'; 
  link.setAttribute('download', 'Stickers_Lucecicas.zip');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#f7f7f7]">
    <Navegador />
    <Scroll />

    <div class="flex flex-col items-center justify-center flex-1 px-6 py-20 text-center gap-10">
      <h1 class="text-4xl md:text-5xl font-bold text-[#484f7a]">
        {{ mostrar ? 'Check your downloads!' : 'Press the envelope!' }}
      </h1>

      <div class="relative flex justify-center items-center w-full max-w-lg h-96">
        
        <button 
          v-if="!mostrar" 
          @click="descargarYMostrar" 
          class="hover:scale-105 transition-transform cursor-pointer z-10"
        >
          <img 
            src="/imágenes/inicio/sobre_portfolio.png" 
            alt="Sobre"
            class="w-64 md:w-80 h-auto balanceo-barco"
          />
          
        </button>

        <div v-if="mostrar" class="grid grid-cols-2 justify-center gap-4 animate-aparecer">
          <img src="/imágenes/inicio/calendula_guardas.png" class="w-32 md:w-40 h-auto balanceo-barco" />
          <img src="/imágenes/inicio/lirio_guardas.png" class="w-32 md:w-40 h-auto balanceo-barco" />
          <img src="/imágenes/inicio/rosa_guardas.png" class="w-32 md:w-40 h-auto balanceo-barco" />
          <img src="/imágenes/inicio/violeta_guardas.png" class="w-32 md:w-40 h-auto balanceo-barco" />
        </div>

      </div>
    </div>
  </div>
</template>

<style scoped>
.balanceo-barco {
  animation: balanceo 4s ease-in-out infinite;
  transform-origin: bottom center;
}

@keyframes balanceo {
  0%, 100% { transform: rotate(-5deg); }
  50% { transform: rotate(5deg); }
}

.animate-aparecer {
  animation: entrada 0.2s ease-in-out;
}


</style>