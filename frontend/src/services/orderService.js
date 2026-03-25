import { supabase } from './supabase';

export const orderService = {
  async createOrder(orderData, items) {
    if (!supabase || supabase.auth === undefined || !supabase.from || (supabase.auth?.getSession === undefined)) {
      throw new Error('Store is in maintenance mode. Orders cannot be placed at this time.');
    }
    // 1. Insert Order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: orderData.userId,
        total: orderData.total,
        status: 'pending',
        address_json: orderData.address,
        payment_id: orderData.paymentId,
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 2. Insert Order Items
    const orderItems = items.map(item => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.quantity,
      price: item.price,
      options_json: {
        metal: item.selectedMetal,
        stone: item.selectedStone,
        size: item.selectedSize,
      }
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) throw itemsError;

    return order;
  },

  async getUserOrders(userId) {
    const { data, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(name, images))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }
};
