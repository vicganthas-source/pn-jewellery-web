import { supabase } from './supabase';

/**
 * Utility for Supabase Storage
 */
export const storageService = {
  /**
   * Get public URL for a file in a bucket
   * @param {string} bucket - Bucket name (e.g. 'products', 'hero')
   * @param {string} path - File path within bucket
   */
  getPublicUrl(bucket, path) {
    if (!path) return '';
    // If it's already a full URL, return as is
    if (path.startsWith('http')) return path;
    
    // If it's a local path, return as is (for dev fallback)
    if (path.startsWith('/')) return path;

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },

  /**
   * Resolve an image source - prioritizing Supabase storage if the path doesn't look like a local asset
   */
  resolveAsset(path, bucket = 'products') {
    if (!path) return '/placeholder-jewelry.jpg';
    return this.getPublicUrl(bucket, path);
  }
};
