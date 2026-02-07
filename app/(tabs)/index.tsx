import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { ExternalLink } from '@/components/external-link';

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function HomeScreen() {
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentPosts();
  }, []);

  const fetchRecentPosts = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
      const data = await response.json();
      setRecentPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">CRUD Demo App</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Using JSONPlaceholder API</ThemedText>
        <ThemedText>
          This app demonstrates CRUD operations using a free public API. 
          Note: Changes are simulated and won&apos;t persist on the server.
        </ThemedText>
        <ExternalLink href="https://jsonplaceholder.typicode.com/">
          <ThemedText type="link">Visit JSONPlaceholder API</ThemedText>
        </ExternalLink>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Recent Posts</ThemedText>
        {loading ? (
          <ThemedText>Loading posts...</ThemedText>
        ) : (
          recentPosts.map((post) => (
            <ThemedView key={post.id} style={styles.postItem}>
              <ThemedText type="defaultSemiBold">{post.title}</ThemedText>
              <ThemedText numberOfLines={2}>{post.body}</ThemedText>
            </ThemedView>
          ))
        )}
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">CRUD Operations</ThemedText>
        <ThemedView style={styles.operationItem}>
          <ThemedText type="defaultSemiBold">• CREATE:</ThemedText>
          <ThemedText>Add new posts</ThemedText>
        </ThemedView>
        <ThemedView style={styles.operationItem}>
          <ThemedText type="defaultSemiBold">• READ:</ThemedText>
          <ThemedText>View all posts</ThemedText>
        </ThemedView>
        <ThemedView style={styles.operationItem}>
          <ThemedText type="defaultSemiBold">• UPDATE:</ThemedText>
          <ThemedText>Edit existing posts</ThemedText>
        </ThemedView>
        <ThemedView style={styles.operationItem}>
          <ThemedText type="defaultSemiBold">• DELETE:</ThemedText>
          <ThemedText>Remove posts</ThemedText>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Quick Actions</ThemedText>
        <Link href="/post/create" asChild>
          <ThemedText type="link" style={styles.actionLink}>
            ➕ Create New Post
          </ThemedText>
        </Link>
        <Link href="/posts" asChild>
          <ThemedText type="link" style={styles.actionLink}>
            📋 View All Posts
          </ThemedText>
        </Link>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 24,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  postItem: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  operationItem: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  actionLink: {
    marginVertical: 4,
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
  },
});