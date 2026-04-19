import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function AlertScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.onErrorContainer} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CRITICAL ALERT</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.alertIconContainer}>
          <MaterialCommunityIcons name="alert-decagram" size={120} color={Colors.onErrorContainer} />
        </View>

        <Text style={styles.alertTitle}>Seizure Threshold Reached</Text>
        <Text style={styles.alertSubtitle}>Patient ID: #99482-A (John Doe) has exhibited prolonged high-amplitude EEG activity consistent with onset of a clonic seizure.</Text>

        <View style={styles.instructionCard}>
          <Text style={styles.instructionTitle}>Recommended Protocol</Text>
          <View style={styles.listItem}>
            <MaterialCommunityIcons name="numeric-1-circle" size={20} color={Colors.tertiary} />
            <Text style={styles.listText}>Ensure patient airway is clear.</Text>
          </View>
          <View style={styles.listItem}>
            <MaterialCommunityIcons name="numeric-2-circle" size={20} color={Colors.tertiary} />
            <Text style={styles.listText}>Administer Lorazepam 4mg IV push.</Text>
          </View>
          <View style={styles.listItem}>
            <MaterialCommunityIcons name="numeric-3-circle" size={20} color={Colors.tertiary} />
            <Text style={styles.listText}>Prepare for potential intubation.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.buttonContainer} 
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={[Colors.tertiary, Colors.error]}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <MaterialCommunityIcons name="check-circle" size={20} color={Colors.onError} />
            <Text style={styles.buttonText}>Acknowledge & Dismiss</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.errorContainer,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.LabelMd,
    fontFamily: 'Inter_700Bold',
    color: Colors.onErrorContainer,
    letterSpacing: 2,
  },
  content: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  alertIconContainer: {
    marginBottom: Spacing.xl,
    marginTop: Spacing.xl,
  },
  alertTitle: {
    ...Typography.HeadlineMd,
    textAlign: 'center',
    color: Colors.onErrorContainer,
    marginBottom: Spacing.sm,
  },
  alertSubtitle: {
    ...Typography.BodyLg,
    textAlign: 'center',
    color: Colors.onErrorContainer,
    opacity: 0.9,
    marginBottom: Spacing.xxl,
  },
  instructionCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: Rounded.xl,
    padding: Spacing.lg,
  },
  instructionTitle: {
    ...Typography.TitleLg,
    color: Colors.onSurface,
    marginBottom: Spacing.md,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  listText: {
    ...Typography.BodyMd,
    color: Colors.onSurface,
    flex: 1,
  },
  footer: {
    padding: Spacing.xl,
  },
  buttonContainer: {
    borderRadius: Rounded.full,
    overflow: 'hidden',
    shadowColor: Colors.tertiary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 4,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  buttonText: {
    ...Typography.TitleLg,
    color: Colors.onError,
    fontFamily: 'Manrope_700Bold',
  },
});
