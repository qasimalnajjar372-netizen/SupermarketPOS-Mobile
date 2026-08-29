import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme';
import { formatDateTime } from '../utils/format';

interface HeaderProps {
  itemCount: number;
  now: Date;
}

export function Header({ itemCount, now }: HeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🛒</Text>
        </View>
        <View>
          <Text style={styles.title}>FreshMart POS</Text>
          <Text style={styles.subtitle}>Register 1 · Cashier: Alex</Text>
        </View>
      </View>
      <View style={styles.meta}>
        <Text style={styles.clock}>{formatDateTime(now)}</Text>
        <View style={styles.itemsBadge}>
          <Text style={styles.itemsBadgeText} testID="header-item-count">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textMuted,
  },
  meta: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  clock: {
    fontSize: 13,
    color: colors.textMuted,
  },
  itemsBadge: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  itemsBadgeText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 13,
  },
});
