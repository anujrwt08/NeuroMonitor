import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

const { width } = Dimensions.get('window');

export default function DashboardScreen({ navigation }: any) {
  // EEG SVG Path (matching Stitch)
  const eegPathD = "M0,150 Q25,100 50,150 T100,150 T150,150 T200,130 T250,170 T300,150 T350,140 T400,160 T450,150 T500,80 T550,220 T600,150 T650,150 T700,150 T750,145 T800,155 T850,150 T900,150 T950,150 T1000,150";

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Top Navigation Anchor */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <MaterialCommunityIcons name="wifi" size={20} color={Colors.primaryContainer} />
          <Text style={styles.headerTitle}>NeuroMonitor</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.sensorBadge}>
            <View style={styles.pulseDot} />
            <Text style={styles.sensorText} numberOfLines={1}>R-Pi Sensor</Text>
          </View>
          <TouchableOpacity style={styles.sosButton} onPress={() => navigation.navigate('Alert')}>
            <Text style={styles.sosText}>SOS</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Primary Metric: Seizure Risk Gauge */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Seizure Risk</Text>
          
          <View style={styles.gaugeContainer}>
            <Svg width="160" height="160" viewBox="0 0 224 224" style={{ transform: [{ rotate: '-90deg' }] }}>
              <Circle
                cx="112" cy="112" r="100"
                stroke={Colors.surfaceContainerHigh}
                strokeWidth="12"
                fill="transparent"
                origin="112, 112"
              />
              <Circle
                cx="112" cy="112" r="100"
                stroke={Colors.primary}
                strokeWidth="12"
                fill="transparent"
                strokeDasharray="628"
                strokeDashoffset="534"
                origin="112, 112"
              />
            </Svg>
            <View style={styles.gaugeTextContainer}>
              <Text style={styles.gaugePercentage}>15%</Text>
              <Text style={styles.gaugeStatus}>LOW RISK</Text>
            </View>
          </View>

          <View style={styles.gaugeMetrics}>
            <View style={styles.metricRow}>
              <View style={styles.metricRowLeft}>
                <MaterialCommunityIcons name="timer-outline" size={20} color={Colors.primary} />
                <Text style={styles.metricLabel}>Last Event</Text>
              </View>
              <Text style={styles.metricValue}>14d 2h ago</Text>
            </View>
            <View style={styles.metricRow}>
              <View style={styles.metricRowLeft}>
                <MaterialCommunityIcons name="heart-pulse" size={20} color={Colors.primary} />
                <Text style={styles.metricLabel}>Stability</Text>
              </View>
              <Text style={styles.metricValue}>Excellent</Text>
            </View>
          </View>
        </View>

        {/* Emergency SOS Button */}
        <TouchableOpacity style={styles.largeSosButtonContainer} activeOpacity={0.9} onPress={() => navigation.navigate('Alert')}>
          <LinearGradient
            colors={[Colors.tertiary, Colors.tertiaryContainer]}
            style={styles.largeSosButton}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.sosIconCircle}>
              <MaterialCommunityIcons name="alert-decagram" size={40} color={Colors.onError} />
            </View>
            <Text style={styles.largeSosText}>EMERGENCY SOS</Text>
            <Text style={styles.largeSosSubtext}>Hold for 3 seconds to notify emergency contacts and dispatch</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Secondary Metrics: Real-time EEG & Data */}
        <View style={[styles.card, { marginTop: Spacing.xs }]}>
          <View style={styles.eegHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>EEG Real-time Stream</Text>
              <Text style={styles.eegSubtitle}>Monitoring Alpha, Beta, Theta waves</Text>
            </View>
            <View style={styles.eegBadges}>
              <View style={styles.liveBadge}>
                <Text style={styles.liveBadgeText}>LIVE 40Hz</Text>
              </View>
              <View style={styles.channelBadge}>
                <Text style={styles.channelBadgeText}>CH-A1</Text>
              </View>
            </View>
          </View>

          <View style={styles.chartContainer}>
            <Svg width="100%" height="150" viewBox="0 70 1000 230" preserveAspectRatio="none">
              <Defs>
                <SvgLinearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor={Colors.primary} stopOpacity="0.2" />
                  <Stop offset="100%" stopColor={Colors.primary} stopOpacity="0" />
                </SvgLinearGradient>
              </Defs>
              <Path d={eegPathD} stroke={Colors.primary} strokeWidth="3" fill="none" opacity={0.9} />
              <Path d={`${eegPathD} L1000,300 L0,300 Z`} fill="url(#lineGrad)" />
            </Svg>
          </View>

          <View style={styles.vitalsRow}>
            <View style={styles.vitalBlock}>
              <Text style={styles.vitalLabel}>HEART RATE</Text>
              <Text style={styles.vitalValue}>72 <Text style={styles.vitalUnit}>BPM</Text></Text>
            </View>
            <View style={styles.vitalBlock}>
              <Text style={styles.vitalLabel}>SPO2</Text>
              <Text style={styles.vitalValue}>98 <Text style={styles.vitalUnit}>%</Text></Text>
            </View>
            <View style={styles.vitalBlock}>
              <Text style={styles.vitalLabel}>BODY TEMP</Text>
              <Text style={styles.vitalValue}>36.7 <Text style={styles.vitalUnit}>°C</Text></Text>
            </View>
          </View>
        </View>

        {/* Status Cards (Bento) */}
        <View style={styles.bentoGrid}>
          <View style={styles.bentoCard}>
            <View style={styles.bentoIconContainer}>
              <MaterialCommunityIcons name="memory" size={24} color={Colors.primary} />
            </View>
            <View style={styles.bentoTextContainer}>
              <Text style={styles.bentoLabel} numberOfLines={1}>EDGE PROCESSOR</Text>
              <Text style={styles.bentoValue} numberOfLines={1}>R-Pi Node-04</Text>
              <View style={styles.bentoStatus}>
                <View style={[styles.pulseDot, { backgroundColor: '#22c55e', marginRight: 4 }]} />
                <Text style={styles.bentoStatusText}>OPTIMAL</Text>
              </View>
            </View>
          </View>

          <View style={styles.bentoCard}>
            <View style={styles.bentoIconContainer}>
              <MaterialCommunityIcons name="battery-80" size={24} color={Colors.primary} />
            </View>
            <View style={styles.bentoTextContainer}>
              <Text style={styles.bentoLabel} numberOfLines={1}>SENSOR BATTERY</Text>
              <Text style={styles.bentoValue} numberOfLines={1}>84%</Text>
              <View style={styles.bentoStatus}>
                <Text style={[styles.bentoLabel, { marginTop: 4 }]} numberOfLines={1}>EST. 18 HOURS</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Bottom Navigation Shell Mock */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <MaterialCommunityIcons name="chart-line" size={24} color={Colors.primary} />
          <Text style={styles.navTextActive}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Logs')}>
          <MaterialCommunityIcons name="history" size={24} color={Colors.outline} />
          <Text style={styles.navText}>History</Text>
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
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerTitleContainer: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  headerTitle: { ...Typography.TitleLg, fontSize: 18, color: Colors.primary, fontFamily: 'Manrope_700Bold' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs },
  sensorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 72, 141, 0.05)',
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: Rounded.full,
    maxWidth: 90,
  },
  pulseDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.primary },
  sensorText: { ...Typography.LabelMd, color: Colors.primary, marginLeft: 4, fontSize: 9 },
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
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Spacing.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    shadowColor: Colors.onSurface,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  cardTitle: { ...Typography.TitleLg, color: Colors.onSurfaceVariant, fontFamily: 'Manrope_700Bold' },
  gaugeContainer: { alignItems: 'center', justifyContent: 'center', marginVertical: Spacing.xl },
  gaugeTextContainer: { position: 'absolute', alignItems: 'center' },
  gaugePercentage: { fontSize: 48, fontFamily: 'Manrope_700Bold', color: Colors.onSurface },
  gaugeStatus: { ...Typography.LabelMd, color: Colors.primary, fontFamily: 'Inter_700Bold', marginTop: 4, letterSpacing: 1 },
  gaugeMetrics: { width: '100%', gap: Spacing.sm },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceContainerLow,
    padding: Spacing.md,
    borderRadius: Rounded.lg,
  },
  metricRowLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  metricLabel: { ...Typography.BodyMd, fontFamily: 'Inter_600SemiBold', color: Colors.onSurface },
  metricValue: { ...Typography.BodyMd, color: Colors.onSurfaceVariant },
  largeSosButtonContainer: { marginBottom: Spacing.lg, borderRadius: Spacing.xl, shadowColor: Colors.tertiary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 5 },
  largeSosButton: { padding: Spacing.xl, borderRadius: Spacing.xl, alignItems: 'center', gap: Spacing.sm },
  sosIconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  largeSosText: { ...Typography.TitleLg, color: Colors.onError, fontFamily: 'Manrope_700Bold', letterSpacing: -0.5 },
  largeSosSubtext: { ...Typography.BodyMd, color: Colors.onError, textAlign: 'center', opacity: 0.8 },
  eegHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: Spacing.lg },
  eegSubtitle: { ...Typography.LabelMd, color: Colors.onSurfaceVariant, opacity: 0.6, marginTop: 2 },
  eegBadges: { flexDirection: 'row', gap: Spacing.xs, flexShrink: 0, marginLeft: 8 },
  liveBadge: { backgroundColor: Colors.secondaryContainer, paddingHorizontal: 6, paddingVertical: 4, borderRadius: Rounded.full },
  liveBadgeText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: Colors.onSecondaryFixedVariant },
  channelBadge: { backgroundColor: Colors.surfaceContainer, paddingHorizontal: 6, paddingVertical: 4, borderRadius: Rounded.full },
  channelBadgeText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: Colors.onSurfaceVariant },
  chartContainer: { borderLeftWidth: 2, borderBottomWidth: 2, borderColor: 'rgba(0,0,0,0.05)', marginBottom: Spacing.lg, overflow: 'hidden' },
  vitalsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  vitalBlock: { flex: 1, alignItems: 'flex-start' },
  vitalLabel: { fontSize: 9, fontFamily: 'Inter_700Bold', color: Colors.onSurfaceVariant, opacity: 0.6, letterSpacing: 1, marginBottom: 4 },
  vitalValue: { ...Typography.HeadlineMd, fontSize: 24, fontFamily: 'Manrope_700Bold', color: Colors.onSurface },
  vitalUnit: { fontSize: 10, fontFamily: 'Inter_500Medium', color: Colors.onSurfaceVariant, opacity: 0.6 },
  bentoGrid: { flexDirection: 'row', gap: Spacing.md },
  bentoCard: { flex: 1, backgroundColor: 'rgba(225,227,228,0.3)', borderRadius: Spacing.xl, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)', overflow: 'hidden' },
  bentoIconContainer: { width: 36, height: 36, backgroundColor: Colors.surfaceContainerLowest, borderRadius: Rounded.lg, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.05, elevation: 1 },
  bentoTextContainer: { flex: 1 },
  bentoLabel: { fontSize: 9, fontFamily: 'Inter_700Bold', color: Colors.onSurfaceVariant, opacity: 0.6, textTransform: 'uppercase' },
  bentoValue: { ...Typography.BodyLg, fontSize: 13, fontFamily: 'Manrope_700Bold', color: Colors.onSurface },
  bentoStatus: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  bentoStatusText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: '#16a34a' },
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
