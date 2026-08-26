import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function EventCard({ event, isInterested, onToggleInterested }) {
  return (
    <View style={[styles.card, isInterested && styles.interestedCard]}>
      <Text style={styles.eventTitle}>{event.title}</Text>
      <Text style={styles.eventText}>Campus: {event.campus}</Text>
      <Text style={styles.eventText}>Date: {event.date}</Text>
      <Text style={styles.eventText}>Time: {event.time}</Text>
      <Text style={styles.eventText}>Venue: {event.venue}</Text>

      <Pressable
        style={[styles.button, isInterested && styles.interestedButton]}
        onPress={onToggleInterested}
      >
        <Text style={styles.buttonText}>{isInterested ? 'Interested' : 'Mark Interested'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#d6dee6',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16,
  },
  interestedCard: {
    backgroundColor: '#eaf7ef',
    borderColor: '#8cc8a1',
  },
  eventTitle: {
    color: '#17202a',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  eventText: {
    color: '#1f2d36',
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#0057b8',
    borderRadius: 6,
    marginTop: 14,
    paddingVertical: 11,
  },
  interestedButton: {
    backgroundColor: '#166534',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
