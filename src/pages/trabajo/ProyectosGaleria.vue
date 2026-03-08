 <script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { proyectos } from './data';
import { computed, ref } from 'vue';
import Navegador from '@/components/Navegador.vue';

const inPagina = 6
const nuncPagina = ref(1)
const totalPaginae = Math.ceil(proyectos.length / inPagina)

const listaProyectos = computed(() => {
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
    
    <div class="w-full my-4 px-4 md:px-4 pb-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 w-full">
            
            <Card 
                v-for="proyecto in listaProyectos" 
                :key="proyecto.id"
                class="group cursor-pointer border-0 rounded-md shadow-none bg-transparent m-0 p-0"
                @click="$router.push({ name: 'proyecto-detalle', params: { id: proyecto.id } })"
            >
                <CardContent class="p-0 m-0 leading-none block overflow-hidden rounded-md">
                    <div class="w-full h-72 lg:h-96 xl:h-[500px] overflow-hidden rounded-md">
                        <img 
                            :src="`/imágenes/trabajo/${ proyecto.imagen }`" 
                            class="w-full h-full object-cover duration-700 group-hover:scale-105 transition-transform"
                        >
                    </div>
                </CardContent>
            </Card>

        </div>
    </div>
</template>

<style scoped>
</style>