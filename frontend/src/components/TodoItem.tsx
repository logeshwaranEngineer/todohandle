import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = {
  item: any;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ item, onToggle, onDelete }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => onToggle(item.id, !item.completed)}
        style={styles.left}
      >
        <Text style={[styles.title, item.completed && styles.completed]}>
          {item.title}
        </Text>
        {item.description ? (
          <Text style={styles.desc}>{item.description}</Text>
        ) : null}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.delete}>
        <Text>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 10, alignItems: 'center' },
  left: { flex: 1 },
  title: { fontSize: 16 },
  desc: { fontSize: 12, color: '#666' },
  completed: { textDecorationLine: 'line-through', color: '#999' },
  delete: { padding: 8 }
});
