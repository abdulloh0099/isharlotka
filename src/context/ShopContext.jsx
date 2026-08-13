import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';
import { PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';

const ShopContext = createContext();

const STORAGE_KEYS = {
  CART: 'qpick_cart_v1',
  FAVORITES: 'qpick_favorites_v1',
  LANG: 'qpick_lang_v1',
  MODEL: 'isharlotka_phone_model',
  ORDERS: 'isharlotka_orders_v1'
};

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cart State from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Favorites State from localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Language State
  const [language, setLanguageState] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.LANG) || 'ru';
    } catch {
      return 'ru';
    }
  });

  // Search Query State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModel, setSelectedModelState] = useState(() => localStorage.getItem(STORAGE_KEYS.MODEL) || 'Apple iPhone 14');
  const [orders, setOrders] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]'); } catch { return []; }
  });

  // Toast State
  const [toast, setToast] = useState(null);

  // Fetch API products on mount
  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      setLoading(true);
      try {
        const fetchedData = await fetchProducts();
        if (isMounted) {
          setProducts(fetchedData);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to load products:', err);
          setError('Не удалось загрузить некоторые товары');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites to localStorage', e);
    }
  }, [favorites]);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const setLanguage = (lang) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, lang);
    } catch (e) {
      console.error('Failed to save language', e);
    }
  };

  const setSelectedModel = (model) => {
    setSelectedModelState(model);
    localStorage.setItem(STORAGE_KEYS.MODEL, model);
  };

  const saveOrder = (customer) => {
    const order = {
      id: Math.floor(100000 + Math.random() * 900000), createdAt: new Date().toISOString(), status: 'accepted',
      model: selectedModel, customer,
      items: cart.map(({ product, quantity }) => ({ id: product.id, title: product.title, image: product.image, price: product.price, quantity })),
      total: getCartTotal()
    };
    const next = [order, ...orders];
    setOrders(next);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(next));
    clearCart();
    return order;
  };

  const addToCart = (product, quantity = 1, color = null) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            product,
            quantity,
            selectedColor: color || (product.colors && product.colors[0]) || null
          }
        ];
      }
    });

    showToast({ru:`${product.title} добавлен в корзину`,uz:`${product.title} savatga qo‘shildi`,en:`${product.title} added to cart`}[language], 'success');
  };

  const removeFromCart = (productId, color = null) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && (color === null || item.selectedColor === color)))
    );
    showToast({ru:'Товар удален из корзины',uz:'Mahsulot savatdan olib tashlandi',en:'Product removed from cart'}[language], 'info');
  };

  const updateQuantity = (productId, delta, color = null) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.product.id === productId && (color === null || item.selectedColor === color)) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartSubtotal = () => cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const getCartDiscountRate = () => {
    const subtotal = getCartSubtotal();
    if (subtotal >= 5000) return 15;
    if (subtotal >= 3000) return 10;
    if (subtotal >= 1500) return 5;
    return 0;
  };
  const getCartDiscount = () => Math.round(getCartSubtotal() * getCartDiscountRate() / 100);
  const getCartTotal = () => getCartSubtotal() - getCartDiscount();

  const toggleFavorite = (productId) => {
    const product = products.find((p) => p.id === productId);
    const title = product ? product.title : 'Product';

    setFavorites((prevFavs) => {
      if (prevFavs.includes(productId)) {
        showToast({ru:`${title} удален из избранного`,uz:`${title} sevimlilardan olib tashlandi`,en:`${title} removed from favorites`}[language], 'info');
        return prevFavs.filter((id) => id !== productId);
      } else {
        showToast({ru:`${title} добавлен в избранное`,uz:`${title} sevimlilarga qo‘shildi`,en:`${title} added to favorites`}[language], 'success');
        return [...prevFavs, productId];
      }
    });
  };

  const isFavorite = (productId) => {
    return favorites.includes(productId);
  };

  const getFavoritesCount = () => {
    return favorites.length;
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        loading,
        error,
        cart,
        favorites,
        language,
        searchQuery,
        selectedModel,
        orders,
        toast,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartCount,
        getCartSubtotal,
        getCartDiscountRate,
        getCartDiscount,
        getCartTotal,
        toggleFavorite,
        isFavorite,
        getFavoritesCount,
        setSearchQuery,
        setLanguage,
        setSelectedModel,
        saveOrder,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
