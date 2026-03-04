<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import { Card, CardContent } from '@/components/ui/card'

import { characters } from './data';
import { computed, ref } from 'vue';



const inPagina = 6

const nuncPagina = ref(1)

const totalPaginae = Math.ceil(characters.length / inPagina)

const listaSimpsons = computed(() => {
    const inicio = (nuncPagina.value -1) * inPagina
    const fin = inicio + inPagina
    return characters.slice(inicio, fin)
})

const ireAdPaginam = (pagina: number) => {
 if(pagina >= 1 && pagina <= totalPaginae) {
    nuncPagina.value = pagina
 }
}

const paginaNumeri: number[] = [ ...Array(totalPaginae)].map((_,i) => i + 1 )


</script>

<template>

<Navegador />
 <div class="flex flex-col items-center justify-center gap-8 w-full max-w-[1400px] my-8 mx-auto ">

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto">
        <Card 
        class="cursor-pointer w-[700px] h-[400px] hover:bg-[#ee3133] hover:text-white transition-colors"
        v-for="character in listaSimpsons"
        >
        <CardContent 
            class="flex flex-col items-center gap-1 w-full px-0"
            @click="$router.push(`/simpsons/gallery/${ character.id }`)"
        >
                <img 
                :src="`/imagines/simpsons/${ character.imago }`" alt=""
                class="w-48 h-42 object-cover object-top mt-2 bg-[#ffde00] rounded-t-md border border-black "
                >
                <h2 class="font-medium text-lg">{{ character.nomen }}</h2>
            </CardContent>
        </Card>
    </div>
</div>
</template>

<style scoped>
</style>