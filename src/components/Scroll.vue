<script lang="ts" setup>
import { ArrowUp } from 'lucide-vue-next';
import { useScroll } from '@/composables/scroll';
import { ref, onMounted, onUnmounted } from 'vue';

const { scrollToTop } = useScroll();
const visible = ref(false);

const controlaScroll = () => {
  visible.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener('scroll', controlaScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', controlaScroll);
});
</script>

<template>
  <button 
    v-if="visible"
    @click="scrollToTop"
    type="button"
    class="fixed bottom-12 right-8 z-[60] p-2 bg-[#484f7a] text-white hover:bg-[#f9b56e] transition-colors duration-300 "
  >
    <ArrowUp class="w-4 h-4" />
  </button>
</template>