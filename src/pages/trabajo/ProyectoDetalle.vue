<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { proyectos, type Proyecto } from './data';
import Navegador from '@/components/Navegador.vue';

const route = useRoute()

const router = useRouter()

const proyecto = ref<Proyecto | undefined>(
    proyectos.find(char => char.id === Number(route.params.id))
)

</script>

<template>
  <Navegador/>
    <div v-if="proyecto" class="flex flex-col lg:flex-row lg:justify-between md:items-center w-full max-w-[1400px] md:mx-auto my-8 gap-8 px-5 md:px-20 ">
       <div v-if="proyecto.imagenesExtra" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-12 w-full">

    <img 

      v-for="fotoExtra in proyecto.imagenesExtra" 
      :key="fotoExtra"
      :src="`/imágenes/trabajo/${fotoExtra}`" 
      class="rounded-lg  h-64 w-full"
      />

    </div> 
      <div>
            <h1 class="titulo-quote"> 
                {{ proyecto.nombreProyecto }}
            </h1>

          <div class="cliente-quote">
                <p class="cliente">
                    {{ proyecto.cliente }}
                </p>  

          <div class="team-quote">
          <p class="team">
                {{ proyecto.team}}
          </p>  

          <div class="team-quote">
                    <p class="team">
                          {{ proyecto.team}}
                    </p>

            <div class="año-quote">
                <p class="año">
                    {{ proyecto.año }}
                </p>
                    
                
                <div class="etiquetas-quote">
                    <p class="etiquetas">
                      {{ proyecto.etiquetas }}  
                    </p>

                     <div class="descripcion-quote">
                    <p class="descripcion">
                      {{ proyecto.descripcion }}  
                    </p>
                    </div>
                </div>
            </div>
            </div>
            </div>
            </div>
        </div>

<figure class="figure-quote">
  <img :src="`/imágenes/trabajo/${ proyecto.imagen }`" alt="" />
</figure>
    </div>
</template>


<style scoped>
.titulus-quote {
  font-weight: 700;
  font-size: 1.875rem;
  line-height: 2.25rem;
  margin-bottom: 1.25rem;
}

@media (min-width: 1024px) {
  .titulus-quote {
    font-size: 3rem;
    line-height: 1;
  }
}

.arca-quote {
  background-color: rgb(239 68 68);
  padding: 1.25rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: 1px solid black;
  display: flex;
  justify-content: center;
  align-items: center;
  max-width: 48rem;
}
 
.quote {
  color: white;
  text-align: center;
  font-weight: 200;
  font-size: 1.8rem;
  line-height: 2.2rem;
  margin-bottom: 1.25rem; 
}
 
@media (min-width: 1024px) {
  .quote {
    font-size: 2.2rem;
    line-height: 2.5rem;
  }
}
 
.descriptione {
  font-size: 1.25rem;
  line-height: 1.75rem;
  font-weight: 300;
  margin-bottom: 2.5rem;
  max-width: 48rem;
}
 
@media (min-width: 1024px) {
  .descriptione {
    font-size: 1.5rem;
    line-height: 2rem;
  }
}
 
@media (min-width: 1024px) {
  .info-quote {
    max-width: 48rem;
  }
}

.figure-quote {
  display: flex;
  justify-content: center;
  min-width: min-content;
}

.figure-quote > img {
  object-fit: contain;
}
</style>