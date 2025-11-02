import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList,
  Alert,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useMenu } from '../context/MenuContext';
import MenuItemCard from '../components/MenuItemCard';

const COURSE_LIST = ['Starters', 'Mains', 'Desserts'];

const MenuManagementScreen = () => {
  const { menuItems, addMenuItem, removeMenuItem } = useMenu();
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState(COURSE_LIST[0]);
  const [price, setPrice] = useState('');

  const validateForm = () => {
    if (!dishName.trim()) {
      Alert.alert('Error', 'Please enter a dish name');
      return false;
    }
    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return false;
    }
    if (!price || isNaN(price) || Number(price) <= 0) {
      Alert.alert('Error', 'Please enter a valid positive price');
      return false;
    }
    return true;
  };

  const handleAddItem = () => {
    if (!validateForm()) return;

    const newItem = {
      dishName: dishName.trim(),
      description: description.trim(),
      course,
      price: Number(price),
    };

    addMenuItem(newItem);
    resetForm();
    Alert.alert('Success', 'Menu item added successfully!');
  };

  const resetForm = () => {
    setDishName('');
    setDescription('');
    setCourse(COURSE_LIST[0]);
    setPrice('');
  };

  const handleRemoveItem = (item) => {
    Alert.alert(
      'Remove Menu Item',
      `Are you sure you want to remove "${item.dishName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeMenuItem(item.id),
        },
      ]
    );
  };

  const getCourseCount = (courseName) => {
    return menuItems.filter(item => item.course === courseName).length;
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Add New Menu Item</Text>
          
          <TextInput
            placeholder="Dish Name *"
            style={styles.input}
            value={dishName}
            onChangeText={setDishName}
          />

          <TextInput
            placeholder="Description *"
            style={[styles.input, styles.textArea]}
            multiline
            numberOfLines={3}
            value={description}
            onChangeText={setDescription}
          />

          <View style={styles.pickerContainer}>
            <Text style={styles.pickerLabel}>Course</Text>
            <Picker
              selectedValue={course}
              onValueChange={setCourse}
              style={styles.picker}
            >
              {COURSE_LIST.map((courseItem) => (
                <Picker.Item
                  key={courseItem}
                  label={courseItem}
                  value={courseItem}
                />
              ))}
            </Picker>
          </View>

          <TextInput
            placeholder="Price (Rands) *"
            style={styles.input}
            keyboardType="numeric"
            value={price}
            onChangeText={setPrice}
          />

          <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
            <Text style={styles.addButtonText}>Add Menu Item</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>Menu Summary</Text>
          <View style={styles.courseSummary}>
            {COURSE_LIST.map((courseItem) => (
              <View key={courseItem} style={styles.courseItem}>
                <Text style={styles.courseName}>{courseItem}</Text>
                <Text style={styles.courseCount}>{getCourseCount(courseItem)} items</Text>
              </View>
            ))}
            <View style={styles.courseItem}>
              <Text style={[styles.courseName, styles.totalText]}>Total</Text>
              <Text style={[styles.courseCount, styles.totalText]}>{menuItems.length} items</Text>
            </View>
          </View>
        </View>

        <View style={styles.listContainer}>
          <Text style={styles.sectionTitle}>
            Current Menu Items ({menuItems.length})
          </Text>
          
          {menuItems.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No menu items added yet.</Text>
              <Text style={styles.emptySubText}>
                Use the form above to add your first menu item.
              </Text>
            </View>
          ) : (
            <FlatList
              data={menuItems}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                  <MenuItemCard item={item} />
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveItem(item)}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              )}
              scrollEnabled={false}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    marginBottom: 15,
  },
  pickerLabel: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
    fontWeight: '500',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fafafa',
  },
  addButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseSummary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  courseItem: {
    width: '48%',
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
  },
  courseName: {
    fontSize: 14,
    color: '#666',
  },
  courseCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  totalText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  listContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemContainer: {
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 15,
  },
  removeButton: {
    backgroundColor: '#FF3B30',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 5,
  },
  emptySubText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});

export default MenuManagementScreen;