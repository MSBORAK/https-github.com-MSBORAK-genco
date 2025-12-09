import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, StyleSheet, ActivityIndicator } from 'react-native';
import { Send, Bot, User, Sparkles } from 'lucide-react-native';
import { ChatMessage } from '../types';
import { generateCityAssistantResponse } from '../services/geminiService';

export const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Selam kanka! Ben ŞanlıAsistan. Sana şehirdeki etkinlikler, ulaşım veya indirimler hakkında nasıl yardımcı olabilirim? 🚀', timestamp: new Date() }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    // Yanıt beklerken klavye kapanmasın diye timeout
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);

    const responseText = await generateCityAssistantResponse(inputText);

    const botMsg: ChatMessage = {
      role: 'model',
      text: responseText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
  };

  const renderItem = ({ item }: { item: ChatMessage }) => (
    <View style={[
        styles.messageRow, 
        item.role === 'user' ? styles.userRow : styles.botRow
    ]}>
        {item.role === 'model' && (
            <View style={styles.botAvatar}>
                <Bot size={16} color="white" />
            </View>
        )}
        
        <View style={[
            styles.bubble,
            item.role === 'user' ? styles.userBubble : styles.botBubble
        ]}>
            <Text style={[
                styles.messageText,
                item.role === 'user' ? styles.userText : styles.botText
            ]}>{item.text}</Text>
        </View>

        {item.role === 'user' && (
            <View style={styles.userAvatar}>
                <User size={16} color="#4b5563" />
            </View>
        )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
            <Sparkles size={20} color="white" />
        </View>
        <View>
            <Text style={styles.headerTitle}>ŞanlıAsistan</Text>
            <View style={styles.statusContainer}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>Çevrimiçi</Text>
            </View>
        </View>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={styles.keyboardView}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            style={styles.list}
            showsVerticalScrollIndicator={false}
          />

          {isLoading && (
              <View style={styles.loadingContainer}>
                  <View style={styles.botAvatar}>
                    <Bot size={16} color="white" />
                  </View>
                  <View style={styles.botBubble}>
                      <ActivityIndicator size="small" color="#9ca3af" />
                  </View>
              </View>
          )}

          <View style={styles.inputContainer}>
              <View style={styles.inputWrapper}>
                  <TextInput 
                    style={styles.input}
                    placeholder="Bir şeyler sor..."
                    placeholderTextColor="#9ca3af"
                    value={inputText}
                    onChangeText={setInputText}
                  />
                  <TouchableOpacity 
                    onPress={handleSend}
                    disabled={isLoading || !inputText.trim()}
                    style={[styles.sendButton, (!inputText.trim() || isLoading) && styles.disabledButton]}
                  >
                      <Send size={18} color="white" />
                  </TouchableOpacity>
              </View>
          </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? 40 : 16, // SafeArea adjustment
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#6b7280',
  },
  keyboardView: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 24,
    paddingBottom: 20,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  botRow: {
    justifyContent: 'flex-start',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  bubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 20,
  },
  botBubble: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#f3f4f6',
  },
  userBubble: {
    backgroundColor: '#1f2937',
    borderBottomRightRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  botText: {
    color: '#374151',
  },
  userText: {
    color: 'white',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  inputContainer: {
    padding: 16,
    paddingBottom: 100, // Navigation bar clearance
    backgroundColor: 'transparent',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 8,
    paddingLeft: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    flex: 1,
    height: 40,
    color: '#1f2937',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  disabledButton: {
    backgroundColor: '#c7d2fe',
  },
});