import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatDateLabel } from '../utils/dates';

export default function DateStrip({ dateRange, selectedDate, onSelectDate }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.dateStrip}
      contentContainerStyle={styles.dateStripContent}
    >
      {dateRange.map((dateStr) => {
        const { weekday, dayNum } = formatDateLabel(dateStr);
        const selected = dateStr === selectedDate;
        return (
          <TouchableOpacity
            key={dateStr}
            style={[styles.dateChip, selected && styles.dateChipSelected]}
            onPress={() => onSelectDate(dateStr)}
          >
            <Text style={[styles.dateWeekday, selected && styles.dateTextSelected]}>
              {weekday}
            </Text>
            <Text style={[styles.dateNum, selected && styles.dateTextSelected]}>
              {dayNum}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  dateStrip: {
    maxHeight: 64,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  dateStripContent: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    alignItems: 'center',
  },
  dateChip: {
    width: 44,
    height: 52,
    borderRadius: 10,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f7',
  },
  dateChipSelected: {
    backgroundColor: '#208AEF',
  },
  dateWeekday: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
  },
  dateNum: {
    fontSize: 16,
    color: '#1a1a1a',
    fontWeight: '700',
    marginTop: 2,
  },
  dateTextSelected: {
    color: '#fff',
  },
});
