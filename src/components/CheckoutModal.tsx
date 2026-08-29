import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { CartTotals } from '../hooks/useCart';
import { colors, radius, spacing } from '../theme';
import { formatCurrency } from '../utils/format';

interface CheckoutModalProps {
  visible: boolean;
  totals: CartTotals;
  onCancel: () => void;
  onConfirm: (tendered: number) => void;
}

const QUICK_CASH = [1, 5, 10, 20, 50, 100];

export function CheckoutModal({ visible, totals, onCancel, onConfirm }: CheckoutModalProps) {
  const [tenderedText, setTenderedText] = useState('');

  const tendered = useMemo(() => {
    const parsed = parseFloat(tenderedText);
    return Number.isFinite(parsed) ? parsed : 0;
  }, [tenderedText]);

  const change = Math.round((tendered - totals.total) * 100) / 100;
  const sufficient = tendered >= totals.total && totals.total > 0;

  const handleConfirm = () => {
    if (!sufficient) return;
    onConfirm(tendered);
    setTenderedText('');
  };

  const handleCancel = () => {
    setTenderedText('');
    onCancel();
  };

  const setExact = () => setTenderedText(totals.total.toFixed(2));
  const addCash = (amount: number) =>
    setTenderedText((prev) => {
      const current = parseFloat(prev);
      const base = Number.isFinite(current) ? current : 0;
      return (base + amount).toFixed(2);
    });

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleCancel}>
      <View style={styles.backdrop}>
        <View style={styles.sheet} testID="checkout-modal">
          <Text style={styles.title}>Payment</Text>
          <Text style={styles.subtitle}>Cash payment · {formatCurrency(totals.total)} due</Text>

          <View style={styles.amountBox}>
            <Text style={styles.amountLabel}>Amount tendered</Text>
            <View style={styles.amountInputRow}>
              <Text style={styles.currencySign}>$</Text>
              <TextInput
                style={styles.amountInput}
                value={tenderedText}
                onChangeText={setTenderedText}
                placeholder="0.00"
                placeholderTextColor={colors.textMuted}
                keyboardType="decimal-pad"
                inputMode="decimal"
                testID="tendered-input"
              />
            </View>
          </View>

          <View style={styles.quickRow}>
            <Pressable style={styles.quickChip} onPress={setExact} testID="exact-cash">
              <Text style={styles.quickChipText}>Exact</Text>
            </Pressable>
            {QUICK_CASH.map((amount) => (
              <Pressable
                key={amount}
                style={styles.quickChip}
                onPress={() => addCash(amount)}
                testID={`quick-cash-${amount}`}
              >
                <Text style={styles.quickChipText}>+${amount}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.changeRow}>
            <Text style={styles.changeLabel}>Change due</Text>
            <Text
              style={[styles.changeValue, change < 0 && styles.changeValueNegative]}
              testID="change-due"
            >
              {change >= 0 ? formatCurrency(change) : formatCurrency(0)}
            </Text>
          </View>
          {!sufficient && tenderedText.length > 0 && (
            <Text style={styles.warning}>Amount tendered is less than the total due.</Text>
          )}

          <View style={styles.actions}>
            <Pressable style={[styles.button, styles.cancelButton]} onPress={handleCancel}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.confirmButton, !sufficient && styles.confirmDisabled]}
              onPress={handleConfirm}
              disabled={!sufficient}
              testID="confirm-payment"
            >
              <Text style={styles.confirmButtonText}>Complete Sale</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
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
    maxWidth: 440,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    padding: spacing.xl,
    gap: spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: -spacing.sm,
  },
  amountBox: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  amountLabel: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  amountInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySign: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginRight: spacing.xs,
  },
  amountInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    paddingVertical: spacing.xs,
  },
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  quickChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.primarySoft,
  },
  quickChipText: {
    color: colors.primaryDark,
    fontWeight: '700',
    fontSize: 14,
  },
  changeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
  },
  changeLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  changeValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primaryDark,
  },
  changeValueNegative: {
    color: colors.danger,
  },
  warning: {
    color: colors.danger,
    fontSize: 13,
    marginTop: -spacing.xs,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cancelButtonText: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 15,
  },
  confirmButton: {
    backgroundColor: colors.primary,
  },
  confirmDisabled: {
    backgroundColor: colors.border,
  },
  confirmButtonText: {
    color: colors.textInverse,
    fontWeight: '800',
    fontSize: 15,
  },
});
