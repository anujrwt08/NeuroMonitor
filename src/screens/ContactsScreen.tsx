import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ContactsScreen({ navigation }: any) {
  const contacts = [
    { name: "Dr. Sarah Jenkins", role: "Attending Neurologist", phone: "EXT 4421" },
    { name: "Rapid Response Team", role: "Emergency", phone: "CODE 99" },
    { name: "ICU Nursing Station 3", role: "Charge Nurse", phone: "EXT 1102" }
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Emergency Contacts</Text>
        </View>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Assigned Medical Personnel</Text>
        
        {contacts.map((contact, index) => (
          <View key={index} style={styles.contactCard}>
            <View style={styles.contactIcon}>
              <MaterialCommunityIcons name="account" size={24} color={Colors.primary} />
            </View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{contact.name}</Text>
              <Text style={styles.contactRole}>{contact.role}</Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <MaterialCommunityIcons name="phone" size={18} color={Colors.primary} />
              <Text style={styles.callText}>{contact.phone}</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 100 }} /> {/* Padding for Floating Button */}
      </ScrollView>

      {/* Primary Floating Action Button (FAB) */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fabButton} activeOpacity={0.8}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryContainer]}
            style={styles.fabGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <MaterialCommunityIcons name="plus" size={24} color={Colors.onPrimary} />
            <Text style={styles.fabText}>Add Contact</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surfaceContainerLowest,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Rounded.full,
    backgroundColor: Colors.surfaceContainerLow,
  },
  headerTitle: {
    ...Typography.TitleLg,
    fontFamily: 'Manrope_700Bold',
    color: Colors.onSurface,
  },
  content: {
    padding: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.LabelMd,
    fontFamily: 'Inter_700Bold',
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.lg,
    opacity: 0.8,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceContainerLowest,
    padding: Spacing.lg,
    borderRadius: Rounded.xl,
    marginBottom: Spacing.md,
    // Soft standard shadow
    shadowColor: Colors.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 95, 184, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  contactInfo: {
    flex: 1,
    paddingRight: Spacing.xs,
  },
  contactName: {
    ...Typography.BodyLg,
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    color: Colors.onSurface,
    marginBottom: 2,
  },
  contactRole: {
    ...Typography.BodyMd,
    fontSize: 11,
    fontFamily: 'Inter_500Medium',
    color: Colors.onSurfaceVariant,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 95, 184, 0.08)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Rounded.full,
    gap: 4,
  },
  callText: {
    ...Typography.LabelMd,
    fontSize: 11,
    color: Colors.primary,
    fontFamily: 'Inter_700Bold',
  },
  fabContainer: {
    position: 'absolute',
    bottom: Spacing.xl,
    alignSelf: 'center',
    width: '90%',
  },
  fabButton: {
    borderRadius: Rounded.xl,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 6,
  },
  fabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  fabText: {
    ...Typography.BodyLg,
    fontFamily: 'Manrope_700Bold',
    color: Colors.onPrimary,
  }
});
