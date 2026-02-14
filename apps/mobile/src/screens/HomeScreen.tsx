import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { recommendationsApi, MealRecommendation, RecommendationsResponse } from '../services/api';
import { Colors, Spacing, FontSizes } from '../theme';

export default function HomeScreen() {
  const [data, setData] = useState<RecommendationsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchRecommendations = async () => {
    try {
      const response = await recommendationsApi.getToday();
      setData(response.data);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchRecommendations();
  };

  const getTimeSegmentLabel = (segment: string) => {
    const labels: Record<string, string> = {
      breakfast: '🌅 早餐',
      lunch: '☀️ 午餐',
      dinner: '🌙 晚餐',
      'late-night': '🌃 夜宵',
      'non-fixed': '🍴 随时',
    };
    return labels[segment] || segment;
  };

  const renderMealSection = (title: string, recommendations: MealRecommendation['breakfast']) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {recommendations.map((item, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.restaurantName}>{item.restaurant.name}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>⭐ {item.restaurant.rating?.toFixed(1) || 'N/A'}</Text>
            </View>
          </View>
          <Text style={styles.category}>{item.restaurant.category}</Text>
          <Text style={styles.reason}>{item.reason}</Text>
          <View style={styles.cardFooter}>
            <Text style={styles.distance}>
              {item.restaurant.distance ? `📍 ${item.restaurant.distance}km` : ''}
            </Text>
            <Text style={styles.score}>匹配度: {Math.round(item.score * 100)}%</Text>
          </View>
        </View>
      ))}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>今日推荐</Text>
        <Text style={styles.timeSegment}>{getTimeSegmentLabel(data?.timeSegment || '')}</Text>
      </View>

      {renderMealSection('🍽️ 早餐推荐', data?.recommendations.breakfast || [])}
      {renderMealSection('☀️ 午餐推荐', data?.recommendations.lunch || [])}
      {renderMealSection('🌙 晚餐推荐', data?.recommendations.dinner || [])}

      <View style={styles.tip}>
        <Text style={styles.tipText}>💡 下拉刷新获取最新推荐</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.card,
  },
  timeSegment: {
    fontSize: FontSizes.md,
    color: Colors.card,
    opacity: 0.9,
    marginTop: Spacing.xs,
  },
  section: {
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  restaurantName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
  },
  ratingContainer: {
    backgroundColor: '#FFF8E1',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
  },
  rating: {
    fontSize: FontSizes.sm,
    color: '#FF8F00',
    fontWeight: 'bold',
  },
  category: {
    fontSize: FontSizes.sm,
    color: Colors.secondary,
    marginBottom: Spacing.xs,
  },
  reason: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distance: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  score: {
    fontSize: FontSizes.xs,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  tip: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  tipText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
});
