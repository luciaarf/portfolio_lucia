 <script setup lang="ts">
 import { Card, CardContent } from '@/components/ui/card'
import { proyectos } from './data';
import { computed, ref } from 'vue';
import Navegador from '@/components/Navegador.vue';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

//const listaSimpsons = ref<Character[]>( characters.slice(0, 6) )

const inPagina = 6

const nuncPagina = ref(1)

const totalPaginae = Math.ceil(proyectos.length / inPagina)

const listaSimpsons = computed(() => {
    const inicio = (nuncPagina.value -1) * inPagina
    const fin = inicio + inPagina
    return proyectos.slice(inicio, fin)
})

const ireAdPaginam = (pagina: number) => {
 if(pagina >= 1 && pagina <= totalPaginae) {
    nuncPagina.value = pagina
 }
}

const paginaNumeri: number[] = [ ...Array(totalPaginae)].map((_,i) => i + 1 )


 </script>

<template>
    <Navegador/>
    <div class="flex flex-col items-center justify-center gap-8 w-full max-w-[1400px] my-8 mx-auto ">
      
        <div class="text-center">
            <h1 class="font-bold text-xl lg:text-5xl mb-5">
            The Simpson Quote App
            </h1>
            <p class="mb-4">Click on the quote of your favorite character</p>
        </div>

    <div class="grid grid-cols-2 md:grid-cols-3 gap-8 mx-auto">
        <Card 
        class="cursor-pointer w-[220px] h-[240px] hover:bg-[#ee3133] hover:text-white transition-colors"
        v-for="proyecto in listaSimpsons"
        >
        <CardContent 
            class="flex flex-col items-center gap-1 w-full px-0"
            @click="$router.push({ name: 'proyecto-detalle', params: { id: proyecto.id } })"
        >
                <img 
            
                :src="`/imágenes/trabajo/${ proyecto.imagen }`" alt=""
                class="w-48 h-42 object-cover object-top mt-2 bg-[#ffde00] rounded-t-md border border-black "
                >

                <h2 class="font-medium text-lg">{{ proyecto.nombreProyecto }}</h2>
            </CardContent>
        </Card>
    </div>
 </div>


 </template>

 
 <style scoped></style>