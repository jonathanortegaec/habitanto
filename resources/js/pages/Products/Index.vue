<template>
  <div class="p-6">
    <div class="flex items-center justify-between mb-4">
      <h1 class="text-2xl font-semibold">Products</h1>
      <Link href="/products/create" class="btn">New Product</Link>
    </div>

    <table class="w-full table-auto bg-white dark:bg-gray-800 rounded-md">
      <thead>
        <tr class="text-left">
          <th class="p-2">Name</th>
          <th class="p-2">Price</th>
          <th class="p-2">Stock</th>
          <th class="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products.data" :key="product.id" class="border-t">
          <td class="p-2">{{ product.name }}</td>
          <td class="p-2">${{ product.price }}</td>
          <td class="p-2">{{ product.stock }}</td>
          <td class="p-2">
            <Link :href="`/products/${product.id}`" class="mr-2 text-blue-600">View</Link>
            <Link :href="`/products/${product.id}/edit`" class="mr-2 text-yellow-600">Edit</Link>
            <button @click="remove(product.id)" class="text-red-600">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="mt-4">
      <button v-if="products.prev_page_url" @click="visit(products.prev_page_url)" class="mr-2">Prev</button>
      <button v-if="products.next_page_url" @click="visit(products.next_page_url)">Next</button>
    </div>
  </div>
</template>

<script setup>
import { Link, router } from '@inertiajs/vue3';
import { defineProps } from 'vue';

const props = defineProps({
  products: Object,
});

function visit(url) {
  router.visit(url);
}

function remove(id) {
  if (!confirm('Delete this product?')) return;
  router.post(`/products/${id}`, { _method: 'DELETE' });
}
</script>

<style scoped>
.btn{ @apply bg-indigo-600 text-white px-3 py-1 rounded }
</style>
