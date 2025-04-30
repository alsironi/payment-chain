import { computed, signal } from '@angular/core';
import { Product } from '../../core/models/product.model';

export const productsSignal = signal<Product[]>([]);
export const productLoadingSignal = signal(false);
export const productErrorSignal = signal('');
export const productQuerySignal = signal('');
export const productCount = computed(() => productsSignal().length);
export const activeProductCount = computed(() => productsSignal().filter((p) => p.active).length);
export const filteredProducts = computed(() => {
  const q = productQuerySignal().trim().toLowerCase();
  if (!q) return productsSignal();
  return productsSignal().filter(
    (p) => p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q)
  );
});
