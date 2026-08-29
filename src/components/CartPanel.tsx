import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CartLine } from '../types';
import { CartTotals } from '../hooks/useCart';
import { colors, radius, spacing } from '../theme';
import { formatCurrency } from '../utils/format';

interface CartPanelProps {
  lines: CartLine[];
  totals: CartTotals;
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
  onCheckout: () => void;
}

export function CartPanel({
  lines,
  totals,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onCheckout,
}: CartPanelProps) {
  const empty = lines.length === 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Current Sale</Text>
        {!empty && (
          <Pressable onPress={onClear} testID="clear-cart" hitSlop={8}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        )}
      </View>

      {empty ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🧺</Text>
          <Text style={styles.emptyTitle}>Cart is empty</Text>
          <Text style={styles.emptyText}>Tap a product to add it to the sale.</Text>
        </View>
      ) : (
        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {lines.map((line) => (
            <View key={line.product.id} style={styles.line} testID={`cart-line-${line.product.id}`}>
              <Text style={styles.lineEmoji}>{line.product.emoji}</Text>
              <View style={styles.lineInfo}>
                <Text style={styles.lineName} numberOfLines={1}>
                  {line.product.name}
                </Text>
                <Text style={styles.lineMeta}>
                  {formatCurrency(line.product.price)} each
                </Text>
              </View>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => onDecrement(line.product.id)}
                  style={styles.stepButton}
                  testID={`decrement-${line.product.id}`}
                >
                  <Text style={styles.stepButtonText}>−</Text>
                </Pressable>
                <Text style={styles.qty} testID={`qty-${line.product.id}`}>
                  {line.quantity}
                </Text>
                <Pressable
                  onPress={() => onIncrement(line.product.id)}
                  style={styles.stepButton}
                  testID={`increment-${line.product.id}`}
                >
                  <Text style={styles.stepButtonText}>+</Text>
                </Pressable>
              </View>
              <View style={styles.lineRight}>
                <Text style={styles.lineTotal}>
                  {formatCurrency(line.product.price * line.quantity)}
                </Text>
                <Pressable onPress={() => onRemove(line.product.id)} hitSlop={6}>
                  <Text style={styles.removeText}>Remove</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>
      )}

      <View style={styles.summary}>
        <SummaryRow label="Subtotal" value={formatCurrency(totals.subtotal)} />
        <SummaryRow label="Tax (8%)" value={formatCurrency(totals.tax)} />
        <View style={styles.divider} />
        <SummaryRow label="Total" value={formatCurrency(totals.total)} emphasize />
        <Pressable
          onPress={onCheckout}
          disabled={empty}
          style={[styles.checkoutButton, empty && styles.checkoutButtonDisabled]}
          testID="checkout-button"
        >
          <Text style={styles.checkoutButtonText}>
            {empty ? 'Add items to checkout' : `Charge ${formatCurrency(totals.total)}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function SummaryRow({
  label,
  value,
  emphasize,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <View style={styles.summaryRow}>
      <Text style={[styles.summaryLabel, emphasize && styles.summaryLabelStrong]}>{label}</Text>
      <Text
        style={[styles.summaryValue, emphasize && styles.summaryValueStrong]}
        testID={emphasize ? 'cart-total' : undefined}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  clearText: {
    color: colors.danger,
    fontWeight: '600',
    fontSize: 14,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    padding: spacing.xl,
  },
  emptyEmoji: {
    fontSize: 36,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  emptyText: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  lineEmoji: {
    fontSize: 24,
  },
  lineInfo: {
    flex: 1,
  },
  lineName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  lineMeta: {
    fontSize: 12,
    color: colors.textMuted,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  stepButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 20,
  },
  qty: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  lineRight: {
    alignItems: 'flex-end',
    minWidth: 64,
  },
  lineTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
  },
  removeText: {
    fontSize: 12,
    color: colors.danger,
  },
  summary: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
    backgroundColor: colors.surfaceMuted,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textMuted,
  },
  summaryLabelStrong: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  summaryValueStrong: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primaryDark,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.xs,
  },
  checkoutButton: {
    marginTop: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  checkoutButtonDisabled: {
    backgroundColor: colors.border,
  },
  checkoutButtonText: {
    color: colors.textInverse,
    fontSize: 16,
    fontWeight: '800',
  },
});
