import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface PostCardProps {
  authorName: string;
  postTime: string;
  content: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  onLikePress?: () => void;
  onCommentPress?: () => void;
  onSharePress?: () => void;
  style?: any;
}

export const PostCard: React.FC<PostCardProps> = ({
  authorName,
  postTime,
  content,
  likeCount,
  commentCount,
  shareCount,
  onLikePress,
  onCommentPress,
  onSharePress,
  style
}) => {
  return (
    <View style={[styles.postCard, style]}>
      <View style={styles.postHeader}>
        <View style={styles.postAuthor}>
          <Text style={styles.authorEmoji}>👤</Text>
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{authorName}</Text>
            <Text style={styles.postTime}>{postTime}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.likeButton} onPress={onLikePress}>
          <Text style={styles.likeEmoji}>❤️</Text>
          <Text style={styles.likeCount}>{likeCount}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.postContent}>{content}</Text>
      <View style={styles.postActions}>
        <TouchableOpacity style={styles.postAction} onPress={onCommentPress}>
          <Text style={styles.postActionText}>💬 {commentCount}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.postAction} onPress={onSharePress}>
          <Text style={styles.postActionText}>📤 {shareCount}</Text>        </TouchableOpacity>
      </View>    </View>
  );
};

interface RecentPostsProps {
  posts: Array<{
    id: string;
    authorName: string;
    postTime: string;
    content: string;
    likeCount: number;
    commentCount: number;
    shareCount: number;
    onLikePress?: () => void;
    onCommentPress?: () => void;
    onSharePress?: () => void;
  }>;
  style?: any;
}

export const RecentPosts: React.FC<RecentPostsProps> = ({ 
  posts, 
  style 
}) => {
  return (
    <View style={[styles.section, style]}>
      <Text style={styles.sectionTitle}>Recent Posts</Text>
      <View style={styles.postsContainer}>
        {posts.map((post) => (
          <PostCard
            key={post.id}
            authorName={post.authorName}
            postTime={post.postTime}
            content={post.content}
            likeCount={post.likeCount}
            commentCount={post.commentCount}
            shareCount={post.shareCount}
            onLikePress={post.onLikePress}
            onCommentPress={post.onCommentPress}
            onSharePress={post.onSharePress}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginHorizontal: 20,
    marginBottom: 16,
  },
  postsContainer: {
    paddingHorizontal: 20,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  authorEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  postTime: {
    fontSize: 12,
    color: '#8E8E93',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  likeCount: {
    fontSize: 14,
    color: '#8E8E93',
  },
  postContent: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
    marginBottom: 16,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  postAction: {
    paddingVertical: 8,
  },
  postActionText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
  },
});
