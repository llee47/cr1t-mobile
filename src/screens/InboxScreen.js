import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const InboxScreen = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'like', user: 'ProGamer123', message: 'liked your video', time: '2m ago', read: false },
    { id: 2, type: 'comment', user: 'SpeedRunner', message: 'commented on your video', time: '15m ago', read: false },
    { id: 3, type: 'follow', user: 'ContentKing', message: 'started following you', time: '1h ago', read: true },
    { id: 4, type: 'tip', user: 'FanSupporter', message: 'sent you a $5 tip', time: '3h ago', read: true },
    { id: 5, type: 'mention', user: 'FamousStreamer', message: 'mentioned you in a comment', time: '1d ago', read: true },
  ]);

  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Ionicons name="heart" size={24} color="#FF6B9D" />;
      case 'comment':
        return <Ionicons name="chatbubble" size={24} color="#4CAF50" />;
      case 'follow':
        return <Ionicons name="person-add" size={24} color="#2196F3" />;
      case 'tip':
        return <Ionicons name="gift" size={24} color="#FF9800" />;
      case 'mention':
        return <Ionicons name="at" size={24} color="#9C27B0" />;
      default:
        return <Ionicons name="notifications" size={24} color="#666" />;
    }
  };

  const renderNotification = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        !item.read && styles.unreadNotification,
      ]}
    >
      <View style={styles.iconContainer}>
        {getIcon(item.type)}
      </View>
      <View style={styles.notificationContent}>
        <Text style={styles.userName}>{item.user}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.time}>{item.time}</Text>
      </View>
      {!item.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity>
          <Ionicons name="settings" size={24} color="#FF6B9D" />
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id.toString()}
        style={styles.listContainer}
        contentContainerStyle={styles.contentContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  listContainer: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  unreadNotification: {
    backgroundColor: '#FFF5F7',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  message: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  time: {
    fontSize: 11,
    color: '#999',
  },
  unreadDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF6B9D',
    marginLeft: 10,
  },
});

export default InboxScreen;
