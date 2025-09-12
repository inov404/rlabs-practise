import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartStore {
  items: CartItem[];
  itemsCount: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      itemsCount: 0,
      totalPrice: 0,

      addItem: (item) => {
        const { items } = get();
        const existingItem = items.find(i => i.id === item.id);
        
        if (existingItem) {
          set(state => ({
            items: state.items.map(i =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
            itemsCount: state.itemsCount + 1,
            totalPrice: state.totalPrice + item.price
          }));
        } else {
          set(state => ({
            items: [...state.items, { ...item, quantity: 1 }],
            itemsCount: state.itemsCount + 1,
            totalPrice: state.totalPrice + item.price
          }));
        }
      },

      removeItem: (id) => {
        set(state => {
          const item = state.items.find(i => i.id === id);
          if (!item) return state;
          
          return {
            items: state.items.filter(i => i.id !== id),
            itemsCount: state.itemsCount - item.quantity,
            totalPrice: state.totalPrice - (item.price * item.quantity)
          };
        });
      },

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set(state => {
          const item = state.items.find(i => i.id === id);
          if (!item) return state;

          const quantityDiff = quantity - item.quantity;
          return {
            items: state.items.map(i =>
              i.id === id ? { ...i, quantity } : i
            ),
            itemsCount: state.itemsCount + quantityDiff,
            totalPrice: state.totalPrice + (item.price * quantityDiff)
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          itemsCount: 0,
          totalPrice: 0
        });
      }
    }),
    {
      name: 'cart-storage',
    }
  )
);
