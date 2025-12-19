import { ref } from 'vue';

type Toast = { id: number; type: 'info'|'success'|'error'; message: string };

const toasts = ref<Toast[]>([]);
let nextId = 1;

export function useToast() {
  function add(type: Toast['type'], message: string, timeout = 5000) {
    const t = { id: nextId++, type, message };
    toasts.value.push(t);
    if (timeout > 0) setTimeout(() => remove(t.id), timeout);
    return t.id;
  }

  function success(message: string, timeout = 4000) { return add('success', message, timeout); }
  function info(message: string, timeout = 4000) { return add('info', message, timeout); }
  function error(message: string, timeout = 6000) { return add('error', message, timeout); }

  function remove(id: number) {
    const idx = toasts.value.findIndex((t) => t.id === id);
    if (idx !== -1) toasts.value.splice(idx, 1);
  }

  return { toasts, add, success, info, error, remove };
}

export default useToast;
