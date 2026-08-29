import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Sale } from '../types';
import { colors, radius, spacing } from '../theme';
import { formatCurrency, formatDateTime } from '../utils/format';

interface ReceiptModalProps {
  sale: Sale | null;
  onClose: () => void;
}

export function ReceiptModal({ sale, onClose }: ReceiptModalProps) {
  if (!sale) return null;

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet} testID="receipt-modal">
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>✅</Text>
          </View>
          <Text style={styles.title}>Sale Complete</Text>
          <Text style={styles.txnId} testID="receipt-txn">
            {sale.id}
          </Text>

          <View style={styles.receipt}>
            <View style={styles.receiptHeader}>
              <Text style={styles.storeName}>FreshMart</Text>
              <Text style={styles.storeMeta}>{formatDateTime(sale.createdAt)}</Text>
            </View>
            <View style={styles.dashed} />
            <ScrollView style={styles.lines} contentContainerStyle={styles.linesContent}>
              {sale.lines.map((line) => (
                <View key={line.product.id} style={styles.lineRow}>
                  <Text style={styles.lineQty}>{line.quantity}×</Text>
                  <Text style={styles.lineName} numberOfLines={1}>
                    {line.product.name}
                  </Text>
                  <Text style={styles.lineAmount}>
                    {formatCurrency(line.product.price * line.quantity)}
                  </Text>
                </View>
              ))}
            </ScrollView>
            <View style={styles.dashed} />
            <ReceiptTotal label="Subtotal" value={formatCurrency(sale.subtotal)} />
            <ReceiptTotal label="Tax" value={formatCurrency(sale.tax)} />
            <ReceiptTotal label="Total" value={formatCurrency(sale.total)} strong />
            <ReceiptTotal label="Cash" value={formatCurrency(sale.tendered)} />
            <ReceiptTotal label="Change" value={formatCurrency(sale.change)} />
            <View style={styles.dashed} />
            <Text style={styles.thanks}>Thank you for shopping with us!</Text>
          </View>

          <Pressable style={styles.button} onPress={onClose} testID="new-sale-button">
            <Text style={styles.buttonText}>New Sale</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function ReceiptTotal({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View style={styles.totalRow}>
      <Text style={[styles.totalLabel, strong && styles.totalStrong]}>{label}</Text>
      <Text
        style={[styles.totalValue, strong && styles.totalStrong]}
        testID={strong ? 'receipt-total' : undefined}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  sheet: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeEmoji: {
    fontSize: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  txnId: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: -spacing.xs,
  },
  receipt: {
    width: '100%',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  receiptHeader: {
    alignItems: 'center',
    gap: 2,
  },
  storeName: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 1,
  },
  storeMeta: {
    fontSize: 12,
    color: colors.textMuted,
  },
  dashed: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    marginVertical: spacing.sm,
  },
  lines: {
    maxHeight: 200,
    width: '100%',
  },
  linesContent: {
    gap: spacing.xs,
  },
  lineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  lineQty: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
    minWidth: 28,
  },
  lineName: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  lineAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 14,
    color: colors.textMuted,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  totalStrong: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
  },
  thanks: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  button: {
    width: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  buttonText: {
    color: colors.textInverse,
    fontSize: 16,
    fontWeight: '800',
  },
});
