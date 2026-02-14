import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Switch } from 'react-native';
import { preferencesApi, Preferences } from '../services/api';
import { Colors, Spacing, FontSizes } from '../theme';

const DIET_TYPES = ['不限', '素食', '低脂', '低糖', '无麸质', '清真'];
const TASTE_PREFERENCES = ['不限', '辣', '清淡', '麻辣', '酸甜', '鲜香'];

export default function PreferencesScreen() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [formData, setFormData] = useState({
    dietType: '',
    allergies: '',
    taste: '',
    budgetMin: '',
    budgetMax: '',
    maxDistanceKm: '',
  });

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await preferencesApi.get();
      const prefs = response.data;
      setPreferences(prefs);
      setFormData({
        dietType: prefs.dietType || '',
        allergies: prefs.allergies || '',
        taste: prefs.taste || '',
        budgetMin: prefs.budgetMin?.toString() || '',
        budgetMax: prefs.budgetMax?.toString() || '',
        maxDistanceKm: prefs.maxDistanceKm?.toString() || '',
      });
    } catch (error) {
      console.error('Failed to fetch preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await preferencesApi.update({
        dietType: formData.dietType || null,
        allergies: formData.allergies || null,
        taste: formData.taste || null,
        budgetMin: formData.budgetMin ? parseFloat(formData.budgetMin) : null,
        budgetMax: formData.budgetMax ? parseFloat(formData.budgetMax) : null,
        maxDistanceKm: formData.maxDistanceKm ? parseFloat(formData.maxDistanceKm) : null,
      });
      Alert.alert('成功', '偏好设置已保存');
    } catch (error) {
      Alert.alert('错误', '保存失败，请重试');
    } finally {
      setSaving(false);
    }
  };

  const selectDietType = (type: string) => {
    setFormData(prev => ({ ...prev, dietType: type === '不限' ? '' : type }));
  };

  const selectTaste = (taste: string) => {
    setFormData(prev => ({ ...prev, taste: taste === '不限' ? '' : taste }));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>偏好设置</Text>
        <Text style={styles.headerSubtitle}>定制您的饮食偏好，获得更好的推荐</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🍽️ 饮食类型</Text>
        <View style={styles.chips}>
          {DIET_TYPES.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.chip,
                formData.dietType === type || (type === '不限' && !formData.dietType) && styles.chipActive,
              ]}
              onPress={() => selectDietType(type)}
            >
              <Text
                style={[
                  styles.chipText,
                  (formData.dietType === type || (type === '不限' && !formData.dietType)) && styles.chipTextActive,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👅 口味偏好</Text>
        <View style={styles.chips}>
          {TASTE_PREFERENCES.map((taste) => (
            <TouchableOpacity
              key={taste}
              style={[
                styles.chip,
                formData.taste === taste || (taste === '不限' && !formData.taste) && styles.chipActive,
              ]}
              onPress={() => selectTaste(taste)}
            >
              <Text
                style={[
                  styles.chipText,
                  (formData.taste === taste || (taste === '不限' && !formData.taste)) && styles.chipTextActive,
                ]}
              >
                {taste}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚠️ 过敏原</Text>
        <TextInput
          style={styles.input}
          placeholder="如有食物过敏请填写，如：花生、海鲜"
          value={formData.allergies}
          onChangeText={(text) => setFormData({ ...formData, allergies: text })}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💰 人均预算 (元)</Text>
        <View style={styles.row}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>最低</Text>
            <TextInput
              style={styles.input}
              placeholder="20"
              keyboardType="numeric"
              value={formData.budgetMin}
              onChangeText={(text) => setFormData({ ...formData, budgetMin: text })}
            />
          </View>
          <Text style={styles.separator}>-</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>最高</Text>
            <TextInput
              style={styles.input}
              placeholder="100"
              keyboardType="numeric"
              value={formData.budgetMax}
              onChangeText={(text) => setFormData({ ...formData, budgetMax: text })}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 偏好距离 (km)</Text>
        <TextInput
          style={styles.input}
          placeholder="最远愿意前往的距离，如：3"
          keyboardType="numeric"
          value={formData.maxDistanceKm}
          onChangeText={(text) => setFormData({ ...formData, maxDistanceKm: text })}
        />
      </View>

      <TouchableOpacity
        style={[styles.saveButton, saving && styles.saveButtonDisabled]}
        onPress={handleSave}
        disabled={saving}
      >
        <Text style={styles.saveButtonText}>{saving ? '保存中...' : '保存设置'}</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>💡 设置越详细，推荐越精准</Text>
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
  section: {
    padding: Spacing.md,
    backgroundColor: Colors.card,
    marginTop: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 16,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  chipTextActive: {
    color: Colors.card,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: Spacing.md,
    fontSize: FontSizes.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  separator: {
    paddingHorizontal: Spacing.md,
    fontSize: FontSizes.lg,
    color: Colors.textSecondary,
  },
  saveButton: {
    margin: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: Colors.card,
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
  },
  footer: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  footerText: {
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
});
