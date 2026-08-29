import { useEffect, useMemo, useState } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Header } from './src/components/Header';
import { SearchBar } from './src/components/SearchBar';
import { CategoryFilter, CategorySelection } from './src/components/CategoryFilter';
import { ProductGrid } from './src/components/ProductGrid';
import { CartPanel } from './src/components/CartPanel';
import { CheckoutModal } from './src/components/CheckoutModal';
import { ReceiptModal } from './src/components/ReceiptModal';
import { CATEGORIES, PRODUCTS } from './src/data/products';
import { useCart } from './src/hooks/useCart';
import { Sale } from './src/types';
import { colors, spacing } from './src/theme';
import { generateTransactionId } from './src/utils/format';

export default function App() {
  const { width } = useWindowDimensions();
  const cart = useCart();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategorySelection>('All');
  const [checkoutVisible, setCheckoutVisible] = useState(false);
  const [lastSale, setLastSale] = useState<Sale | null>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  const wideLayout = width >= 900;
  const numColumns = width >= 1280 ? 4 : width >= 900 ? 3 : width >= 560 ? 3 : 2;

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.sku.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [search, category]);

  const handleConfirmPayment = (tendered: number) => {
    const sale: Sale = {
      id: generateTransactionId(),
      lines: cart.lines,
      subtotal: cart.totals.subtotal,
      tax: cart.totals.tax,
      total: cart.totals.total,
      tendered,
      change: Math.round((tendered - cart.totals.total) * 100) / 100,
      createdAt: new Date(),
    };
    setLastSale(sale);
    setCheckoutVisible(false);
    cart.clear();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <Header itemCount={cart.totals.itemCount} now={now} />

      <View style={[styles.body, wideLayout ? styles.bodyWide : styles.bodyNarrow]}>
        <View style={styles.catalog}>
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter categories={CATEGORIES} selected={category} onSelect={setCategory} />
          <Text style={styles.resultCount}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </Text>
          <View style={styles.gridWrap}>
            <ProductGrid
              products={filteredProducts}
              numColumns={numColumns}
              onAdd={cart.addProduct}
            />
          </View>
        </View>

        <View style={[styles.cart, wideLayout ? styles.cartWide : styles.cartNarrow]}>
          <CartPanel
            lines={cart.lines}
            totals={cart.totals}
            onIncrement={cart.incrementLine}
            onDecrement={cart.decrementLine}
            onRemove={cart.removeLine}
            onClear={cart.clear}
            onCheckout={() => setCheckoutVisible(true)}
          />
        </View>
      </View>

      <CheckoutModal
        visible={checkoutVisible}
        totals={cart.totals}
        onCancel={() => setCheckoutVisible(false)}
        onConfirm={handleConfirmPayment}
      />
      <ReceiptModal sale={lastSale} onClose={() => setLastSale(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg,
  },
  bodyWide: {
    flexDirection: 'row',
  },
  bodyNarrow: {
    flexDirection: 'column',
  },
  catalog: {
    flex: 1,
    gap: spacing.md,
  },
  resultCount: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  gridWrap: {
    flex: 1,
  },
  cart: {
    minHeight: 0,
  },
  cartWide: {
    width: 380,
  },
  cartNarrow: {
    flex: 1,
    minHeight: 320,
  },
});
