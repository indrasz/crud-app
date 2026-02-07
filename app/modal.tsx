import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ModalScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">CRUD Operations</ThemedText>
      
      <ThemedText style={styles.description}>
        This app demonstrates complete CRUD operations using JSONPlaceholder API.
      </ThemedText>

      <Link href="/posts" asChild>
        <ThemedText type="link" style={styles.link}>
          📋 View All Posts
        </ThemedText>
      </Link>
      
      <Link href="/post/create" asChild>
        <ThemedText type="link" style={styles.link}>
          ➕ Create New Post
        </ThemedText>
      </Link>
      
      <Link href="/" dismissTo style={styles.closeLink}>
        <ThemedText type="link">Close Modal</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  description: {
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 16,
    lineHeight: 24,
  },
  link: {
    marginVertical: 10,
    padding: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
    textAlign: 'center',
    width: '100%',
  },
  closeLink: {
    marginTop: 30,
    paddingVertical: 15,
  },
});