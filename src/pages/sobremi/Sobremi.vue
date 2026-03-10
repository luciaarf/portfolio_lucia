<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';
import { onMounted } from 'vue';

onMounted(() => window.scrollTo(0, 0));

const items = [
  { id: 'Interests', title: 'Interests', content: 'Graphic design, Editorial design, Music, Traditional Media, Crafts, Packaging, Conceptual illustration.' },
  { id: 'Skills', title: 'Skills', content: 'Adobe InDesign, Adobe Illustrator, Adobe Photoshop, Adobe Premiere'

   },
  { id: 'Education', title: 'Education', content: 'Design and Creative Technologies', sub: '2024 - Present', extra: 'Polytechnic University of Valencia' },
  { id: 'Languages', title: 'Languages', content: 'Spanish (Native)\nEnglish (Advanced C1)' }
];
</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#f7f7f7]">
  <Navegador />
  <Scroll />

  <div class="flex flex-col-reverse md:flex-row items-center md:items-start justify-center min-h-screen bg-[#f7f7f7] px-6 py-10 md:px-20 gap-10 lg:gap-20">
    
    <div class="flex flex-col w-full md:w-2/3 max-w-2xl text-left gap-10">
      <header>
        <h1 class="text-4xl md:text-5xl font-bold text-[#484f7a] mb-6 transition-transform duration-300 hover:-translate-y-2 hover:rotate-1 cursor-default inline-block">
  Hi, I'm Lucía!
        </h1>
        <p class="text-base md:text-lg text-[#484f7a] leading-relaxed">
          I'm a Design and Creative Technologies student in Valencia, Spain. 
          I'm particularly interested in graphic and editorial design, where I can work on composition, typography, and visual concepts.
        </p>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 pb-8">
        <div v-for="item in items" :key="item.id" class="flex flex-col">
          <h2 class="text-lg font-bold text-[#f9b56e] mb-2 uppercase tracking-wide">
            {{ item.title }}
          </h2>
          
          <p class="text-sm md:text-base text-[#484f7a] leading-tight whitespace-pre-line">
            {{ item.content }}
          </p>

          <div v-if="item.sub" class="mt-2 text-[#484f7a]">
            <p class="text-xs font-semibold">{{ item.sub }}</p>
            <p class="text-xs">{{ item.extra }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="w-full md:w-1/3 lg:w-1/4 flex justify-center md:justify-end shrink-0">
      <div class="relative ">
        <img 
          src="/imágenes/inicio/foton_portfolio.jpeg"
          alt="Lucía"
          class="w-full max-w-[280px] md:max-w-none h-auto rounded-md shadow-sm"
        />
        <img 
          src="/imágenes/inicio/destellos_portfolio_Mesa de trabajo 1.png" 
          class="absolute -top-10 -left-10 w-20 md:w-28 lg:w-32 h-auto object-contain rotate-6 estrella-animada"
        />
      </div>
    </div>

  </div>
  </div>
</template>

<style scoped>
.estrella-animada {
  animation: mover 3s ease-in-out infinite;
}

@keyframes mover {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
</style>