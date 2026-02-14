import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { restaurantsApi, Restaurant } from '../services/api';
import { Colors, Spacing, FontSizes } from '../theme';

const CATEGORIES = ['全部', '川菜', '火锅', '粤菜', '日料', '面馆', '快餐', '小吃', '江浙菜', '西北菜'];

export default function SearchScreen() {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('全部');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setHasSearched(true);
    try {
      const params: { keyword?: string; category?: string } = {};
      if (keyword) params.keyword = keyword;
      if (category !== '全部') params.category = category;
      
      const response = await restaurantsApi.search(params);
      setRestaurants(response.data.restaurants);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.restaurantName}>{item.name}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>⭐ {item.rating?.toFixed(1) || 'N/A'}</Text>
        </View>
      </View>
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.address}>{item.address || '地址未知'}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.distance}>
          {item.distance ? `📍 ${item.distance}km` : '距离未知'}
        </Text>
        <TouchableOpacity style={styles.bookButton}>
          <Text style={styles.bookButtonText}>查看详情</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="搜索餐厅名称、地址..."
          value={keyword}
          onChangeText={setKeyword}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>搜索</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categories}>
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.categoryChip, category === item && styles.categoryChipActive]}
              onPress={() => {
                setCategory(item);
                setHasSearched(false);
              }}
            >
              <Text style={[styles.categoryChipText, category === item && styles.categoryChipTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : hasSearched ? (
        restaurants.length > 0 ? (
          <FlatList
            data={restaurants}
            keyExtractor={(item) => item.id}
            renderItem={renderRestaurant}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>未找到相关餐厅</Text>
            <Text style={styles.emptyHint}>试试其他关键词或分类</Text>
          </View>
        )
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>🔍</Text>
          <Text style={styles.emptyHint}>输入关键词搜索餐厅</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchBar: {
    flexDirection: 'row',
    padding: Spacing.md,
    backgroundColor: Colors.card,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: Colors.background,
    borderRadius: 8,
    paddingHorizontal: Spacing.md,
    fontSize: FontSizes.md,
  },
  searchButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    borderRadius: 8,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: Colors.card,
    fontWeight: 'bold',
    fontSize: FontSizes.md,
  },
  categories: {
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.card,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginHorizontal: Spacing.xs,
    borderRadius: 16,
    backgroundColor: Colors.background,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
  },
  categoryChipText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  categoryChipTextActive: {
    color: Colors.card,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: Spacing.md,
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
  address: {
    fontSize: FontSizes.xs,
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
  bookButton: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
  },
  bookButtonText: {
    color: Colors.card,
    fontSize: FontSizes.xs,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  emptyHint: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
});
