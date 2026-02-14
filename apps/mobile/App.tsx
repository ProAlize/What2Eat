import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.title}>今天吃什么?</Text>
        <Text style={styles.subtitle}>What2Eat</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🍽️ 今日推荐</Text>
          <Text style={styles.cardText}>根据您的偏好推荐餐厅</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>📝 餐饮记录</Text>
          <Text style={styles.cardText}>记录您每天的饮食</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>⚙️ 偏好设置</Text>
          <Text style={styles.cardText}>设置您的饮食偏好</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>🔍 餐厅搜索</Text>
          <Text style={styles.cardText}>搜索附近的餐厅</Text>
        </View>

        <Text style={styles.apiStatus}>API 服务运行中: http://localhost:3000</Text>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    color: '#666',
  },
  apiStatus: {
    textAlign: 'center',
    color: '#888',
    marginTop: 20,
    marginBottom: 40,
  },
});
