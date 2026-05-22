import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = () => {
  const [profile, setProfile] = useState({
    username: 'YourUsername',
    level: 156,
    totalXP: 45230,
    followers: 12450,
    following: 340,
    videoCount: 89,
    totalViews: 1240500,
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Profile Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="settings" size={24} color="#FF6B9D" />
          </TouchableOpacity>
        </View>

        {/* Profile Avatar and Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={64} color="#FF6B9D" />
            </View>
          </View>
          <Text style={styles.username}>{profile.username}</Text>

          {/* Level Card */}
          <View style={styles.levelCard}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelNumber}>{profile.level}</Text>
              <Text style={styles.levelLabel}>Level</Text>
            </View>
            <View style={styles.xpBar}>
              <View style={[styles.xpFill, { width: '65%' }]} />
            </View>
            <Text style={styles.xpText}>{profile.totalXP} XP</Text>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{profile.followers}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{profile.following}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{profile.videoCount}</Text>
            <Text style={styles.statLabel}>Videos</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{(profile.totalViews / 1000000).toFixed(1)}M</Text>
            <Text style={styles.statLabel}>Views</Text>
          </View>
        </View>

        {/* Stream Schedule */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Stream Schedule</Text>
          <View style={styles.scheduleCard}>
            <View style={styles.scheduleItem}>
              <Ionicons name="calendar" size={20} color="#FF6B9D" />
              <Text style={styles.scheduleText}>Mondays & Fridays • 8:00 PM EST</Text>
            </View>
          </View>
        </View>

        {/* Top Games Played */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Games Played</Text>
          <View style={styles.gamesContainer}>
            {['Counter-Strike 2', 'League of Legends', 'Valorant'].map((game, index) => (
              <View key={index} style={styles.gameTag}>
                <Text style={styles.gameText}>{game}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Cr1bs Joined */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cr1bs Joined</Text>
          <View style={styles.cr1bsList}>
            {['Competitive Gaming', 'Content Creators'].map((cr1b, index) => (
              <TouchableOpacity key={index} style={styles.cr1bItem}>
                <Ionicons name="people" size={20} color="#FF6B9D" />
                <Text style={styles.cr1bText}>{cr1b}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Edit Profile Button */}
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingsButton: {
    padding: 5,
  },
  profileSection: {
    backgroundColor: '#fff',
    paddingVertical: 25,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF5F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  levelCard: {
    backgroundColor: '#FFF5F7',
    borderRadius: 12,
    padding: 15,
    width: '100%',
    alignItems: 'center',
  },
  levelInfo: {
    alignItems: 'center',
    marginBottom: 10,
  },
  levelNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF6B9D',
  },
  levelLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  xpBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#ddd',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  xpFill: {
    height: '100%',
    backgroundColor: '#FF6B9D',
  },
  xpText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingVertical: 15,
    gap: 10,
  },
  statBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B9D',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  scheduleCard: {
    backgroundColor: '#FFF5F7',
    borderRadius: 8,
    padding: 12,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scheduleText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  gamesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gameTag: {
    backgroundColor: '#FFF5F7',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  gameText: {
    fontSize: 12,
    color: '#FF6B9D',
    fontWeight: '600',
  },
  cr1bsList: {
    gap: 10,
  },
  cr1bItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 12,
    gap: 10,
  },
  cr1bText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  editButton: {
    backgroundColor: '#FF6B9D',
    marginHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 20,
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ProfileScreen;
