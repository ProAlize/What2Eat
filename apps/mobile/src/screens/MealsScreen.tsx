import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Alert, RefreshControl } from 'react-native';
import { mealsApi, Meal } from '../services/api';
import { Colors, Spacing, FontSizes } from '../theme';

export default function MealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMeal, setNewMeal] = useState({
    restaurantName: '',
    itemName: '',
    portion: '3',
    note: '',
  });

  const fetchMeals = async () => {
    try {
      const response = await mealsApi.getAll({ dateRange: 'week' });
      setMeals(response.data);
    } catch (error) {
      console.error('Failed to fetch meals:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchMeals();
  };

  const handleAddMeal = async () => {
    if (!newMeal.restaurantName && !newMeal.itemName) {
      Alert.alert('提示', '请输入餐厅名称或菜品名称');
      return;
    }

    try {
      await mealsApi.create({
        restaurantName: newMeal.restaurantName || undefined,
        itemName: newMeal.itemName || undefined,
        portion: parseInt(newMeal.portion) || 3,
        note: newMeal.note || undefined,
      });
      setShowAddModal(false);
      setNewMeal({ restaurantName: '', itemName: '', portion: '3', note: '' });
      fetchMeals();
      Alert.alert('成功', '餐饮记录已添加');
    } catch (error) {
      Alert.alert('错误', '添加失败，请重试');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffHours < 1) return '刚刚';
    if (diffHours < 24) return `${diffHours}小时前`;
    if (diffDays === 1) return '昨天';
    if (diffDays < 7) return `${diffDays}天前`;
    return date.toLocaleDateString('zh-CN');
  };

  const renderMeal = ({ item }: { item: Meal }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.mealName}>{item.itemName || item.restaurantName || '未知'}</Text>
        <View style={styles.portionContainer}>
          <Text style={styles.portionText}>{item.portion}人份</Text>
        </View>
      </View>
      {item.restaurantName && item.itemName && (
        <Text style={styles.restaurantName}>{item.restaurantName}</Text>
      )}
      <View style={styles.cardFooter}>
        <Text style={styles.date}>{formatDate(item.eatenAt)}</Text>
        {item.note && <Text style={styles.note} numberOfLines={1}>{item.note}</Text>}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>餐饮记录</Text>
        <Text style={styles.headerSubtitle}>最近7天</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <Text>加载中...</Text>
        </View>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.id}
          renderItem={renderMeal}
          contentContainerStyle={styles.list}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>📝</Text>
              <Text style={styles.emptyHint}>还没有餐饮记录</Text>
              <Text style={styles.emptyHint}>点击下方按钮添加</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity style={styles.addButton} onPress={() => setShowAddModal(true)}>
        <Text style={styles.addButtonText}>+ 添加记录</Text>
      </TouchableOpacity>

      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>添加餐饮记录</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>餐厅名称</Text>
              <TextInput
                style={styles.input}
                placeholder="海底捞"
                value={newMeal.restaurantName}
                onChangeText={(text) => setNewMeal({ ...newMeal, restaurantName: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>菜品名称</Text>
              <TextInput
                style={styles.input}
                placeholder="麻辣锅"
                value={newMeal.itemName}
                onChangeText={(text) => setNewMeal({ ...newMeal, itemName: text })}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>人数</Text>
              <View style={styles.portionButtons}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[styles.portionButton, newMeal.portion === String(num) && styles.portionButtonActive]}
                    onPress={() => setNewMeal({ ...newMeal, portion: String(num) })}
                  >
                    <Text style={[styles.portionButtonText, newMeal.portion === String(num) && styles.portionButtonTextActive]}>
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>备注</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="味道如何？"
                multiline
                value={newMeal.note}
                onChangeText={(text) => setNewMeal({ ...newMeal, note: text })}
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowAddModal(false)}>
                <Text style={styles.cancelButtonText}>取消</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleAddMeal}>
                <Text style={styles.confirmButtonText}>保存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  headerSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.card,
    opacity: 0.9,
    marginTop: Spacing.xs,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: Spacing.md,
    paddingBottom: 80,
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
  mealName: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    flex: 1,
  },
  portionContainer: {
    backgroundColor: Colors.secondary + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 8,
  },
  portionText: {
    fontSize: FontSizes.xs,
    color: Colors.secondary,
    fontWeight: 'bold',
  },
  restaurantName: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  note: {
    fontSize: FontSizes.xs,
    color: Colors.primary,
    flex: 1,
    textAlign: 'right',
    marginLeft: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  emptyHint: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  addButton: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: Spacing.lg,
    right: Spacing.lg,
    backgroundColor: Colors.primary,
    padding: Spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: Colors.card,
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  modalTitle: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: Spacing.md,
    fontSize: FontSizes.md,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  portionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  portionButton: {
    flex: 1,
    marginHorizontal: 4,
    padding: Spacing.sm,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  portionButtonActive: {
    backgroundColor: Colors.primary,
  },
  portionButtonText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  portionButtonTextActive: {
    color: Colors.card,
    fontWeight: 'bold',
  },
  modalButtons: {
    flexDirection: 'row',
    marginTop: Spacing.md,
    gap: Spacing.md,
  },
  cancelButton: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: 8,
    backgroundColor: Colors.background,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
  },
  confirmButton: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: FontSizes.md,
    color: Colors.card,
    fontWeight: 'bold',
  },
});
