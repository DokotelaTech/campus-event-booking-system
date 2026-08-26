import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import EventCard from './components/EventCard';

const events = [
  {
    id: '1',
    title: 'AI Student Bootcamp',
    campus: 'APK',
    date: '12 September 2026',
    time: '09:00',
    venue: 'APK Library Lab',
  },
  {
    id: '2',
    title: 'Mobile App Challenge',
    campus: 'APB',
    date: '18 September 2026',
    time: '10:30',
    venue: 'APB Innovation Centre',
  },
  {
    id: '3',
    title: 'Career Readiness Session',
    campus: 'SWC',
    date: '24 September 2026',
    time: '13:00',
    venue: 'SWC Auditorium',
  },
  {
    id: '4',
    title: 'Innovation Showcase',
    campus: 'APK',
    date: '30 September 2026',
    time: '11:00',
    venue: 'APK Student Centre',
  },
];

const campusOptions = ['All', 'APK', 'APB', 'SWC'];

export default function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedCampus, setSelectedCampus] = useState('All');
  const [interestedEvents, setInterestedEvents] = useState([]);

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCampus = selectedCampus === 'All' || event.campus === selectedCampus;

    return matchesSearch && matchesCampus;
  });

  function toggleInterested(eventId) {
    if (interestedEvents.includes(eventId)) {
      setInterestedEvents(interestedEvents.filter((id) => id !== eventId));
    } else {
      setInterestedEvents([...interestedEvents, eventId]);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <Text style={styles.title}>Campus Event Finder</Text>
        <Text style={styles.subtitle}>Find UJ events by title and campus.</Text>
        <Text style={styles.countText}>Interested Events: {interestedEvents.length}</Text>

        <TextInput
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search events"
        />

        <View style={styles.filterRow}>
          {campusOptions.map((campus) => (
            <Pressable
              key={campus}
              style={[styles.filterButton, selectedCampus === campus && styles.selectedFilter]}
              onPress={() => setSelectedCampus(campus)}
            >
              <Text style={[styles.filterText, selectedCampus === campus && styles.selectedFilterText]}>
                {campus}
              </Text>
            </Pressable>
          ))}
        </View>

        <FlatList
          data={filteredEvents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EventCard
              event={item}
              isInterested={interestedEvents.includes(item.id)}
              onToggleInterested={() => toggleInterested(item.id)}
            />
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>No events match your search.</Text>}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f6f8',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    color: '#17202a',
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 10,
  },
  subtitle: {
    color: '#52616b',
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 12,
  },
  countText: {
    color: '#1f2d36',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 14,
  },
  searchInput: {
    backgroundColor: '#ffffff',
    borderColor: '#b9c7d1',
    borderRadius: 6,
    borderWidth: 1,
    color: '#17202a',
    fontSize: 16,
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#b9c7d1',
    borderRadius: 6,
    borderWidth: 1,
    flex: 1,
    paddingVertical: 10,
  },
  selectedFilter: {
    backgroundColor: '#0057b8',
    borderColor: '#0057b8',
  },
  filterText: {
    color: '#52616b',
    fontSize: 14,
    fontWeight: '700',
  },
  selectedFilterText: {
    color: '#ffffff',
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyText: {
    color: '#52616b',
    fontSize: 16,
    marginTop: 24,
    textAlign: 'center',
  },
});
