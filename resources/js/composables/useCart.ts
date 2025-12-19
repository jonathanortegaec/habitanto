import { ref, computed, watch } from 'vue';
import Swal from 'sweetalert2';

const STORAGE_KEY = 'store_cart';

type CartItem = {
  id: number;
  title: string;
  price: number;
  image?: string;
  quantity: number;
  product?: any;
};

export default function useCart() {
  const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  const items = ref<CartItem[]>(raw ? JSON.parse(raw) : []);

  watch(
    items,
    (val) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
      } catch (e) {
        // ignore
      }
    },
    { deep: true },
  );

  function add(product: any) {
    const id = product.id;
    const found = items.value.find((i) => i.id === id);
    if (found) {
      found.quantity += 1;
      try {
        Swal.fire({
          icon: 'success',
          title: 'Added to cart',
          text: `${product.title || product.name || 'Product'} (quantity: ${found.quantity})`,
          timer: 1400,
          showConfirmButton: false,
        });
      } catch (e) {}
    } else {
      items.value.push({
        id,
        title: product.title || product.name || 'Product',
        price: Number(product.price) || 0,
        image: product.image || product.thumbnail || '',
        quantity: 1,
        product,
      });
      try {
        Swal.fire({
          icon: 'success',
          title: 'Added to cart',
          text: `${product.title || product.name || 'Product'}`,
          timer: 1400,
          showConfirmButton: false,
        });
      } catch (e) {}
    }
  }

  function remove(id: number) {
    items.value = items.value.filter((i) => i.id !== id);
  }

  function updateQty(id: number, qty: number) {
    const found = items.value.find((i) => i.id === id);
    if (found) found.quantity = Math.max(1, Math.floor(qty));
  }

  function clear() {
    items.value = [];
  }

  const totalItems = computed(() => items.value.reduce((s, i) => s + i.quantity, 0));
  const totalPrice = computed(() => items.value.reduce((s, i) => s + i.price * i.quantity, 0));

  return { items, add, remove, updateQty, clear, totalItems, totalPrice };
}
