import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Path } from "react-native-svg";
import { C } from "../theme/colors";
import { useBeep } from "../hooks/useBeep";

function BackIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M9 6l6 6-6 6" stroke={C.text} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
function PlayIcon({ color = "#0F1113", size = 26 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M6 4l14 8-14 8V4z" />
    </Svg>
  );
}
function PauseIcon({ color = "#0F1113", size = 26 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </Svg>
  );
}
function ResetIcon({ color = C.muted, size = 20 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 4v6h6M20 20v-6h-6M4.5 15a8 8 0 0 0 14.3 3.2M19.5 9A8 8 0 0 0 5.2 5.8"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
function PlusIcon() {
  return (
    <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
      <Path d="M12 5v14M5 12h14" stroke={C.text} strokeWidth={2.4} strokeLinecap="round" />
    </Svg>
  );
}
function MinusIcon() {
  return (
    <Svg width={15} height={15} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12h14" stroke={C.text} strokeWidth={2.4} strokeLinecap="round" />
    </Svg>
  );
}

const RADIUS = 92;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function TimerScreen({ route, navigation }) {
  const exercise = route.params?.exercise ?? null;

  const [workSec, setWorkSec] = useState(30);
  const [restSec, setRestSec] = useState(30);
  const [sets, setSets] = useState(3);

  const [phase, setPhase] = useState("ready"); // ready | work | rest | done
  const [timeLeft, setTimeLeft] = useState(workSec);
  const [currentSet, setCurrentSet] = useState(1);
  const [running, setRunning] = useState(false);

  const beep = useBeep();
  const intervalRef = useRef(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const flash = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.05, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => {
    if (!running) return;
    if (timeLeft > 0) return;

    if (phase === "work") {
      if (currentSet >= sets) {
        beep("done");
        setPhase("done");
        setRunning(false);
      } else {
        beep("rest");
        setPhase("rest");
        setTimeLeft(restSec);
      }
    } else if (phase === "rest") {
      beep("work");
      setCurrentSet((s) => s + 1);
      setPhase("work");
      setTimeLeft(workSec);
    }
    flash();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const start = () => {
    if (phase === "ready" || phase === "done") {
      setPhase("work");
      setTimeLeft(workSec);
      setCurrentSet(1);
    }
    setRunning(true);
    beep("work");
  };
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setPhase("ready");
    setTimeLeft(workSec);
    setCurrentSet(1);
  };

  const total = phase === "rest" ? restSec : workSec;
  const pct = phase === "ready" ? 1 : Math.max(0, timeLeft / total);

  const phaseColor =
    phase === "work" ? C.lime : phase === "rest" ? C.cyan : phase === "done" ? C.lime : C.muted;
  const phaseLabel =
    phase === "ready" ? "جاهز؟" : phase === "work" ? "تمرين!" : phase === "rest" ? "راحة" : "خلصتي 💪";

  const adjust = (setter, val, min, max, delta) => {
    if (running) return;
    setter(Math.min(max, Math.max(min, val + delta)));
  };

  const rows = [
    { label: "مدة التمرين (ثانية)", val: workSec, setter: setWorkSec, min: 5, max: 180, step: 5 },
    { label: "مدة الراحة (ثانية)", val: restSec, setter: setRestSec, min: 5, max: 120, step: 5 },
    { label: "عدد المجموعات", val: sets, setter: setSets, min: 1, max: 10, step: 1 },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {exercise ? exercise.name : "مؤقت حر"}
          </Text>
        </View>

        <Animated.View style={[styles.ringWrap, { transform: [{ scale: scaleAnim }] }]}>
          <Svg width={220} height={220}>
            <Circle
              cx={110} cy={110} r={RADIUS}
              stroke={C.surfaceLight} strokeWidth={14} fill="none"
            />
            <Circle
              cx={110} cy={110} r={RADIUS}
              stroke={phaseColor} strokeWidth={14} fill="none"
              strokeLinecap="round"
              strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
              strokeDashoffset={CIRCUMFERENCE * (1 - pct)}
              rotation={-90}
              origin="110, 110"
            />
          </Svg>
          <View style={styles.ringCenter}>
            <Text style={[styles.phaseLabel, { color: phaseColor }]}>{phaseLabel}</Text>
            <Text style={styles.bigTime}>{phase === "ready" ? workSec : timeLeft}</Text>
            <Text style={styles.setLabel}>
              المجموعة {Math.min(currentSet, sets)} / {sets}
            </Text>
          </View>
        </Animated.View>

        <View style={styles.dots}>
          {Array.from({ length: sets }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i < currentSet - 1 || phase === "done"
                      ? C.lime
                      : i === currentSet - 1 && phase !== "ready"
                      ? phaseColor
                      : C.surfaceLight,
                },
              ]}
            />
          ))}
        </View>

        <View style={styles.controls}>
          <TouchableOpacity onPress={reset} style={styles.circleBtnSmall}>
            <ResetIcon />
          </TouchableOpacity>
          <TouchableOpacity onPress={running ? pause : start} style={styles.circleBtnBig}>
            {running ? <PauseIcon /> : <PlayIcon />}
          </TouchableOpacity>
          <View style={{ width: 52 }} />
        </View>

        <View style={[styles.settingsCard, { opacity: running ? 0.5 : 1 }]}>
          <Text style={styles.settingsTitle}>
            إعدادات المؤقت {running ? "(وقّف المؤقت باش تبدّل)" : ""}
          </Text>
          {rows.map((row, i) => (
            <View key={i} style={styles.settingRow}>
              <Text style={styles.settingLabel}>{row.label}</Text>
              <View style={styles.stepper}>
                <TouchableOpacity
                  disabled={running}
                  onPress={() => adjust(row.setter, row.val, row.min, row.max, -row.step)}
                  style={styles.stepBtn}
                >
                  <MinusIcon />
                </TouchableOpacity>
                <Text style={styles.stepVal}>{row.val}</Text>
                <TouchableOpacity
                  disabled={running}
                  onPress={() => adjust(row.setter, row.val, row.min, row.max, row.step)}
                  style={styles.stepBtn}
                >
                  <PlusIcon />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  container: { flex: 1, alignItems: "center", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
  headerRow: { flexDirection: "row", alignItems: "center", gap: 8, width: "100%", marginBottom: 8 },
  backBtn: {
    padding: 8,
    borderRadius: 999,
    backgroundColor: C.surface,
    transform: [{ scaleX: -1 }],
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: C.text, flexShrink: 1 },
  ringWrap: { alignItems: "center", justifyContent: "center", marginVertical: 24 },
  ringCenter: { position: "absolute", alignItems: "center" },
  phaseLabel: { fontSize: 14, fontWeight: "700", marginBottom: 4 },
  bigTime: { fontSize: 48, fontWeight: "800", color: C.text },
  setLabel: { fontSize: 12, marginTop: 4, color: C.muted },
  dots: { flexDirection: "row", gap: 6, marginBottom: 24 },
  dot: { width: 10, height: 10, borderRadius: 999 },
  controls: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 24 },
  circleBtnSmall: {
    padding: 14, borderRadius: 999, backgroundColor: C.surface, borderWidth: 1, borderColor: C.border,
  },
  circleBtnBig: { padding: 20, borderRadius: 999, backgroundColor: C.lime },
  settingsCard: {
    width: "100%", borderRadius: 16, padding: 16, gap: 12,
    backgroundColor: C.surface, borderWidth: 1, borderColor: C.border,
  },
  settingsTitle: { fontSize: 12, fontWeight: "700", color: C.muted, marginBottom: 4 },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  settingLabel: { fontSize: 14, color: C.text },
  stepper: { flexDirection: "row", alignItems: "center", gap: 12 },
  stepBtn: {
    width: 32, height: 32, borderRadius: 999, alignItems: "center", justifyContent: "center",
    backgroundColor: C.surfaceLight,
  },
  stepVal: { fontSize: 16, fontWeight: "800", width: 32, textAlign: "center", color: C.lime },
});
