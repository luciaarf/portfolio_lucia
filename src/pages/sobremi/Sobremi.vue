<script setup lang="ts">
import { ref } from 'vue';
import Navegador from '@/components/Navegador.vue';

const seccionAbierta = ref('');

const Seccion = (nombre: string) => {
  seccionAbierta.value = seccionAbierta.value === nombre ? '' : nombre;
};

const items = [
  { id: 'Interests', title: 'Interests', content: 'Graphic design, Editorial design, Music, Analog art, Crafts, Packaging, Conceptual illustration.' },
  { id: 'Skills', title: 'Skills', content: `Adobe InDesign
   Adobe Illustrator
    Photoshop
    Premiere`

   },
  { id: 'Education', title: 'Education', content: 'Design and Creative Technologies', sub: '2024 - Present', extra: 'Polytechnic University of Valencia' },
  { id: 'Languages', title: 'Languages', content: 'Spanish (Native) | English (Advanced C1)' }
];
</script>

<template>
  <Navegador />

  <div class="flex flex-col-reverse md:flex-row items-center md:items-start justify-center min-h-screen bg-[#eeefea] px-6 py-10 md:px-20 gap-10 lg:gap-20">
    
    <div class="flex flex-col w-full md:w-2/3 max-w-2xl text-left gap-8">
      <main>
        <header class="text-3xl md:text-5xl font-titulo font-bold text-[#484f7a] mb-4">
          Hi, I'm Lucía
        </header>
        <p class="text-base md:text-lg text-[#484f7a]  mb-4">
          I'm a Design and Creative Technologies student in Valencia, Spain. 
          I'm particularly interested in graphic and editorial design, where I can work on composition, typography, and visual concepts.
        </p>
      </main>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-14">
        <div 
          v-for="item in items" 
          :key="item.id"
          @click="Seccion(item.id)"
          :class="[
            'cursor-pointer border-2 border-[#f9b56e] rounded-2xl p-6 transition-all duration-300 flex flex-col justify-center min-h-[120px]',
            seccionAbierta === item.id 
              ? 'bg-[#f9b56e] scale-[1.05]  z-10' 
              : 'bg-transparent hover:bg-[#f4e4d4]'
          ]"
        >
          <h2 
            :class="[
              'text-xl font-bold transition-colors duration-300 text-center',
              seccionAbierta === item.id ? 'text-white' : 'text-[#484f7a]'
            ]"
          >
            {{ item.title }}
          </h2>

          <div v-if="seccionAbierta === item.id" class="mt-3 animate-fadeIn text-center">
            <p class="text-sm text-white leading-snug">
              {{ item.content }}
            </p>
            <div v-if="item.sub" class="mt-2 pt-2 border-t border-white/30 text-white">
              <p class="text-xs font-bold">{{ item.sub }}</p>
              <p class="text-[10px] opacity-90">{{ item.extra }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="relative w-full md:w-1/3 lg:w-1/4 flex justify-center md:justify-end shrink-0">
      <div class="relative inline-block">
        <img 
          src="/imágenes/inicio/foton_portfolio.jpeg" 
          class="w-full max-w-[280px] md:max-w-none h-auto rounded-3xl  "
        />
        <img 
          src="/imágenes/inicio/destellos_portfolio_Mesa de trabajo 1.png" 
          class="absolute -top-10 -left-10 w-24 md:w-32 lg:w-40 h-auto object-contain rotate-12 drop-shadow-xl"
        />
      </div>
    </div>

  </div>
</template>

<style scoped>


</style>