import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

type Props = {
  onSubmit: (title: string, description?: string) => void;
};

export default function TodoForm({ onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const submit = () => {
    if (!title.trim()) return alert('Title is required');
    onSubmit(title.trim(), description.trim() || undefined);
    setTitle('');
    setDescription('');
  };

  return (
    <View style={{ padding: 10 }}>
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 6 }}
      />
      <TextInput
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        style={{ borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 6 }}
      />
      <Button title="Add ToDo" onPress={submit} />
    </View>
  );
}
