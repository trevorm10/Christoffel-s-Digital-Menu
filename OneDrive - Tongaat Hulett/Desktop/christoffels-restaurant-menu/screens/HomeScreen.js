import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Button,
  ScrollView,
} from 'react-native';
import { useMenu } from '../context/MenuContext';
import MenuItemCard from '../components/MenuItemCard';

const HomeScreen = ({ navigation }) => {
  const { menuItems, calculateAveragePrices } = useMenu();
  const averagePrices = calculateAveragePrices();

  const renderStatsCard = (title, value, isOverall = false) => (
    <View style={[styles.statCard, isOverall && styles.overallCard]}>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statValue}>R {value}</Text>
      {!isOverall && (
        <Text style={styles.statCount}>
          {menuItems.filter(item => item.course === title).length} items
        </Text>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Christoffel's Restaurant Menu</Text>
      
      {/* Average Prices Section */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        {renderStatsCard('Overall', averagePrices.overall, true)}
        {renderStatsCard('Starters', averagePrices.Starters)}
        {renderStatsCard('Mains', averagePrices.Mains)}
        {renderStatsCard('Desserts', averagePrices.Desserts)}
      </ScrollView>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Total Menu Items: <Text style={styles.highlight}>{menuItems.length}</Text>
        </Text>
        <Text style={styles.summaryText}>
          Average Price: <Text style={styles.highlight}>R {averagePrices.overall}</Text>
        </Text>
      </View>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItemCard item={item} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>The menu is currently empty.</Text>
            <Text style={styles.emptySubText}>Add some items to get started!</Text>
          </View>
        }
        style={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.buttonContainer}>
        <View style={styles.buttonWrapper}>
          <Button
            title="Manage Menu"
            onPress={() => navigation.navigate('Manage Menu')}
            color="#007AFF"
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Guest Filter"
            onPress={() => navigation.navigate('Guest Filter')}
            color="#34C759"
          />
        </View>
      </View>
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
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  statsContainer: {
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overallCard: {
    backgroundColor: '#007AFF',
  },
  statTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statCount: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
  },
  summaryContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryText: {
    fontSize: 16,
    marginBottom: 5,
  },
  highlight: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  list: {
    flex: 1,
    marginBottom: 20,
  },
  emptyContainer: {
    alignItems: 'center',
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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
});

export default HomeScreen;