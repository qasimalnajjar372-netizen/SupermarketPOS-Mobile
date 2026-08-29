import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { colors, spacing } from '../theme';

interface ProductGridProps {
  products: Product[];
  numColumns: number;
  onAdd: (product: Product) => void;
}

export function ProductGrid({ products, numColumns, onAdd }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🔎</Text>
        <Text style={styles.emptyTitle}>No products found</Text>
        <Text style={styles.emptyText}>Try a different search or category.</Text>
      </View>
    );
  }

  return (
    <FlatList
      key={`cols-${numColumns}`}
      data={products}
      keyExtractor={(item) => item.id}
      numColumns={numColumns}
      columnWrapperStyle={numColumns > 1 ? styles.column : undefined}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <ProductCard product={item} onAdd={onAdd} />}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  column: {
    gap: spacing.md,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xl * 2,
  },
  emptyEmoji: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textMuted,
  },
});
