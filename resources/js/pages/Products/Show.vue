<template>
  <div class="p-6 max-w-2xl">
    <h1 class="text-2xl font-semibold mb-2">{{ product.name }}</h1>
    <p class="text-gray-600 mb-4">{{ product.description }}</p>

    <div class="grid grid-cols-2 gap-4">
      <div><strong>Price:</strong> ${{ product.price }}</div>
      <div><strong>Stock:</strong> {{ product.stock }}</div>
    </div>

    <div class="mt-4">
      <Link href="/products" class="text-sm text-gray-600">Back to list</Link>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
const props = defineProps({ product: Object });
const product = props.product;
</script>
