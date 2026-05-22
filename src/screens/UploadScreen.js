import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UploadScreen = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Upload Video</Text>
        </View>

        {/* Video Selection */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.uploadBox}>
            <Ionicons name="cloud-upload" size={64} color="#FF6B9D" />
            <Text style={styles.uploadText}>Tap to select video</Text>
            <Text style={styles.uploadSubtext}>or drag and drop</Text>
          </TouchableOpacity>
        </View>

        {/* Video Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Video Details</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              placeholder="Add a catchy title"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor="#ccc"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Tell us what this video is about"
              value={description}
              onChangeText={setDescription}
              placeholderTextColor="#ccc"
              multiline
              numberOfLines={4}
            />
          </View>
        </View>

        {/* Editing Tools */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Editing</Text>
          <View style={styles.editingTools}>
            <TouchableOpacity style={styles.toolButton}>
              <Ionicons name="cut" size={24} color="#FF6B9D" />
              <Text style={styles.toolText}>Trim</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <Ionicons name="image" size={24} color="#FF6B9D" />
              <Text style={styles.toolText}>Effects</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <Ionicons name="volume-high" size={24} color="#FF6B9D" />
              <Text style={styles.toolText}>Audio</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <Ionicons name="text" size={24} color="#FF6B9D" />
              <Text style={styles.toolText}>Text</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upload Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.uploadButton}>
            <Ionicons name="cloud-upload" size={20} color="#fff" />
            <Text style={styles.uploadButtonText}>Upload Video</Text>
          </TouchableOpacity>
        </View>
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
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  uploadBox: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#FF6B9D',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginTop: 12,
  },
  uploadSubtext: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#000',
  },
  descriptionInput: {
    textAlignVertical: 'top',
  },
  editingTools: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  toolButton: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toolText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
    marginTop: 8,
  },
  uploadButton: {
    backgroundColor: '#FF6B9D',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  uploadButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default UploadScreen;
