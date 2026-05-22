import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const HomeScreen = () => {
  const [activeTab, setActiveTab] = useState('FYP'); // FYP, Following, Top 10

  // Sample video data
  const videos = [
    { id: 1, creator: 'GameMaster', level: 45, likes: 1200, comments: 340, views: 5400 },
    { id: 2, creator: 'SpeedRunner', level: 38, likes: 890, comments: 210, views: 3200 },
    { id: 3, creator: 'ProPlayer', level: 52, likes: 2100, comments: 520, views: 8900 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with tabs */}
      <View style={styles.header}>
        <Text style={styles.title}>Cr1t</Text>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {['FYP', 'Following', 'Top 10'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Videos Feed */}
      <ScrollView style={styles.feedContainer}>
        {videos.map((video) => (
          <View key={video.id} style={styles.videoCard}>
            <View style={styles.videoHeader}>
              <View>
                <Text style={styles.creatorName}>{video.creator}</Text>
                <Text style={styles.level}>Level {video.level}</Text>
              </View>
              <Ionicons name="ellipsis-vertical" size={24} color="#666" />
            </View>

            {/* Video Placeholder */}
            <View style={styles.videoPlaceholder}>
              <Ionicons name="play-circle" size={64} color="#FF6B9D" />
            </View>

            {/* Video Stats */}
            <View style={styles.videoStats}>
              <View style={styles.stat}>
                <Ionicons name="heart" size={20} color="#FF6B9D" />
                <Text style={styles.statText}>{video.likes}</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="chatbubble" size={20} color="#666" />
                <Text style={styles.statText}>{video.comments}</Text>
              </View>
              <View style={styles.stat}>
                <Ionicons name="eye" size={20} color="#666" />
                <Text style={styles.statText}>{video.views}</Text>
              </View>
            </View>

            {/* Tip Jar */}
            <TouchableOpacity style={styles.tipJar}>
              <Ionicons name="gift" size={20} color="#fff" />
              <Text style={styles.tipText}>Send Tip</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B9D',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FF6B9D',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
  },
  activeTabText: {
    color: '#FF6B9D',
  },
  feedContainer: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  videoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  videoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  level: {
    fontSize: 12,
    color: '#FF6B9D',
    fontWeight: '600',
  },
  videoPlaceholder: {
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  videoStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  tipJar: {
    backgroundColor: '#FF6B9D',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  tipText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default HomeScreen;
