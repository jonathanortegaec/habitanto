<template>
  <div class="p-6">
    <Notifications />
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-semibold">Catalog</h1>
        <div class="flex items-center gap-4">
          <Link href="/products" class="text-sm text-gray-600">Manage My Products</Link>
          <Link href="/cart" class="text-sm text-gray-600">Cart (<span class="font-medium">{{ totalItems }}</span>)</Link>
        </div>
      </div>

    <div class="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      <input v-model="query" placeholder="Search products..." class="p-2 border rounded md:col-span-2" />

      <div class="flex gap-2">
        <select v-model="category" class="p-2 border rounded w-full">
          <option value="">All categories</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-if="loading" class="col-span-full">Loading products…</div>

      <div v-for="p in filtered" :key="p.id" class="bg-white dark:bg-gray-800 rounded shadow p-4">
        <img :src="p.image" alt="" class="w-full h-40 object-contain mb-3" />
        <h3 class="font-semibold">{{ p.title }}</h3>
        <p class="text-sm text-gray-500 mb-2">{{ p.category }}</p>
        <div class="flex items-center justify-between">
          <div class="text-lg font-bold">${{ p.price }}</div>
          <div class="flex items-center gap-2">
            <button @click="addToCart(p)" class="bg-indigo-600 text-white px-3 py-1 rounded text-sm">Add to cart</button>
            <Link :href="`/products/${p.id}`" class="text-indigo-600 text-sm">View</Link>
          </div>
        </div>
      </div>

      <div v-if="!loading && filtered.length === 0" class="col-span-full text-gray-600">No products found.</div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Link } from '@inertiajs/vue3';
import useCart from '../../composables/useCart';

const products = ref([]);
const categories = ref([]);
const loading = ref(false);

const query = ref('');
const category = ref('');

const cart = useCart();

async function fetchData() {
  loading.value = true;
  try {
    const [prodRes, catRes] = await Promise.all([
      import('../../lib/http').then((m) => m.get('https://fakestoreapi.com/products')),
      import('../../lib/http').then((m) => m.get('https://fakestoreapi.com/products/categories')),
    ]);

    if (prodRes.ok) products.value = prodRes.data || [];
    if (catRes.ok) categories.value = catRes.data || [];
  } catch (e) {
    console.error(e);
  } finally {
    loading.value = false;
  }
}

function addToCart(p) {
  cart.add(p);
}

const filtered = computed(() => {
  let list = products.value || [];
  if (query.value) {
    const q = query.value.toLowerCase();
    list = list.filter((p) => p.title.toLowerCase().includes(q) || (p.description && p.description.toLowerCase().includes(q)));
  }
  if (category.value) {
    list = list.filter((p) => p.category === category.value);
  }
  return list;
});

const totalItems = cart.totalItems;

onMounted(fetchData);
</script>

<style scoped>
img { max-height: 160px }
</style>
