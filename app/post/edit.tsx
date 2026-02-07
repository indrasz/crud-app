import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

// Post data structure interface
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export default function EditPostScreen() {
  // Get post ID from URL parameters
  const { id } = useLocalSearchParams<{ id: string }>();
  
  // Form state for editing post
  const [form, setForm] = useState({
    title: '',
    body: '',
    userId: '1',
  });
  const [loading, setLoading] = useState(true);      // Initial data loading state
  const [saving, setSaving] = useState(false);       // Form submission loading state
  const [errors, setErrors] = useState<Record<string, string>>({}); // Validation errors

  // Fetch existing post data for editing
  const fetchPost = useCallback(async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      const data: Post = await response.json();
      // Populate form with existing post data
      setForm({
        title: data.title,
        body: data.body,
        userId: data.userId.toString(),
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch post');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Fetch post data on component mount
  useEffect(() => {
    if (id) {
      fetchPost();
    }
  }, [id, fetchPost]);

  // Validate form inputs before submission
  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!form.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!form.body.trim()) {
      newErrors.body = 'Content is required';
    }
    
    if (!form.userId.trim() || isNaN(parseInt(form.userId))) {
      newErrors.userId = 'Valid User ID is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit updated post data
  const handleSubmit = async () => {
    if (!validate()) return;

    setSaving(true);
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...form,
          id: parseInt(id!),
          userId: parseInt(form.userId),
        }),
      });

      if (response.ok) {
        Alert.alert(
          'Success',
          'Post updated successfully (simulated)',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ]
        );
      } else {
        throw new Error('Failed to update post');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update post');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  // Show loading state while fetching post data
  if (loading) {
    return (
      <View style={styles.centered}>
        <ThemedText>Loading post...</ThemedText>
      </View>
    );
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="pencil"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Edit Post #{id}</ThemedText>
      </ThemedView>

      {/* Form section for editing post */}
      <ThemedView style={styles.form}>
        {/* Title input field */}
        <View style={styles.inputGroup}>
          <ThemedText style={styles.label}>Title *</ThemedText>
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            value={form.title}
            onChangeText={(text) => {
              setForm({ ...form, title: text });
              if (errors.title) setErrors({ ...errors, title: '' });
            }}
            placeholder="Enter post title"
            placeholderTextColor="#999"
            editable={!saving}
          />
          {errors.title && <ThemedText style={styles.errorText}>{errors.title}</ThemedText>}
        </View>

        {/* Content text area */}
        <View style={styles.inputGroup}>
          <ThemedText style={styles.label}>Content *</ThemedText>
          <TextInput
            style={[styles.input, styles.textArea, errors.body && styles.inputError]}
            value={form.body}
            onChangeText={(text) => {
              setForm({ ...form, body: text });
              if (errors.body) setErrors({ ...errors, body: '' });
            }}
            placeholder="Enter post content"
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            editable={!saving}
          />
          {errors.body && <ThemedText style={styles.errorText}>{errors.body}</ThemedText>}
        </View>

        {/* User ID input field */}
        <View style={styles.inputGroup}>
          <ThemedText style={styles.label}>User ID *</ThemedText>
          <TextInput
            style={[styles.input, errors.userId && styles.inputError]}
            value={form.userId}
            onChangeText={(text) => {
              setForm({ ...form, userId: text });
              if (errors.userId) setErrors({ ...errors, userId: '' });
            }}
            placeholder="Enter user ID"
            placeholderTextColor="#999"
            keyboardType="numeric"
            editable={!saving}
          />
          {errors.userId && <ThemedText style={styles.errorText}>{errors.userId}</ThemedText>}
        </View>

        {/* Form action buttons */}
        <View style={styles.buttonGroup}>
          <ThemedView style={[styles.button, styles.cancelButton]} onTouchEnd={() => router.back()}>
            <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
          </ThemedView>
          
          <ThemedView style={[styles.button, styles.submitButton]} onTouchEnd={handleSubmit}>
            <ThemedText style={styles.submitButtonText}>
              {saving ? 'Updating...' : 'Update Post'}
            </ThemedText>
          </ThemedView>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    marginBottom: 24,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  inputError: {
    borderColor: '#ff3b30',
  },
  textArea: {
    minHeight: 100,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 14,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});