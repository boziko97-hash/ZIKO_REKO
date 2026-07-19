import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { C } from "../theme/colors";
import { MUSCLES, EXERCISES } from "../data/exercises";
import BodyMap from "../components/BodyMap";

function DumbbellIcon({ size = 26, color = C.lime }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 6.5l11 11M4 8l3-3 2 2-3 3-2-2Zm10 10l3-3 2 2-3 3-2-2ZM2.5 9.5l2-2M19.5 16.5l2-2M6 5l2-2M16 18l2-2"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function HomeScreen({ navigation }) {
  const goToList = (muscleId) => {
    navigation.navigate("ExerciseList", { muscleId });
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.titleRow}>
          <DumbbellIcon />
          <Text style={styles.title}>Wkasha</Text>
        </View>
        <Text style={styles.subtitle}>اختار العضلة اللي بغيتي تخدم عليها اليوم</Text>

        <BodyMap onSelect={goToList} />

        <View style={styles.grid}>
          {MUSCLES.map((m) => (
            <TouchableOpacity
              key={m.id}
              onPress={() => goToList(m.id)}
              style={styles.card}
              activeOpacity={0.8}
            >
              <Text style={styles.cardTitle}>{m.name}</Text>
              <Text style={styles.cardSub}>{EXERCISES[m.id].length} تمارين</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  container: { alignItems: "center", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  title: { fontSize: 24, fontWeight: "800", color: C.text },
  subtitle: { fontSize: 14, color: C.muted, marginBottom: 20, textAlign: "center" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 28,
  },
  card: {
    width: "31%",
    backgroundColor: C.surface,
    borderColor: C.border,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  cardTitle: { fontSize: 14, fontWeight: "700", color: C.text },
  cardSub: { fontSize: 11, color: C.muted, marginTop: 4 },
});
