import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Category } from '../types';
import { colors, radius, spacing } from '../theme';

export type CategorySelection = Category | 'All';

interface CategoryFilterProps {
  categories: Category[];
  selected: CategorySelection;
  onSelect: (category: CategorySelection) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  const options: CategorySelection[] = ['All', ...categories];
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {options.map((option) => {
        const active = option === selected;
        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[styles.chip, active && styles.chipActive]}
            testID={`category-${option}`}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
  },
  chipTextActive: {
    color: colors.textInverse,
  },
});
