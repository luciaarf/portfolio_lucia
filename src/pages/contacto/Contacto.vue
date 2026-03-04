<script setup lang="ts">
import Navegador from '@/components/Navegador.vue';
import { ref } from 'vue';

import { Button } from '@/components/ui/button'
import Label from '@/components/ui/label/Label.vue';
import Input from '@/components/ui/input/Input.vue';
import { Textarea } from '@/components/ui/textarea'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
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


const dias= ref<DateValue>()

</script>

<template>

<Navegador />
 <section id="contactus" class="w-full py-12 bg-gray-100 text-[#484f7a]">

  <div class="container mx-auto max-w-5xl px-4">

    <h1 class="text-3xl font-bold  mb-8 text-center">Contact me</h1>
          
    <div class="flex flex-col lg:flex-row gap-8 items-center">

            <!-- Mapa de Google Maps -->
      <div class="hidden lg:block w-full lg:w-1/2 rounded-lg overflow-hidden shadow-lg">
        <div class="aspect-square">
          <iframe
            
          ></iframe>
        </div>
      </div>

            <!-- Formulario -->
      <div class="w-full max-w-md mx-auto lg:max-w-none lg:w-1/2 ">
        
          <form  class="space-y-6 bg-white p-8 rounded-none shadow-lg aspect-square ]">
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
                <SelectTrigger class="border-gray-200 bg-white text-gray-900 ">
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



</template>

<style scoped>
</style>