import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="brain" size={100} color={Colors.primary} />
        </View>
        <Text style={styles.title}>NeuroMonitor</Text>
        <Text style={styles.subtitle}>Clinical EEG Dashboard</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardText}>
            System initialized. Awaiting connection to patient EEG apparatus. Ensure electrodes are properly secured before commencing live monitoring.
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.buttonContainer} 
          onPress={() => navigation.navigate('Dashboard')}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[Colors.primary, Colors.primaryContainer]}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>Start Monitoring</Text>
            <MaterialCommunityIcons name="arrow-right" size={20} color={Colors.onPrimary} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surfaceContainerLow,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.DisplayLg,
    color: Colors.onSurface,
    textAlign: 'center',
    marginBottom: Spacing.sm,
    fontSize: 42,
  },
  subtitle: {
    ...Typography.TitleLg,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    padding: Spacing.lg,
    borderRadius: Rounded.lg,
    shadowColor: Colors.onSurface,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },
  cardText: {
    ...Typography.BodyLg,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  footer: {
    padding: Spacing.xl,
  },
  buttonContainer: {
    borderRadius: Rounded.md,
    overflow: 'hidden',
    shadowColor: Colors.onSurface,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 4,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  buttonText: {
    ...Typography.BodyLg,
    color: Colors.onPrimary,
    fontFamily: 'Inter_700Bold',
  },
});
