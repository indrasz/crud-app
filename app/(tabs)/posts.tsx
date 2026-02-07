import { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { Link } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ExternalLink } from '@/components/external-link';
import { IconSymbol } from '@/components/ui/icon-symbol';

// Post data structure interface
interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export default function PostsScreen() {
  // State for posts data and loading states
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Fetch posts from API with pagination
  const fetchPosts = useCallback(async (pageNum: number = 1, isRefreshing: boolean = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const limit = 10;
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${pageNum}&_limit=${limit}`
      );
      const data = await response.json();
      
      // Update posts based on action type
      if (isRefreshing || pageNum === 1) {
        setPosts(data);
      } else {
        setPosts(prev => [...prev, ...data]);
      }
      
      // Check if more data is available
      if (data.length < limit) {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  // Initial data fetch on component mount
  useEffect(() => {
    fetchPosts(1);
  }, [fetchPosts]);

  // Handle pull-to-refresh action
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    fetchPosts(1, true);
  }, [fetchPosts]);

  // Load more posts for pagination
  const loadMore = useCallback(() => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchPosts(nextPage);
    }
  }, [page, loadingMore, hasMore, fetchPosts]);

  // Delete post from list
  const handleDelete = async (id: number) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: 'DELETE',
      });
      setPosts(posts.filter(post => post.id !== id));
    } catch (error) {
      console.error('Failed to delete post:', error);
    }
  };

  // Show loading indicator on initial load
  if (loading && page === 1) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <ThemedText>Loading posts...</ThemedText>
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
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
      refreshing={refreshing}
      onRefresh={onRefresh}
    >
      {/* Header section with title and create button */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Posts ({posts.length})</ThemedText>
        <Link href="/post/create" asChild>
          <TouchableOpacity style={styles.createButton}>
            <ThemedText style={styles.createButtonText}>+ New Post</ThemedText>
          </TouchableOpacity>
        </Link>
      </ThemedView>

      {/* Info section with API documentation link */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          Showing {posts.length} posts from JSONPlaceholder API
        </ThemedText>
        <ExternalLink href="https://jsonplaceholder.typicode.com/guide/">
          <ThemedText type="link">API Documentation</ThemedText>
        </ExternalLink>
      </ThemedView>

      {/* Posts list or empty state */}
      {posts.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <ThemedText>No posts found</ThemedText>
        </ThemedView>
      ) : (
        <>
          {/* Render each post card */}
          {posts.map((item, index) => (
            <ThemedView key={`${item.id}-${index}-${page}`} style={styles.postCard}>
              <View style={styles.postHeader}>
                <ThemedText type="defaultSemiBold" numberOfLines={1} style={styles.postTitle}>
                  {item.title}
                </ThemedText>
              </View>
              <ThemedText numberOfLines={2} style={styles.postBody}>
                {item.body}
              </ThemedText>
              <View style={styles.postFooter}>
                {/* Post metadata */}
                <View style={styles.postMetaContainer}>
                  <ThemedText style={styles.postMeta}>ID: {item.id}</ThemedText>
                  <ThemedText style={styles.postMeta}>User: {item.userId}</ThemedText>
                </View>
                {/* Action buttons for each post */}
                <View style={styles.postActions}>
                  <Link href={`/post/${item.id}`} asChild>
                    <TouchableOpacity style={[styles.actionButton, styles.viewButton]}>
                      <ThemedText style={styles.actionButtonText}>View</ThemedText>
                    </TouchableOpacity>
                  </Link>
                  <Link href={`/post/edit?id=${item.id}`} asChild>
                    <TouchableOpacity style={[styles.actionButton, styles.editButton]}>
                      <ThemedText style={styles.actionButtonText}>Edit</ThemedText>
                    </TouchableOpacity>
                  </Link>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => handleDelete(item.id)}
                  >
                    <ThemedText style={styles.actionButtonText}>Delete</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            </ThemedView>
          ))}
          
          {/* Pagination controls */}
          {loadingMore ? (
            <ThemedView style={styles.loadingMoreContainer}>
              <ActivityIndicator size="small" />
              <ThemedText style={styles.loadingMoreText}>Loading more posts...</ThemedText>
            </ThemedView>
          ) : hasMore ? (
            <TouchableOpacity 
              style={styles.loadMoreButton}
              onPress={loadMore}
              disabled={loadingMore}
            >
              <ThemedText style={styles.loadMoreButtonText}>Load More Posts</ThemedText>
            </TouchableOpacity>
          ) : (
            <ThemedView style={styles.noMoreContainer}>
              <ThemedText style={styles.noMoreText}>No more posts</ThemedText>
            </ThemedView>
          )}
        </>
      )}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  createButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(33, 150, 243, 0.15)',
    minHeight: 40,
    justifyContent: 'center',
  },
  createButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2196F3',
  },
  stepContainer: {
    gap: 8,
    marginBottom: 16,
  },
  postCard: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  postHeader: {
    marginBottom: 12,
  },
  postTitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  postBody: {
    marginBottom: 16,
    lineHeight: 20,
    fontSize: 14,
  },
  postFooter: {
    gap: 12,
  },
  postMetaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  postMeta: {
    fontSize: 12,
    opacity: 0.7,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    minHeight: 36,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 70,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  viewButton: {
    backgroundColor: 'rgba(33, 150, 243, 0.15)',
  },
  editButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
  },
  deleteButton: {
    backgroundColor: 'rgba(244, 67, 54, 0.15)',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingMoreContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 12,
  },
  loadingMoreText: {
    fontSize: 14,
    opacity: 0.7,
  },
  loadMoreButton: {
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(33, 150, 243, 0.3)',
  },
  loadMoreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2196F3',
  },
  noMoreContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noMoreText: {
    fontSize: 14,
    opacity: 0.7,
  },
});