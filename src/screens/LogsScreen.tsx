import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function LogsScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* TopAppBar */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="wifi" size={24} color={Colors.primary} />
          <Text style={styles.headerTitle}>NeuroMonitor</Text>
        </View>
        <TouchableOpacity style={styles.sosButton} onPress={() => navigation.navigate('Alert')}>
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header & Cloud Sync Section */}
        <View style={styles.pageHeaderSection}>
          <Text style={styles.pageTitle}>History Logs</Text>
          <View style={styles.syncBadge}>
            <MaterialCommunityIcons name="cloud-check" size={14} color={Colors.onSurfaceVariant} />
            <Text style={styles.syncText}>Last synced: 5 mins ago</Text>
          </View>
        </View>

        {/* Asymmetric Timeline Layout */}
        <View style={styles.timelineContainer}>
          {/* Timeline Line */}
          <View style={styles.timelineLine} />

          {/* Date Header */}
          <View style={styles.dateHeader}>
            <View style={[styles.dateLine, { backgroundColor: Colors.primary }]} />
            <Text style={styles.dateText}>Today, Oct 24</Text>
          </View>

          {/* Event Log Item: Critical */}
          <View style={styles.logItem}>
            <View style={[styles.timelineIcon, { backgroundColor: Colors.tertiaryContainer }]}>
              <MaterialCommunityIcons name="alert" size={18} color={Colors.onTertiaryContainer} />
            </View>
            <View style={styles.logCard}>
              <View style={styles.logCardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.logTypeLabel, { color: Colors.tertiary }]}>ANOMALOUS SPIKE</Text>
                  <Text style={styles.logTitle}>Theta-Alpha Dissociation</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.logTime}>14:22 PM</Text>
                  <Text style={styles.logDuration}>Duration: 42s</Text>
                </View>
              </View>
              <View style={[styles.logStatusContainer, { backgroundColor: Colors.surfaceContainer }]}>
                {/* Visual Representation Graphic */}
                <View style={styles.graphicBars}>
                  <View style={[styles.bar, { height: '50%', backgroundColor: Colors.tertiary, opacity: 0.2 }]} />
                  <View style={[styles.bar, { height: '66%', backgroundColor: Colors.tertiary, opacity: 0.4 }]} />
                  <View style={[styles.bar, { height: '100%', backgroundColor: Colors.tertiary, opacity: 1 }]} />
                  <View style={[styles.bar, { height: '75%', backgroundColor: Colors.tertiary, opacity: 0.6 }]} />
                  <View style={[styles.bar, { height: '33%', backgroundColor: Colors.tertiary, opacity: 0.2 }]} />
                </View>
                <View style={{ backgroundColor: Colors.tertiary, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Rounded.full }}>
                  <Text style={{ color: Colors.onTertiary, fontSize: 10, fontFamily: 'Inter_700Bold', textTransform: 'uppercase' }}>Critical Risk</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Event Log Item: Stable */}
          <View style={styles.logItem}>
            <View style={[styles.timelineIcon, { backgroundColor: Colors.primaryContainer }]}>
              <MaterialCommunityIcons name="check-circle" size={18} color={Colors.primary} />
            </View>
            <View style={styles.logCard}>
              <View style={styles.logCardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.logTypeLabel, { color: Colors.primary }]}>PATTERN BASELINE</Text>
                  <Text style={styles.logTitle}>Deep Sleep Phase (N3)</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.logTime}>11:05 AM</Text>
                  <Text style={styles.logDuration}>Duration: 1h 12m</Text>
                </View>
              </View>
              <View style={[styles.logStatusContainer, { backgroundColor: 'rgba(204, 230, 250, 0.3)' }]}>
                {/* Visual Representation Graphic */}
                <View style={{ flex: 1, paddingRight: Spacing.md }}>
                  <View style={{ width: '100%', height: 4, backgroundColor: 'rgba(0, 72, 141, 0.1)', borderRadius: 2 }}>
                    <View style={{ width: '66%', height: '100%', backgroundColor: Colors.primary, borderRadius: 2 }} />
                  </View>
                </View>
                <View style={{ backgroundColor: Colors.primaryContainer, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Rounded.full }}>
                  <Text style={{ color: Colors.onPrimaryContainer, fontSize: 10, fontFamily: 'Inter_700Bold', textTransform: 'uppercase' }}>Stable</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Date Header */}
          <View style={[styles.dateHeader, { paddingTop: Spacing.xl }]}>
            <View style={[styles.dateLine, { backgroundColor: Colors.outlineVariant }]} />
            <Text style={styles.dateText}>Yesterday, Oct 23</Text>
          </View>

          {/* Event Log Item: Elevated */}
          <View style={styles.logItem}>
            <View style={[styles.timelineIcon, { backgroundColor: Colors.secondaryContainer }]}>
              <MaterialCommunityIcons name="alert-circle" size={18} color={Colors.onSecondaryContainer} />
            </View>
            <View style={styles.logCard}>
              <View style={styles.logCardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.logTypeLabel, { color: Colors.onSecondaryContainer }]}>MINOR DEVIATION</Text>
                  <Text style={styles.logTitle}>High-Beta Activity Burst</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.logTime}>22:18 PM</Text>
                  <Text style={styles.logDuration}>Duration: 14s</Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.sm }}>
                <Text style={{ flex: 1, ...Typography.LabelMd, color: Colors.onSurfaceVariant, lineHeight: 18 }}>
                  System noted unusual cognitive load during active state. Correlation with movement detected.
                </Text>
                <View style={{ backgroundColor: Colors.secondaryContainer, paddingHorizontal: 12, paddingVertical: 4, borderRadius: Rounded.full }}>
                  <Text style={{ color: Colors.onSecondaryContainer, fontSize: 10, fontFamily: 'Inter_700Bold', textTransform: 'uppercase' }}>Elevated</Text>
                </View>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Navigation Shell Mock */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Dashboard')}>
          <MaterialCommunityIcons name="chart-line" size={24} color={Colors.outline} />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialCommunityIcons name="history" size={24} color={Colors.primaryContainer} />
          <Text style={styles.navTextActive}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Contacts')}>
          <MaterialCommunityIcons name="account-group" size={24} color={Colors.outline} />
          <Text style={styles.navText}>Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Settings')}>
          <MaterialCommunityIcons name="cog" size={24} color={Colors.outline} />
          <Text style={styles.navText}>Settings</Text>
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
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  headerTitle: { ...Typography.TitleLg, color: Colors.primary, fontFamily: 'Manrope_700Bold' },
  sosButton: {
    backgroundColor: Colors.tertiary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Rounded.full,
    shadowColor: Colors.tertiary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  sosText: { ...Typography.LabelMd, color: Colors.onError, fontFamily: 'Manrope_700Bold', letterSpacing: 1 },
  scrollContent: { padding: Spacing.lg, paddingBottom: 120 },
  pageHeaderSection: { marginBottom: Spacing.xl, gap: Spacing.xs },
  pageTitle: { ...Typography.DisplayLg, fontSize: 32, lineHeight: 36, letterSpacing: -0.5, color: Colors.onSurface },
  syncBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surfaceContainer, alignSelf: 'flex-start', paddingHorizontal: Spacing.md, paddingVertical: 6, borderRadius: Rounded.full, gap: Spacing.xs },
  syncText: { ...Typography.LabelMd, color: Colors.onSurfaceVariant },
  timelineContainer: { position: 'relative' },
  timelineLine: { position: 'absolute', left: 16, top: Spacing.md, bottom: Spacing.md, width: 2, backgroundColor: Colors.outlineVariant, opacity: 0.3 },
  dateHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.sm, zIndex: 10, alignSelf: 'flex-start' },
  dateLine: { width: 32, height: 2 },
  dateText: { ...Typography.LabelMd, fontFamily: 'Inter_700Bold', textTransform: 'uppercase', letterSpacing: 1, color: Colors.onSurfaceVariant },
  logItem: { position: 'relative', paddingLeft: 46, marginBottom: Spacing.lg },
  timelineIcon: { position: 'absolute', left: 0, top: 4, width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', zIndex: 10, borderWidth: 4, borderColor: Colors.surfaceContainerLow },
  logCard: { backgroundColor: Colors.surfaceContainerLowest, padding: Spacing.lg, borderRadius: Spacing.xl, shadowColor: Colors.onSurface, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.04, shadowRadius: 10, elevation: 1 },
  logCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.md },
  logTypeLabel: { ...Typography.LabelMd, fontFamily: 'Inter_700Bold', letterSpacing: 1, marginBottom: 2 },
  logTitle: { ...Typography.TitleLg, fontSize: 18, fontFamily: 'Manrope_700Bold', color: Colors.onSurface },
  logTime: { ...Typography.LabelMd, fontFamily: 'Inter_600SemiBold', color: Colors.onSurface },
  logDuration: { ...Typography.LabelMd, color: Colors.onSurfaceVariant, marginTop: 2 },
  logStatusContainer: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, borderRadius: Rounded.lg, gap: Spacing.sm },
  graphicBars: { flex: 1, height: 32, flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  bar: { flex: 1, borderTopLeftRadius: 2, borderTopRightRadius: 2 },
  bottomNav: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    paddingBottom: Spacing.xl, paddingTop: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.98)',
    borderTopLeftRadius: Spacing.xl, borderTopRightRadius: Spacing.xl,
    shadowColor: '#000', shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.05, shadowRadius: 15, elevation: 20
  },
  navItem: { alignItems: 'center', justifyContent: 'center', padding: Spacing.sm },
  navItemActive: { alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm, backgroundColor: Colors.surfaceContainer, borderRadius: Rounded.lg },
  navText: { ...Typography.LabelMd, fontSize: 10, color: Colors.outline, marginTop: 4 },
  navTextActive: { ...Typography.LabelMd, fontSize: 10, color: Colors.primary, marginTop: 4, fontFamily: 'Inter_700Bold' },
});
