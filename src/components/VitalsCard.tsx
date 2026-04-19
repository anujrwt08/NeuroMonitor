import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import { Colors, Typography, Spacing, Rounded } from '../theme/Theme';

interface VitalsCardProps {
  title: string;
  value: string;
  unit: string;
  status: 'Critical' | 'Elevated' | 'Stable';
  trendData: string; // SVG Path 'd'
}

export default function VitalsCard({ title, value, unit, status, trendData }: VitalsCardProps) {
  let statusColor = Colors.primaryContainer;
  let statusBg = Colors.surfaceContainer;
  let lineColor = Colors.primary;

  if (status === 'Critical') {
    statusColor = Colors.onErrorContainer;
    statusBg = Colors.errorContainer;
    lineColor = Colors.tertiary;
  } else if (status === 'Elevated') {
    statusColor = Colors.onSecondaryContainer;
    statusBg = Colors.secondaryContainer;
    lineColor = Colors.secondary;
  } else if (status === 'Stable') {
    statusColor = Colors.onPrimaryContainer;
    statusBg = Colors.primaryContainer;
    lineColor = Colors.primary;
  }

  // Simplified gradient path (Closing the path to the bottom)
  const areaPath = `${trendData} L 300 100 L 0 100 Z`;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={[styles.statusBadge, { backgroundColor: statusBg }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
      </View>
      
      <View style={styles.dataRow}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>

      <View style={styles.chartContainer}>
        <Svg height="80" width="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
          <Defs>
            <SvgLinearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={lineColor} stopOpacity="0.2" />
              <Stop offset="1" stopColor={lineColor} stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Path d={areaPath} fill={`url(#grad-${title})`} />
          <Path d={trendData} fill="none" stroke={lineColor} strokeWidth="3" strokeLinejoin="round" />
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surfaceContainerLowest,
    borderRadius: Rounded.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    // The Layering Principle
    shadowColor: Colors.onSurface,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  title: {
    ...Typography.LabelMd,
    color: Colors.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Rounded.full,
  },
  statusText: {
    ...Typography.LabelMd,
    fontFamily: 'Inter_700Bold',
  },
  dataRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.xs,
  },
  value: {
    ...Typography.HeadlineMd,
    color: Colors.onSurface,
    fontSize: 36,
  },
  unit: {
    ...Typography.BodyMd,
    color: Colors.onSurfaceVariant,
  },
  chartContainer: {
    marginTop: Spacing.md,
    height: 80,
    marginLeft: -Spacing.lg,
    marginRight: -Spacing.lg,
    marginBottom: -Spacing.lg,
    overflow: 'hidden',
    borderBottomLeftRadius: Rounded.xl,
    borderBottomRightRadius: Rounded.xl,
  }
});
