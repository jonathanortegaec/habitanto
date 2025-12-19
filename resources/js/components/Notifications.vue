<template>
  <div class="fixed top-4 right-4 z-50 space-y-2">
    <div v-for="t in toasts" :key="t.id" :class="['px-4 py-2 rounded shadow', typeClass(t.type)]">
      <div class="flex items-center justify-between gap-4">
        <div class="font-medium">{{ t.type === 'error' ? 'Error' : (t.type === 'success' ? 'Success' : 'Info') }}</div>
        <button @click="remove(t.id)" class="text-sm">✕</button>
      </div>
      <div class="text-sm mt-1">{{ t.message }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useToast } from '../composables/useToast';

const { toasts, remove } = useToast();

const typeClass = (t) => {
  return t === 'error'
    ? 'bg-red-50 text-red-800'
    : t === 'success'
    ? 'bg-green-50 text-green-800'
    : 'bg-gray-50 text-gray-800';
};
</script>
