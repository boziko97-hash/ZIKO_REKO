import { useCallback, useRef, useEffect } from "react";
import { Vibration } from "react-native";
import { Audio } from "expo-av";

const SOUNDS = {
  work: require("../../assets/beep-work.wav"),
  rest: require("../../assets/beep-rest.wav"),
  done: require("../../assets/beep-done.wav"),
};

/**
 * تنبيه صوتي + اهتزاز حقيقي عند تبديل مراحل المؤقت (تمرين/راحة/انتهاء)
 */
export function useBeep() {
  const soundRef = useRef(null);

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    }).catch(() => {});

    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
      }
    };
  }, []);

  return useCallback(async (kind = "work") => {
    try {
      Vibration.vibrate(kind === "done" ? [0, 120, 80, 120] : 120);
    } catch (e) {
      /* بعض الأجهزة ما كتدعمش الاهتزاز */
    }
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }
      const { sound } = await Audio.Sound.createAsync(
        SOUNDS[kind] || SOUNDS.work
      );
      soundRef.current = sound;
      await sound.playAsync();
    } catch (e) {
      /* فشل تشغيل الصوت، الاهتزاز البصري كافي */
    }
  }, []);
}
