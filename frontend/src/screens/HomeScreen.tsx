import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, Text } from 'react-native';
import { createTodo, deleteTodo, getTodos, updateTodo } from '../api/todoApi';
import TodoItem from '../components/TodoItem';
import TodoForm from '../components/TodoForm';

export default function HomeScreen() {
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (e) {
      console.warn(e);
      alert('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (title: string, description?: string) => {
    try {
      const res = await createTodo({ title, description });
      setTodos(prev => [res.data, ...prev]);
    } catch (e) {
      console.warn(e);
      alert('Failed to add todo');
    }
  };

  const handleToggle = async (id: string, completed: boolean) => {
    try {
      const res = await updateTodo(id, { completed });
      setTodos(prev => prev.map(t => (t.id === id ? res.data : t)));
    } catch (e) {
      console.warn(e);
      alert('Failed to update todo');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (e) {
      console.warn(e);
      alert('Failed to delete todo');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <TodoForm onSubmit={handleAdd} />
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        renderItem={({ item }) => (
          <TodoItem item={item} onToggle={handleToggle} onDelete={handleDelete} />
        )}
        ListEmptyComponent={<Text style={{padding: 20}}>No todos yet.</Text>}
      />
    </View>
  );
}
