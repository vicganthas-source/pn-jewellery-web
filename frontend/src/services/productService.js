import { supabase } from './supabase';
import { products, categories as mockCategories } from '../data/products';

export const productService = {
  async getCategories() {
    try {
      if (!supabase || !supabase.from || supabase.auth === undefined) throw new Error('Supabase not configured');
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('id', { ascending: true });
      
      if (error || !data || data.length === 0) throw error || new Error('No data');
      return data;
    } catch (e) {
      console.warn('Using mock categories fallback');
      return mockCategories;
    }
  },

  async getProducts(filters = {}) {
    try {
      if (!supabase || !supabase.from || supabase.auth === undefined) throw new Error('Supabase not configured');
      
      let query = supabase.from('products').select('*, categories!inner(*)');

      if (filters.category && filters.category !== 'all') {
        query = query.eq('categories.slug', filters.category);
      }
      if (filters.isFeatured) {
        query = query.eq('is_featured', true);
      }
      if (filters.minPrice) {
        query = query.gte('price', filters.minPrice);
      }
      if (filters.maxPrice) {
        query = query.lte('price', filters.maxPrice);
      }

      if (filters.sortBy) {
        const parts = filters.sortBy.split(':');
        if (parts.length === 2) {
          query = query.order(parts[0], { ascending: parts[1] === 'asc' });
        } else {
          query = query.order('created_at', { ascending: false });
        }
      } else {
        query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query;
      if (error || !data || data.length === 0) throw error || new Error('No data');
      return data;
    } catch (e) {
      console.warn('Using mock products fallback');
      let result = [...products];
      
      if (filters.category && filters.category !== 'all') {
        result = result.filter(p => p.category === filters.category);
      }
      if (filters.isFeatured) {
        result = result.filter(p => p.is_featured);
      }
      if (filters.minPrice) {
        result = result.filter(p => p.price >= filters.minPrice);
      }
      if (filters.maxPrice) {
        result = result.filter(p => p.price <= filters.maxPrice);
      }

      if (filters.sortBy) {
        const [field, order] = filters.sortBy.split(':');
        result.sort((a, b) => {
          if (order === 'asc') return a[field] > b[field] ? 1 : -1;
          return a[field] < b[field] ? 1 : -1;
        });
      }

      // Ensure mock data has the joined categories structure needed by components
      return result.map(p => ({
        ...p,
        categories: mockCategories.find(c => c.slug === p.category)
      }));
    }
  },

  async getProductBySlug(slug) {
    try {
      if (!supabase || !supabase.from) throw new Error('Supabase not available');
      
      const { data, error } = await supabase
        .from('products')
        .select('*, categories(name, slug)')
        .eq('slug', slug)
        .single();
      
      if (error || !data) throw error || new Error('Product not found');
      return data;
    } catch (error) {
      console.warn('Using mock product fallback');
      const mockProduct = products.find(p => p.slug === slug);
      if (mockProduct) {
        // Ensure categories is joined as the component expects
        return {
          ...mockProduct,
          categories: mockCategories.find(c => c.slug === mockProduct.category)
        };
      }
      return null;
    }
  }
};
