<template>
  <div class="p-6 max-w-xl">
    <h1 class="text-2xl font-semibold mb-4">{{ product ? 'Edit' : 'Create' }} Product</h1>

    <form @submit.prevent="submit">
      <div class="mb-3">
        <label class="block mb-1">Name</label>
        <input v-model="form.name" class="w-full p-2 border rounded" />
      </div>

      <div class="mb-3">
        <label class="block mb-1">Description</label>
        <textarea v-model="form.description" class="w-full p-2 border rounded"></textarea>
      </div>

      <div class="mb-3 grid grid-cols-2 gap-4">
        <div>
          <label class="block mb-1">Price</label>
          <input type="number" step="0.01" v-model.number="form.price" class="w-full p-2 border rounded" />
        </div>
        <div>
          <label class="block mb-1">Stock</label>
          <input type="number" v-model.number="form.stock" class="w-full p-2 border rounded" />
        </div>
      </div>

      <div class="flex items-center gap-3">
        <button type="submit" class="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
        <Link href="/products" class="text-sm text-gray-600">Cancel</Link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { Link, router, useForm } from '@inertiajs/vue3';
import { defineProps } from 'vue';

const props = defineProps({
  product: Object,
});

const form = useForm({
  name: props.product ? props.product.name : '',
  description: props.product ? props.product.description : '',
  price: props.product ? props.product.price : 0,
  stock: props.product ? props.product.stock : 0,
});

function submit() {
  if (props.product) {
    form.post(`/products/${props.product.id}?_method=PUT`);
  } else {
    form.post('/products');
  }
}
</script>
