<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';



</script>

<template>

<Navegador />
 <section id="contactus" class="w-full py-12 bg-gray-100">

  <div class="container mx-auto max-w-5xl px-4">

    <h1 class="text-3xl font-bold text-gray-900 mb-8 text-center">Contact me</h1>
          
    <div class="flex flex-col lg:flex-row gap-8 items-center">

            <!-- Mapa de Google Maps -->
      <div class="hidden lg:block w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg">
        <div class="aspect-square">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2155710122!2d-73.987844924164!3d40.757985971389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1ses!2ses!4v1710864000000!5m2!1ses!2ses"
            class="w-full h-full rounded-lg"
            :style="{ border: 0 }"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

            <!-- Formulario -->
      <div class="w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
        <form  class="space-y-6 bg-white p-8 rounded-lg shadow-lg aspect-square">
          <div class="space-y-2">
                  
            Poner un input para el nombre

          </div>
                
          <div class="space-y-2">
              
            Poner un input para los apellidos

          </div>

          <div class="space-y-2">

             Poner un select con las opciones de las misiones

          </div>

          <div class="space-y-2">

            Poner un calendario para la fecha de la misión

          </div>

          Poner un botón para enviar la solicitud
              
        </form>
      </div>
    </div>
  </div>
</section>



</template>

<style scoped>
</style>