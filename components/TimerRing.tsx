import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useColors } from "../hooks/useColors";

interface Props {
  durationSeconds: number;
  label?: string;
  color?: string;
  onComplete?: () => void;
  autoStart?: boolean;
}

export function TimerRing({
  durationSeconds,
  label = "Timer",
  color,
  onComplete,
  autoStart = false,
}: Props) {
  const colors = useColors();
  const ringColor = color ?? colors.primary;

  const [remaining, setRemaining] = useState(durationSeconds);
  const [running, setRunning] = useState(autoStart);
  const [finished, setFinished] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progress = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setRemaining(durationSeconds);
    setRunning(autoStart);
    setFinished(false);
    progress.setValue(0);
  }, [durationSeconds, autoStart]);

  useEffect(() => {
    if (running) {
      Animated.timing(progress, {
        toValue: 1,
        duration: remaining * 1000,
        useNativeDriver: false,
      }).start();

      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);
            setFinished(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            onComplete?.();
            return 0;
          }
          if (prev <= 6) {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current!);
      progress.stopAnimation();
    }
    return () => clearInterval(intervalRef.current!);
  }, [running]);

  useEffect(() => {
    if (finished) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.08, duration: 400, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [finished]);

  const toggleTimer = () => {
    if (finished) {
      setRemaining(durationSeconds);
      setFinished(false);
      setRunning(true);
      progress.setValue(0);
    } else {
      setRunning((r) => !r);
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const timeStr = `${mins}:${secs.toString().padStart(2, "0")}`;

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.container, { transform: [{ scale: pulseAnim }] }]}>
        <View style={[styles.ring, { borderColor: finished ? ringColor : colors.border }]}>
          <Text style={[styles.time, { color: finished ? ringColor : colors.text, fontFamily: "Nunito_800ExtraBold" }]}>
            {finished ? "Done!" : timeStr}
          </Text>
          {!finished && (
            <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
          )}
          {finished && (
            <Text style={[styles.label, { color: ringColor }]}>Great job!</Text>
          )}
        </View>
      </Animated.View>

      <View style={[styles.progressTrack, { backgroundColor: colors.muted }]}>
        <Animated.View
          style={[
            styles.progressFill,
            { width: progressWidth, backgroundColor: ringColor },
          ]}
        />
      </View>

      <Pressable
        onPress={toggleTimer}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: ringColor, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Feather
          name={finished ? "rotate-ccw" : running ? "pause" : "play"}
          size={28}
          color="#fff"
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    gap: 20,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  ring: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  time: {
    fontSize: 44,
  },
  label: {
    fontFamily: "Nunito_600SemiBold",
    fontSize: 14,
  },
  progressTrack: {
    width: 240,
    height: 10,
    borderRadius: 5,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 5,
  },
  button: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
  },
});
