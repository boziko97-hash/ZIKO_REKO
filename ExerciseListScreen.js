import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { C, DIFF_COLOR } from "../theme/colors";
import { MUSCLES, EXERCISES } from "../data/exercises";

function BackIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 6l6 6-6 6"
        stroke={C.text}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function PlayIcon() {
  return (
    <Svg width={15} height={15} viewBox="0 0 24 24" fill="#0F1113">
      <Path d="M6 4l14 8-14 8V4z" />
    </Svg>
  );
}

export default function ExerciseListScreen({ route, navigation }) {
  const { muscleId } = route.params;
  const [filter, setFilter] = useState("all");
  const muscle = MUSCLES.find((m) => m.id === muscleId);
  const list = EXERCISES[muscleId].filter(
    (ex) => filter === "all" || ex.equipment === filter
  );

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>تمارين {muscle.name}</Text>
        </View>

        <View style={styles.filterRow}>
          {[
            { key: "all", label: "الكل" },
            { key: "none", label: "بلا معدات" },
            { key: "basic", label: "معدات بسيطة" },
          ].map((f) => (
            <TouchableOpacity
              key={f.key}
              onPress={() => setFilter(f.key)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: filter === f.key ? C.lime : C.surface,
                  borderColor: filter === f.key ? C.lime : C.border,
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "700",
                  color: filter === f.key ? "#0F1113" : C.muted,
                }}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {list.length === 0 && (
          <Text style={styles.empty}>ماكاينش تمارين بهاد الفلتر، جرب فلتر آخر.</Text>
        )}

        {list.map((ex, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.exName}>{ex.name}</Text>
              <View
                style={[styles.badge, { backgroundColor: DIFF_COLOR[ex.difficulty] }]}
              >
                <Text style={styles.badgeText}>{ex.difficulty}</Text>
              </View>
            </View>

            {ex.steps.map((s, j) => (
              <View key={j} style={styles.stepRow}>
                <Text style={styles.stepNum}>{j + 1}.</Text>
                <Text style={styles.stepText}>{s}</Text>
              </View>
            ))}

            <View style={styles.cardFooter}>
              <Text style={styles.equipText}>
                {ex.equipment === "none" ? "بلا معدات" : "معدات بسيطة"}
              </Text>
              <TouchableOpacity
                style={styles.startBtn}
                activeOpacity={0.85}
                onPress={() => navigation.navigate("Timer", { exercise: ex })}
              >
                <PlayIcon />
                <Text style={styles.startText}>ابدأ</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  container: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 16 },
  backBtn: {
    padding: 8,
    borderRadius: 999,
    backgroundColor: C.surface,
    transform: [{ scaleX: -1 }],
  },
  headerTitle: { fontSize: 20, fontWeight: "800", color: C.text },
  filterRow: { flexDirection: "row", gap: 8, marginBottom: 18 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  empty: { textAlign: "center", paddingVertical: 32, fontSize: 14, color: C.muted },
  card: {
    backgroundColor: C.surface,
    borderColor: C.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  exName: { fontSize: 16, fontWeight: "700", color: C.text, flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, marginStart: 8 },
  badgeText: { fontSize: 11, fontWeight: "700", color: "#0F1113" },
  stepRow: { flexDirection: "row", gap: 6, marginBottom: 4 },
  stepNum: { color: C.lime, fontSize: 13 },
  stepText: { color: C.muted, fontSize: 13, lineHeight: 19, flex: 1 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  equipText: { fontSize: 11, fontWeight: "500", color: C.muted },
  startBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: C.lime,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  startText: { fontSize: 14, fontWeight: "800", color: "#0F1113" },
});
