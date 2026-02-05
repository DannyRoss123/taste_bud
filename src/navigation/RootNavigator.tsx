import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Placeholder screens - we'll replace these with real components later
function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text>Explore - Nearby Places</Text>
    </View>
  );
}

function MyMapScreen() {
  return (
    <View style={styles.container}>
      <Text>My Map - Logged Places</Text>
    </View>
  );
}

function LogScreen() {
  return (
    <View style={styles.container}>
      <Text>Log - Record a Visit</Text>
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text>Profile - Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

// Create the bottom tab navigator
const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Explore') {
              iconName = focused ? 'compass' : 'compass-outline';
            } else if (route.name === 'MyMap') {
              iconName = focused ? 'map' : 'map-outline';
            } else if (route.name === 'Log') {
              iconName = focused ? 'add-circle' : 'add-circle-outline';
            } else {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Explore" component={ExploreScreen} />
        <Tab.Screen name="MyMap" component={MyMapScreen} />
        <Tab.Screen name="Log" component={LogScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
