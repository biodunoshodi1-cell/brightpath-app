import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RoutineTask } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

type Slot = "now" | "next";

export default function NowNextScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { routineTasks, nowTask, nextTask, setNowNext } = useApp();
  const [selecting, setSelecting] = useState<Slot | null>(null);

  const handleSelectTask = (task: RoutineTask) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (selecting === "now") {
      setNowNext(task, nextTask);
    } else {
      setNowNext(nowTask, task);
    }
    setSelecting(null);
  };

  const handleClear = (slot: Slot) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (slot === "now") setNowNext(null, nextTask);
    else setNowNext(nowTask, null);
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
        <Text style={[styles.headerTitle, { color: colors.text }]}>Now & Next</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Tap a card to change what comes now and next
        </Text>

        {/* Now & Next Board */}
        <View style={styles.boardRow}>
          <BoardCard
            label="NOW"
            task={nowTask}
            color={colors.primary}
            bgColor={colors.primaryLight}
            onPress={() => setSelecting("now")}
            onClear={() => handleClear("now")}
            isSelecting={selecting === "now"}
          />
          <View style={styles.arrowWrap}>
            <Feather name="arrow-right" size={28} color={colors.mutedForeground} />
          </View>
          <BoardCard
            label="NEXT"
            task={nextTask}
            color={colors.secondary}
            bgColor={colors.secondaryLight}
            onPress={() => setSelecting("next")}
            onClear={() => handleClear("next")}
            isSelecting={selecting === "next"}
          />
        </View>

        {/* Task Selector */}
        {selecting && (
          <View style={[styles.selectorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.selectorTitle, { color: colors.text }]}>
              Choose for {selecting.toUpperCase()}
            </Text>
            <FlatList
              data={routineTasks}
              keyExtractor={(item) => item.id}
              numColumns={3}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleSelectTask(item)}
                  style={({ pressed }) => [
                    styles.taskOption,
                    { backgroundColor: item.iconColor + "20", opacity: pressed ? 0.8 : 1 },
                  ]}
                >
                  <View style={[styles.taskOptionIcon, { backgroundColor: item.iconColor }]}>
                    <Feather name={item.icon as any} size={20} color="#fff" />
                  </View>
                  <Text style={[styles.taskOptionName, { color: colors.text }]} numberOfLines={2}>
                    {item.name}
                  </Text>
                </Pressable>
              )}
              contentContainerStyle={styles.taskGrid}
            />
            <Pressable
              onPress={() => setSelecting(null)}
              style={[styles.cancelBtn, { backgroundColor: colors.muted }]}
            >
              <Text style={[styles.cancelBtnText, { color: colors.mutedForeground }]}>Cancel</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

function BoardCard({
  label,
  task,
  color,
  bgColor,
  onPress,
  onClear,
  isSelecting,
}: {
  label: string;
  task: RoutineTask | null;
  color: string;
  bgColor: string;
  onPress: () => void;
  onClear: () => void;
  isSelecting: boolean;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: bgColor,
          borderColor: isSelecting ? color : color + "60",
          borderWidth: isSelecting ? 3 : 2,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <Text style={[styles.cardLabel, { color }]}>{label}</Text>
      {task ? (
        <>
          <View style={[styles.cardIcon, { backgroundColor: color }]}>
            <Feather name={task.icon as any} size={32} color="#fff" />
          </View>
          <Text style={[styles.cardName, { color: colors.text }]} numberOfLines={2}>
            {task.name}
          </Text>
          {task.duration > 0 && (
            <Text style={[styles.cardTime, { color: colors.mutedForeground }]}>
              {task.duration} min
            </Text>
          )}
          <Pressable onPress={onClear} style={[styles.clearBtn, { backgroundColor: colors.card }]}>
            <Feather name="x" size={14} color={colors.mutedForeground} />
          </Pressable>
        </>
      ) : (
        <>
          <View style={[styles.cardIconEmpty, { borderColor: color }]}>
            <Feather name="plus" size={28} color={color} />
          </View>
          <Text style={[styles.cardEmpty, { color: colors.mutedForeground }]}>Tap to choose</Text>
        </>
      )}
    </Pressable>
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
  content: { paddingHorizontal: 16, gap: 24, paddingTop: 8 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 15, textAlign: "center" },
  boardRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  card: {
    flex: 1,
    borderRadius: 24,
    padding: 18,
    alignItems: "center",
    gap: 12,
    minHeight: 200,
    position: "relative",
  },
  cardLabel: { fontFamily: "Nunito_800ExtraBold", fontSize: 18, letterSpacing: 3 },
  cardIcon: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center" },
  cardName: { fontFamily: "Nunito_700Bold", fontSize: 16, textAlign: "center" },
  cardTime: { fontFamily: "Nunito_400Regular", fontSize: 13 },
  cardIconEmpty: { width: 72, height: 72, borderRadius: 36, borderWidth: 3, borderStyle: "dashed", alignItems: "center", justifyContent: "center" },
  cardEmpty: { fontFamily: "Nunito_400Regular", fontSize: 14, textAlign: "center" },
  clearBtn: { position: "absolute", top: 10, right: 10, width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  arrowWrap: { paddingTop: 100, alignItems: "center" },
  selectorCard: { borderRadius: 24, borderWidth: 1.5, padding: 16, gap: 14 },
  selectorTitle: { fontFamily: "Nunito_700Bold", fontSize: 17 },
  taskGrid: { gap: 10 },
  taskOption: { flex: 1, margin: 4, borderRadius: 16, padding: 12, alignItems: "center", gap: 8, minHeight: 90 },
  taskOptionIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  taskOptionName: { fontFamily: "Nunito_600SemiBold", fontSize: 11, textAlign: "center" },
  cancelBtn: { borderRadius: 14, paddingVertical: 10, alignItems: "center" },
  cancelBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
});
