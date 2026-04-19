import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }: any) {
  const [cloudSync, setCloudSync] = useState(true);
  const [loudAlarms, setLoudAlarms] = useState(true);
  const [autoSms, setAutoSms] = useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="wifi" size={20} color={Colors.primaryContainer} />
          <Text style={styles.headerTitle}>NeuroMonitor</Text>
        </View>
        <TouchableOpacity style={styles.sosButton} onPress={() => navigation.navigate('Alert')}>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>System Settings</Text>

        {/* Section: Device Config */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>HARDWARE CONFIGURATION</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name="memory" size={20} color={Colors.primary} />
                </View>
                <View>
                  <Text style={styles.settingLabel}>Edge Processor Node</Text>
                  <Text style={styles.settingDesc}>Paired: R-Pi Node-04</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.outline} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name="bluetooth" size={20} color={Colors.primary} />
                </View>
                <View>
                  <Text style={styles.settingLabel}>EEG Sensor Array</Text>
                  <Text style={styles.settingDesc}>Connected (Signal: Strong)</Text>
                </View>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.outline} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Section: Alert Thresholds */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>CRITICAL ALERTS</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: 'rgba(186, 26, 26, 0.1)' }]}>
                  <MaterialCommunityIcons name="volume-high" size={20} color={Colors.tertiary} />
                </View>
                <View>
                  <Text style={styles.settingLabel}>Override Silent Mode</Text>
                  <Text style={styles.settingDesc}>Force loud alarms on seizures</Text>
                </View>
              </View>
              <Switch
                value={loudAlarms}
                onValueChange={setLoudAlarms}
                trackColor={{ true: Colors.tertiaryContainer, false: Colors.outlineVariant }}
                thumbColor={loudAlarms ? Colors.tertiary : Colors.surface}
              />
            </View>

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: 'rgba(186, 26, 26, 0.1)' }]}>
                  <MaterialCommunityIcons name="message-alert" size={20} color={Colors.tertiary} />
                </View>
                <View>
                  <Text style={styles.settingLabel}>Automated Emergency SMS</Text>
                  <Text style={styles.settingDesc}>Notify rapid response contacts</Text>
                </View>
              </View>
              <Switch
                value={autoSms}
                onValueChange={setAutoSms}
                trackColor={{ true: Colors.tertiaryContainer, false: Colors.outlineVariant }}
                thumbColor={autoSms ? Colors.tertiary : Colors.surface}
              />
            </View>
          </View>
        </View>

        {/* Section: Cloud sync */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>DATA & SYNC</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <MaterialCommunityIcons name="cloud-sync" size={20} color={Colors.primary} />
                </View>
                <View>
                  <Text style={styles.settingLabel}>Real-time Cloud Sync</Text>
                  <Text style={styles.settingDesc}>Pushes EEG logs to server</Text>
                </View>
              </View>
              <Switch
                value={cloudSync}
                onValueChange={setCloudSync}
                trackColor={{ true: Colors.primaryContainer, false: Colors.outlineVariant }}
                thumbColor={cloudSync ? Colors.primary : Colors.surface}
              />
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Bottom Navigation Shell */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Dashboard')}>
          <MaterialCommunityIcons name="chart-line" size={24} color={Colors.outline} />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Logs')}>
          <MaterialCommunityIcons name="history" size={24} color={Colors.outline} />
          <Text style={styles.navText}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Contacts')}>
          <MaterialCommunityIcons name="account-group" size={24} color={Colors.outline} />
          <Text style={styles.navText}>Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialCommunityIcons name="cog" size={24} color={Colors.primary} />
          <Text style={styles.navTextActive}>Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.surfaceContainerLow },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  headerTitle: { ...Typography.TitleLg, fontSize: 18, color: Colors.primary, fontFamily: 'Manrope_700Bold' },
  sosButton: {
    backgroundColor: Colors.tertiary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: Rounded.md,
    shadowColor: Colors.tertiary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  sosText: { ...Typography.LabelMd, color: Colors.onError, fontFamily: 'Manrope_700Bold' },
  scrollContent: { padding: Spacing.lg, paddingBottom: 140 },
  pageTitle: { ...Typography.DisplayLg, fontSize: 32, lineHeight: 36, letterSpacing: -0.5, color: Colors.onSurface, marginBottom: Spacing.xl },
  section: { marginBottom: Spacing.xl },
  sectionHeader: { ...Typography.LabelMd, fontFamily: 'Inter_700Bold', color: Colors.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginBottom: Spacing.md, opacity: 0.8 },
  card: { backgroundColor: Colors.surfaceContainerLowest, borderRadius: Spacing.xl, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)', shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 10, elevation: 1 },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.lg },
  settingLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, paddingRight: Spacing.md },
  iconContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0, 95, 184, 0.08)', justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md },
  settingLabel: { ...Typography.BodyLg, fontSize: 15, fontFamily: 'Manrope_700Bold', color: Colors.onSurface, marginBottom: 2 },
  settingDesc: { ...Typography.BodyMd, fontSize: 12, fontFamily: 'Inter_500Medium', color: Colors.onSurfaceVariant },
  divider: { height: 1, backgroundColor: 'rgba(0,0,0,0.05)', marginLeft: 72 },
  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    paddingBottom: Spacing.xl, paddingTop: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopLeftRadius: Spacing.xl, borderTopRightRadius: Spacing.xl,
    shadowColor: '#000', shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.05, shadowRadius: 15, elevation: 20
  },
  navItem: { alignItems: 'center', justifyContent: 'center', padding: Spacing.sm },
  navItemActive: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, backgroundColor: '#eff6ff', borderRadius: Rounded.lg },
  navText: { ...Typography.LabelMd, fontSize: 10, color: Colors.outline, marginTop: 4 },
  navTextActive: { ...Typography.LabelMd, fontSize: 10, color: Colors.primary, marginTop: 4, fontFamily: 'Inter_700Bold' },
});
