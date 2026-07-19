import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { C } from "../theme/colors";
import { MUSCLES } from "../data/exercises";

const FRONT_IMG = require("../../assets/body-front.png");
const BACK_IMG = require("../../assets/body-back.png");

const FRONT_RATIO = 460 / 717;
const BACK_RATIO = 460 / 731;

// مناطق الضغط (بالنسبة المئوية من عرض/ارتفاع الصورة)، محسوبة من الصورة الحقيقية
const ZONES = {
  front: [
    { id: "shoulders", left: 13.2, top: 17.2, width: 14.6, height: 12.3 },
    { id: "shoulders", left: 70.8, top: 17.2, width: 14.6, height: 12.3 },
    { id: "chest", left: 27.0, top: 18.2, width: 44.6, height: 19.2 },
    { id: "abs", left: 34.7, top: 37.4, width: 30.0, height: 14.8 },
    { id: "arms", left: 13.2, top: 29.5, width: 13.8, height: 44.3 },
    { id: "arms", left: 71.6, top: 29.5, width: 13.8, height: 44.3 },
    { id: "legs", left: 30.9, top: 45.3, width: 16.1, height: 53.1 },
    { id: "legs", left: 51.6, top: 45.3, width: 16.1, height: 53.1 },
  ],
  back: [
    { id: "shoulders", left: 22.8, top: 9.9, width: 14.9, height: 11.8 },
    { id: "shoulders", left: 64.5, top: 9.9, width: 14.9, height: 11.8 },
    { id: "back", left: 29.9, top: 21.7, width: 47.1, height: 33.6 },
    { id: "arms", left: 14.2, top: 21.7, width: 15.7, height: 47.5 },
    { id: "arms", left: 77.0, top: 21.7, width: 15.8, height: 47.5 },
    { id: "legs", left: 31.4, top: 54.3, width: 18.9, height: 39.6 },
    { id: "legs", left: 54.2, top: 54.3, width: 16.6, height: 39.6 },
  ],
};

export default function BodyMap({ onSelect, mapWidth = 190 }) {
  const [view, setView] = useState("front");
  const [hovered, setHovered] = useState(null);

  const img = view === "front" ? FRONT_IMG : BACK_IMG;
  const ratio = view === "front" ? FRONT_RATIO : BACK_RATIO;
  const mapHeight = mapWidth / ratio;

  return (
    <View style={styles.wrap}>
      <View style={styles.toggle}>
        {[
          { key: "front", label: "أمامي" },
          { key: "back", label: "خلفي" },
        ].map((v) => (
          <TouchableOpacity
            key={v.key}
            onPress={() => {
              setView(v.key);
              setHovered(null);
            }}
            style={[
              styles.toggleBtn,
              { backgroundColor: view === v.key ? C.lime : "transparent" },
            ]}
          >
            <Text
              style={{
                fontWeight: "800",
                fontSize: 14,
                color: view === v.key ? "#0F1113" : C.muted,
              }}
            >
              {v.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={{ width: mapWidth, height: mapHeight }}>
        <Image
          source={img}
          style={{ width: mapWidth, height: mapHeight }}
          resizeMode="contain"
        />
        {ZONES[view].map((z, i) => (
          <TouchableOpacity
            key={view + i}
            activeOpacity={0.7}
            onPressIn={() => setHovered(z.id)}
            onPress={() => onSelect(z.id)}
            style={{
              position: "absolute",
              left: `${z.left}%`,
              top: `${z.top}%`,
              width: `${z.width}%`,
              height: `${z.height}%`,
              borderRadius: 999,
              backgroundColor:
                hovered === z.id ? "rgba(198,255,61,0.28)" : "transparent",
              borderWidth: hovered === z.id ? 2 : 0,
              borderColor: C.lime,
            }}
          />
        ))}
      </View>

      <Text style={styles.label}>
        {hovered ? MUSCLES.find((m) => m.id === hovered)?.name : "اضغط على عضلة"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center" },
  toggle: {
    flexDirection: "row",
    gap: 4,
    marginBottom: 12,
    borderRadius: 999,
    padding: 4,
    backgroundColor: C.surface,
    borderWidth: 1,
    borderColor: C.border,
  },
  toggleBtn: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 999,
  },
  label: {
    fontSize: 14,
    marginTop: 8,
    height: 20,
    fontWeight: "800",
    color: C.lime,
  },
});
