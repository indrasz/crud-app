import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ExternalLink } from '@/components/external-link';

// Post data structure interface
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export default function PostDetailScreen() {
  // Get post ID from URL parameters
  const { id } = useLocalSearchParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch specific post data by ID
  const fetchPost = useCallback(async () => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      const data: Post = await response.json();
      setPost(data);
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

  // Handle post deletion with confirmation dialog
  const handleDelete = () => {
    Alert.alert(
      'Delete Post',
      'Are you sure you want to delete this post?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              // Simulated delete request to API
              await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: 'DELETE',
              });
              
              Alert.alert(
                'Success',
                'Post deleted successfully (simulated)',
                [
                  {
                    text: 'OK',
                    onPress: () => router.back(),
                  },
                ]
              );
            } catch (error) {
              Alert.alert('Error', 'Failed to delete post');
              console.error(error);
            }
          },
        },
      ]
    );
  };

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <ThemedText>Loading post details...</ThemedText>
      </View>
    );
  }

  // Show not found state if post doesn't exist
  if (!post) {
    return (
      <View style={styles.centered}>
        <ThemedText type="title">Post not found</ThemedText>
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
          name="doc.text"
          style={styles.headerImage}
        />
      }>
      {/* Post header with ID and user metadata */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Post #{post.id}</ThemedText>
        <ThemedText style={styles.meta}>User ID: {post.userId}</ThemedText>
      </ThemedView>

      {/* Post content section */}
      <ThemedView style={styles.content}>
        {/* Post title display */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Title
        </ThemedText>
        <ThemedView style={styles.card}>
          <ThemedText>{post.title}</ThemedText>
        </ThemedView>

        {/* Post body/content display */}
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Content
        </ThemedText>
        <ThemedView style={styles.card}>
          <ThemedText>{post.body}</ThemedText>
        </ThemedView>

        {/* External link to view post on JSONPlaceholder */}
        <ExternalLink href={`https://jsonplaceholder.typicode.com/posts/${post.id}`}>
          <ThemedText type="link">View on JSONPlaceholder →</ThemedText>
        </ExternalLink>
      </ThemedView>

      {/* Action buttons for post management */}
      <ThemedView style={styles.actions}>
        <ThemedView 
          style={[styles.actionButton, styles.editButton]} 
          onTouchEnd={() => router.push(`/post/edit?id=${post.id}`)}
        >
          <ThemedText style={styles.actionButtonText}>✏️ Edit Post</ThemedText>
        </ThemedView>
        
        <ThemedView 
          style={[styles.actionButton, styles.deleteButton]} 
          onTouchEnd={handleDelete}
        >
          <ThemedText style={styles.actionButtonText}>🗑️ Delete Post</ThemedText>
        </ThemedView>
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
  meta: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 4,
  },
  content: {
    gap: 16,
  },
  sectionTitle: {
    marginBottom: 8,
  },
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginBottom: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 32,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  deleteButton: {
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});