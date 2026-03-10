<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { proyectos, type Proyecto } from './data';
import { ArrowLeft } from 'lucide-vue-next';
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';

const route = useRoute()
const router = useRouter()

onMounted(() => window.scrollTo(0, 0));

const proyecto = ref<Proyecto | undefined>(
    proyectos.find(char => char.id === Number(route.params.id))
)
</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#f7f7f7] pb-4">
  <Navegador/>
  <Scroll />
  
  <div v-if="proyecto" class="w-full">
    <div class="relative w-full">
      
      <button 
        @click="router.push({ name: 'trabajo' })" 
        class="absolute top-6 left-6 z-10 p-2  transition-all group"
      >
        <ArrowLeft class="w-6 h-6 text-[#484f7a] hover:text-[#f9b56e] group-hover:-translate-x-1 transition-transform" />
      </button>

      <figure class="w-full m-0 p-0 ">
        <img :src="`/imágenes/trabajo/${ proyecto.imagen }`" 
        class="w-full h-[50vh] md:h-[90vh] lg:h-[120vh] object-cover block" />
      </figure>
    </div>

    <div class="max-w-[1400px] mx-auto my-12 px-4 md:px-8 ">
      
      <div class="proyecto-info">
        
        <div class="flex-1">
          <h1 class="titulo-quote text-black tracking-tight">
            {{ proyecto.nombreProyecto }}
          </h1>
          <div class="descripcion-quote mt-4">
            <p class="descripcion text-black">
              {{ proyecto.descripcion }}
            </p>
          </div>
        </div>

        <div class="proyecto-etiquetas">
          <p class="valor text-black">{{ proyecto.cliente }}</p>
          <p v-if="proyecto.team" class="valor text-black">{{ proyecto.team }}</p>
          <p class="valor text-black">{{ proyecto.etiquetas }}</p>
          <p class="valor text-black">{{ proyecto.año }}</p>
        </div>
      </div>

    <div v-if="proyecto.imagenesExtra" class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-24">
  <div 
    v-for="(fotoExtra, index) in proyecto.imagenesExtra" 
    :key="fotoExtra"
    :class="[
      'w-full flex justify-center items-center',
      (index === proyecto.imagenesExtra.length - 1 && index % 2 === 0) 
        ? 'md:col-span-2' 
        : 'md:col-span-1'
    ]"
  >
    <img 
      :src="`/imágenes/trabajo/${fotoExtra}`" 
      class="w-full h-auto object-cover " 
      alt=""
    />
  </div>
</div>
</div>
</div>
</div>
</template>

<style scoped>
.proyecto-info {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  justify-content: space-between;
  align-items: flex-start;
}

.proyecto-etiquetas {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
}

@media (min-width: 1024px) {
  .proyecto-info {
    flex-direction: row;
    gap: 3rem;
  }
  .proyecto-etiquetas {
    width: 280px; 
    padding-top: 0;
  }
}
.titulo-quote {
  font-weight: 500; 
  font-size: 1.6rem; 
  line-height: 1.1;
}

@media (min-width: 1024px) {
  .titulo-quote {
    font-size: 2.5rem; 
  }
}

.descripcion {
  font-size: 0.95rem; 
  line-height: 1.6;
  font-weight: 300;
  max-width: 650px;
}

.valor {
  font-weight: 300; 
  font-size: 0.7rem; 
  letter-spacing: 0.01em;
}

</style>