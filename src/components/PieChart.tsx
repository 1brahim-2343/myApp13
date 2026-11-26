import React, { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  PieChart as GiftedPieChart,
  pieDataItem,
} from "react-native-gifted-charts";
import { ChartPoint } from "@/types/models";
import { router } from "expo-router";

type Props = {
  title: string;
  points: ChartPoint[];
};

const RANDOM_PIE_COLORS = [
  "#4F46E5",
  "#06B6D4",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
];

export function PieChart({ title, points }: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const max = Math.max(1, ...points.map((p) => p.value));

  const chartData: pieDataItem[] = useMemo(
    () =>
      points.map((point, index) => ({
        value: point.value,
        text: point.label,
        color: RANDOM_PIE_COLORS[index % RANDOM_PIE_COLORS.length],
        focused: index === selectedIndex,
      })),
    [points, selectedIndex],
  );

  const selectedPoint =
    selectedIndex !== null ? (points[selectedIndex] ?? null) : null;

  const handleSelect = (index: number) => {
    const nextIndex = selectedIndex === index ? null : index;
    setSelectedIndex(nextIndex);

    if (points[index]) {
      router.push("/(app)/clients");
    }
  };

  if (points.length === 0 || max <= 0) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.emptyText}>No revenue data available.</Text>
      </View>
    );
  }

  const selectedPercentage =
    selectedPoint !== null
      ? ((selectedPoint.value / max) * 100).toFixed(1)
      : null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <View style={styles.chartWrapper}>
        <GiftedPieChart
          data={chartData}
          donut
          radius={105}
          innerRadius={58}
          showText
          textColor="#FFFFFF"
          textSize={12}
          sectionAutoFocus
          onPress={(_item: pieDataItem, index: number) => handleSelect(index)}
          centerLabelComponent={() => (
            <View style={styles.centerLabel}>
              <Text style={styles.centerTitle} numberOfLines={1}>
                {selectedPoint ? selectedPoint.label : "Total"}
              </Text>
              <Text style={styles.centerValue}>
                ${(selectedPoint ? selectedPoint.value : max).toLocaleString()}
              </Text>
              {selectedPercentage && (
                <Text style={styles.centerPercent}>{selectedPercentage}%</Text>
              )}
            </View>
          )}
        />
      </View>

      <View style={styles.legend}>
        {points.map((point, index) => {
          const isSelected = index === selectedIndex;
          const color = RANDOM_PIE_COLORS[index % RANDOM_PIE_COLORS.length];
          const pct = ((point.value / max) * 100).toFixed(1);

          return (
            <Pressable
              key={`${point.label}-${index}`}
              onPress={() => handleSelect(index)}
              style={[styles.legendRow, isSelected && styles.legendRowSelected]}
            >
              <View style={[styles.dot, { backgroundColor: color }]} />
              <Text style={styles.legendLabel}>{point.label}</Text>
              <Text style={styles.legendValue}>
                ${point.value.toLocaleString()} ({pct}%)
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    paddingVertical: 24,
  },
  chartWrapper: {
    alignItems: "center",
    marginBottom: 16,
  },
  centerLabel: {
    alignItems: "center",
    justifyContent: "center",
    maxWidth: 96,
  },
  centerTitle: {
    fontSize: 12,
    color: "#6B7280",
  },
  centerValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  centerPercent: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4F46E5",
  },
  legend: {
    gap: 8,
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },
  legendRowSelected: {
    backgroundColor: "#EEF2FF",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  legendLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
    color: "#1F2937",
  },
  legendValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
});
