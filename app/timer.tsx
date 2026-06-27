import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TimerRing } from "../components/TimerRing";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

const PRESETS = [
  { label: "5 min", seconds: 300, icon: "zap", color: "#00C896" },
  { label: "10 min", seconds: 600, icon: "clock", color: "#0091EA" },
  { label: "15 min", seconds: 900, icon: "clock", color: "#7C4DFF" },
  { label: "20 min", seconds: 1200, icon: "clock", color: "#FF6B35" },
  { label: "30 min", seconds: 1800, icon: "clock", color: "#FF4560" },
  { label: "1 min", seconds: 60, icon: "zap", color: "#FFD600" },
];

const REWARD_PRESETS = [
  { label: "2 min", seconds: 120, icon: "star", color: "#FFD600" },
  { label: "5 min", seconds: 300, icon: "star", color: "#FFD600" },
  { label: "10 min", seconds: 600, icon: "star", color: "#FFD600" },
];

export default function TimerScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addStars } = useApp();
  const params = useLocalSearchParams<{ duration?: string; label?: string; type?: string }>();

  const initialDuration = params.duration ? parseInt(params.duration, 10) : 300;
  const initialLabel = params.label ?? "Task Timer";
  const initialType = (params.type as "task" | "reward") ?? "task";

  const [timerType, setTimerType] = useState<"task" | "reward">(initialType);
  const [selectedDuration, setSelectedDuration] = useState(initialDuration);
  const [selectedLabel, setSelectedLabel] = useState(initialLabel);
  const [key, setKey] = useState(0);

  const isReward = timerType === "reward";
  const ringColor = isReward ? colors.warning : colors.primary;

  const handleComplete = () => {
    if (!isReward) {
      addStars(1);
    }
  };

  const handlePreset = (seconds: number, label: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedDuration(seconds);
    setSelectedLabel(label);
    setKey((k) => k + 1);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.card }]}
        >
          <Feather name="arrow-left" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Timer</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Type Toggle */}
        <View style={[styles.typeToggle, { backgroundColor: colors.muted }]}>
          <Pressable
            onPress={() => { setTimerType("task"); setKey((k) => k + 1); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
            style={[styles.toggleBtn, { backgroundColor: !isReward ? colors.primary : "transparent" }]}
          >
            <Feather name="clock" size={16} color={!isReward ? "#fff" : colors.mutedForeground} />
            <Text style={[styles.toggleBtnText, { color: !isReward ? "#fff" : colors.mutedForeground }]}>
              Task Timer
            </Text>
          </Pressable>
          <Pressable
            onPress={() => { setTimerType("reward"); setKey((k) => k + 1); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
            style={[styles.toggleBtn, { backgroundColor: isReward ? colors.warning : "transparent" }]}
          >
            <Feather name="star" size={16} color={isReward ? "#fff" : colors.mutedForeground} />
            <Text style={[styles.toggleBtnText, { color: isReward ? "#fff" : colors.mutedForeground }]}>
              Reward Timer
            </Text>
          </Pressable>
        </View>

        {/* Info Banner */}
        <View style={[styles.infoBanner, { backgroundColor: isReward ? colors.warningLight : colors.primaryLight }]}>
          <Feather name={isReward ? "star" : "clock"} size={18} color={ringColor} />
          <Text style={[styles.infoText, { color: ringColor }]}>
            {isReward
              ? "Reward time! Enjoy your break."
              : "Stay focused. You earn 1 star when done!"}
          </Text>
        </View>

        {/* Timer Ring */}
        <View style={styles.timerWrap}>
          <TimerRing
            key={key}
            durationSeconds={selectedDuration}
            label={selectedLabel}
            color={ringColor}
            onComplete={handleComplete}
          />
        </View>

        {/* Presets */}
        <Text style={[styles.presetsTitle, { color: colors.text }]}>
          {isReward ? "Reward Presets" : "Task Presets"}
        </Text>
        <View style={styles.presetsGrid}>
          {(isReward ? REWARD_PRESETS : PRESETS).map((p) => (
            <Pressable
              key={p.seconds}
              onPress={() => handlePreset(p.seconds, p.label)}
              style={({ pressed }) => [
                styles.presetBtn,
                {
                  backgroundColor: selectedDuration === p.seconds ? ringColor : colors.muted,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Feather name={p.icon as any} size={18} color={selectedDuration === p.seconds ? "#fff" : colors.mutedForeground} />
              <Text style={[styles.presetLabel, { color: selectedDuration === p.seconds ? "#fff" : colors.text }]}>
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 22 },
  content: { paddingHorizontal: 20, gap: 24, paddingTop: 8 },
  typeToggle: { flexDirection: "row", borderRadius: 20, padding: 4, gap: 4 },
  toggleBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 16 },
  toggleBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  infoBanner: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 16, padding: 14 },
  infoText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, flex: 1 },
  timerWrap: { alignItems: "center", paddingVertical: 10 },
  presetsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 18 },
  presetsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  presetBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 20 },
  presetLabel: { fontFamily: "Nunito_700Bold", fontSize: 14 },
});
