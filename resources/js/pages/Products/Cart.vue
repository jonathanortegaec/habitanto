<template>
  <div class="p-6 max-w-4xl">
    <Notifications />
    <h1 class="text-2xl font-semibold mb-4">Shopping Cart</h1>

    <div v-if="items.length === 0" class="text-gray-600">Your cart is empty.</div>

    <div v-else>
      <div class="space-y-4">
        <div v-for="it in items" :key="it.id" class="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded">
          <img :src="it.image" class="w-20 h-20 object-contain" alt="" />
          <div class="flex-1">
            <div class="font-medium">{{ it.title }}</div>
            <div class="text-sm text-gray-500">${{ it.price }} each</div>
          </div>
          <div class="flex items-center gap-2">
            <button @click="decrease(it)" class="px-2">-</button>
            <input type="number" v-model.number="it.quantity" @change="changeQty(it)" class="w-16 p-1 border rounded text-center" />
            <button @click="increase(it)" class="px-2">+</button>
          </div>
          <div class="w-28 text-right font-medium">${{ (it.price * it.quantity).toFixed(2) }}</div>
          <button @click="remove(it.id)" class="text-red-600 ml-4">Remove</button>
        </div>
      </div>

      <div class="mt-6 flex items-center justify-between">
        <div>
          <button @click="clear" class="bg-gray-200 px-3 py-1 rounded">Clear cart</button>
        </div>
        <div class="text-right">
          <div class="text-sm text-gray-500">Items: {{ totalItems }}</div>
          <div class="text-2xl font-bold">Total: ${{ totalPrice.toFixed(2) }}</div>
          <div class="mt-2">
            <button @click="checkout" class="bg-indigo-600 text-white px-4 py-2 rounded">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import useCart from '../../composables/useCart';
import Notifications from '../../components/Notifications.vue';
const cart = useCart();
const { items, remove, updateQty, clear, totalItems, totalPrice } = cart;

function increase(it) {
  updateQty(it.id, it.quantity + 1);
}

function decrease(it) {
  const next = Math.max(1, it.quantity - 1);
  updateQty(it.id, next);
}

function changeQty(it) {
  updateQty(it.id, it.quantity);
}

function checkout() {
  // placeholder: real checkout would integrate backend or payment gateway
  alert(`Checkout - total $${totalPrice.toFixed(2)} (demo)`);
  clear();
}
</script>
