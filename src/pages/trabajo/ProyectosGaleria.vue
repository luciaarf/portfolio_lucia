 <script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { proyectos } from './data';
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';
import { onMounted } from 'vue';

onMounted(() => window.scrollTo(0, 0));
</script>

<template>
    <div class="flex flex-col min-h-screen bg-[#f7f7f7]">
    <Navegador/>
    <Scroll />
    
    
    <div class="w-full my-4 px-4 md:px-4 pb-14 bg-[#f7f7f7]">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-4 w-full">
            
            <Card 
                v-for="proyecto in proyectos" 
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
    </div>
</template>

<style scoped>
</style>