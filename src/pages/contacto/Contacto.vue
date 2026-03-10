<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import Scroll from '@/components/Scroll.vue';
import { onMounted, ref } from 'vue';

import { Button } from '@/components/ui/button'
import Label from '@/components/ui/label/Label.vue';
import Input from '@/components/ui/input/Input.vue';
import { Textarea } from '@/components/ui/textarea'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'


import { Calendar } from '@/components/ui/calendar'
import type { DateValue } from 'reka-ui';


onMounted(() => window.scrollTo(0, 0));

const dias= ref<DateValue>()

</script>

<template>
<div class="flex flex-col min-h-screen bg-[#f7f7f7]">
<Navegador />
<Scroll />
 <section id="contactus" class="w-full py-10 bg-gray-100 text-[#484f7a]">

  <div class="container mx-auto max-w-6xl px-4 pb-8">

    <h1 class="text-4xl md:text-5xl font-bold  mb-10 text-center">Contact me!</h1>
          
    <div class="grid lg:grid-cols-2 gap-12 items-start">
      
<div class="relative w-full group h-[600px]">
  
  <div class="relative w-full h-full overflow-hidden rounded-md">
      <img 
        src="/imágenes/inicio/foto_mona.JPG" 
        alt="" 
        class="absolute inset-0 w-full h-[600px] object-cover" 
      />
      <img 
        src="/imágenes/inicio/foto_mona_azul.jpg" 
        alt="" 
        class="absolute inset-0 w-full h-[600px] transition-opacity duration-700 object-cover group-hover:opacity-0" 
      />
  </div>

  <div class="absolute -top-10 -left-4 w-27 md:w-36 md:-top-15 md:-left-8 lg:w-40 lg:-top-16 lg:-left-8 z-20 pointer-events-none">
    <img 
      src="/imágenes/inicio/estrella_destello_portfolio_Mesa de trabajo 1.png" 
      class="w-full h-full transition-all" 
    />
  </div>
</div>
            <!-- Formulario -->
      <div class="w-full py-4"> 
        <form class="space-y-6">
          <div class="flex flex-col md:flex-row gap-4">
            <div class="space-y-2 flex-1">  
                <Label for="nombre">Name</Label>
                <Input class="nombre" required />

            </div>
                  
            <div class="space-y-2 flex-1">  
               <Label for="apellidos">Surname</Label>
                <Input id="apellidos" required />

            </div>
           </div>

            <div class="space-y-2">  
               <Label for="email">Email</Label>
                <Input id="email" required />

            </div>


          <div class="space-y-2">

             <Select required>
                <SelectTrigger >
                  <SelectValue placeholder="I'm looking for..." />
                </SelectTrigger>
                <SelectContent class="bg-white">
                  <SelectItem value="editorial">
                    Editorial Design
                  </SelectItem>
                  <SelectItem value="identidadvisual">
                    Visual Identity & Branding
                  </SelectItem>
                  <SelectItem value="packaging">
                    Packaging Design
                  </SelectItem>
                  <SelectItem value="ilustracion">
                    Conceptual Illustration
                  </SelectItem>

                  <SelectItem value="otro">
                    Other
                  </SelectItem>
                </SelectContent>
              </Select>
            

          </div>

          <div class="space-y-2">  
               <Label for="idea">Your project idea</Label>
              <Textarea id="idea" required />

            </div>

            <div class="space-y-2">  
               <Label for="encontrada">How did you find me?</Label>
              <Textarea id="encontrada" required />

            </div>
          <div class="space-y-2">

            <Label>Target date</Label>
               <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">
                      <span v-if="dias">
                        {{ dias.day }}/{{ dias.month }}/{{ dias.year }}
                      </span>
                      <span v-else>
                        Select a date
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar v-model="dias" />
                  </PopoverContent>
                </Popover>
            

          </div>
            <Button 
            type="submit"
            class="w-full bg-[#f9b56e] hover:[rgb(88,75,171)] text-white hover:bg-[#484f7a] text-md mt-4 rounded-xs"
            >
            Send
            </Button>
        </form>
      </div>
    </div>
  </div>
</section>


</div>
</template>

<style scoped>
</style>