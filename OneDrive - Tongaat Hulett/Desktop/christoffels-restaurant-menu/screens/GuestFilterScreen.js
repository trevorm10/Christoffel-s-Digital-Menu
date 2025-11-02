import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useMenu } from '../context/MenuContext';
import MenuItemCard from '../components/MenuItemCard';

const COURSE_LIST = ['All', 'Starters', 'Mains', 'Desserts'];

const GuestFilterScreen = () => {
  const { menuItems, getItemsByCourse } = useMenu();
  const [selectedCourse, setSelectedCourse] = useState('All');

  const filteredItems = getItemsByCourse(selectedCourse);

  const getCourseStats = () => {
    const stats = {};
    COURSE_LIST.forEach(course => {
      if (course === 'All') {
        stats[course] = menuItems.length;
      } else {
        stats[course] = menuItems.filter(item => item.course === course).length;
      }
    });
    return stats;
  };

  const courseStats = getCourseStats();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter Menu by Course</Text>
      
      <View style={styles.pickerContainer}>
        <Text style={styles.pickerLabel}>Select Course to Filter</Text>
        <Picker
          selectedValue={selectedCourse}
          onValueChange={setSelectedCourse}
          style={styles.picker}
        >
          {COURSE_LIST.map((course) => (
            <Picker.Item
              key={course}
              label={`${course} (${courseStats[course]} items)`}
              value={course}
            />
          ))}
        </Picker>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Showing {filteredItems.length} of {menuItems.length} menu items
          {selectedCourse !== 'All' && ` in ${selectedCourse}`}
        </Text>
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {selectedCourse === 'All' 
                ? 'No menu items available.' 
                : `No ${selectedCourse.toLowerCase()} available.`}
            </Text>
            <Text style={styles.emptySubText}>
              Please check back later or try a different course filter.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  pickerContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pickerLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 10,
    color: '#333',
  },
  picker: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  summaryContainer: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  summaryText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  listContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 10,
  },
  emptySubText: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});

export default GuestFilterScreen;