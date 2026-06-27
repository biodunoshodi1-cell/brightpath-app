import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RoutineTask } from "../../constants/data";
import { useApp } from "../../context/AppContext";
import { useColors } from "../../hooks/useColors";

const CATEGORIES = ["morning", "school", "afternoon", "evening"] as const;
const CAT_LABELS: Record<string, string> = {
  morning: "Morning",
  school: "School",
  afternoon: "Afternoon",
  evening: "Evening",
};
const CAT_COLORS: Record<string, string> = {
  morning: "#FFD600",
  school: "#0091EA",
  afternoon: "#FF6B35",
  evening: "#7C4DFF",
};

export default function RoutineScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { routineTasks, completedTaskIds, completeTask, uncompleteTask, addStars, addRoutineTask, removeRoutineTask, setNowNext } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("morning");
  const [showAdd, setShowAdd] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskDuration, setNewTaskDuration] = useState("10");

  const filtered = routineTasks.filter((t) => t.category === activeCategory);
  const completedCount = routineTasks.filter((t) => completedTaskIds.includes(t.id)).length;
  const totalCount = routineTasks.length;

  const handleToggle = (task: RoutineTask) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (completedTaskIds.includes(task.id)) {
      uncompleteTask(task.id);
    } else {
      completeTask(task.id);
      addStars(1);
    }
  };

  const handleStartTimer = (task: RoutineTask) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: "/timer", params: { duration: task.duration * 60, label: task.name, type: "task" } });
  };

  const handleSetAsNow = (task: RoutineTask) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const idx = routineTasks.indexOf(task);
    const next = routineTasks[idx + 1] ?? null;
    setNowNext(task, next);
    Alert.alert("Now & Next Updated", `"${task.name}" is now your current task.`);
  };

  const handleAddTask = () => {
    if (!newTaskName.trim()) return;
    const task: RoutineTask = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      name: newTaskName.trim(),
      icon: "check-circle",
      iconColor: CAT_COLORS[activeCategory] ?? "#7C4DFF",
      duration: parseInt(newTaskDuration, 10) || 10,
      time: "00:00",
      category: activeCategory as RoutineTask["category"],
    };
    addRoutineTask(task);
    setNewTaskName("");
    setNewTaskDuration("10");
    setShowAdd(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.title, { color: colors.text }]}>My Routine</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
              {completedCount}/{totalCount} tasks done
            </Text>
          </View>
          <Pressable
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setShowAdd(!showAdd); }}
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
          >
            <Feather name={showAdd ? "x" : "plus"} size={22} color="#fff" />
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View style={[styles.progressTrack, { backgroundColor: colors.muted }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: colors.success,
                width: totalCount > 0 ? `${(completedCount / totalCount) * 100}%` : "0%",
              },
            ]}
          />
        </View>

        {/* Add Task Form */}
        {showAdd && (
          <View style={[styles.addForm, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.addFormTitle, { color: colors.text }]}>Add New Task</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, color: colors.text, backgroundColor: colors.background }]}
              placeholder="Task name"
              placeholderTextColor={colors.mutedForeground}
              value={newTaskName}
              onChangeText={setNewTaskName}
            />
            <View style={styles.durationRow}>
              <Text style={[styles.durationLabel, { color: colors.mutedForeground }]}>Duration (mins):</Text>
              <TextInput
                style={[styles.durationInput, { borderColor: colors.border, color: colors.text, backgroundColor: colors.background }]}
                placeholder="10"
                placeholderTextColor={colors.mutedForeground}
                value={newTaskDuration}
                onChangeText={setNewTaskDuration}
                keyboardType="number-pad"
              />
            </View>
            <Pressable
              onPress={handleAddTask}
              style={[styles.saveBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.saveBtnText}>Add Task</Text>
            </Pressable>
          </View>
        )}

        {/* Category Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll}>
          <View style={styles.tabs}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setActiveCategory(cat); }}
                style={[
                  styles.tab,
                  {
                    backgroundColor: activeCategory === cat ? CAT_COLORS[cat] : colors.muted,
                  },
                ]}
              >
                <Text style={[styles.tabText, { color: activeCategory === cat ? "#fff" : colors.mutedForeground }]}>
                  {CAT_LABELS[cat]}
                </Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>

        {/* Task List */}
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="inbox" size={40} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No tasks yet. Add one!</Text>
          </View>
        ) : (
          <View style={styles.tasks}>
            {filtered.map((task) => {
              const done = completedTaskIds.includes(task.id);
              return (
                <View
                  key={task.id}
                  style={[
                    styles.taskCard,
                    {
                      backgroundColor: done ? colors.successLight : colors.card,
                      borderColor: done ? colors.success : colors.border,
                    },
                  ]}
                >
                  <Pressable
                    onPress={() => handleToggle(task)}
                    style={[
                      styles.checkbox,
                      { borderColor: done ? colors.success : colors.border, backgroundColor: done ? colors.success : "transparent" },
                    ]}
                  >
                    {done && <Feather name="check" size={16} color="#fff" />}
                  </Pressable>
                  <View style={[styles.taskIcon, { backgroundColor: task.iconColor }]}>
                    <Feather name={task.icon as any} size={20} color="#fff" />
                  </View>
                  <View style={styles.taskInfo}>
                    <Text style={[styles.taskName, { color: colors.text, textDecorationLine: done ? "line-through" : "none" }]}>
                      {task.name}
                    </Text>
                    <Text style={[styles.taskMeta, { color: colors.mutedForeground }]}>
                      {task.time} • {task.duration > 0 ? `${task.duration} min` : "No timer"}
                    </Text>
                  </View>
                  <View style={styles.taskActions}>
                    {task.duration > 0 && (
                      <Pressable
                        onPress={() => handleStartTimer(task)}
                        style={[styles.timerBtn, { backgroundColor: colors.primaryLight }]}
                      >
                        <Feather name="clock" size={16} color={colors.primary} />
                      </Pressable>
                    )}
                    <Pressable
                      onPress={() => handleSetAsNow(task)}
                      style={[styles.timerBtn, { backgroundColor: colors.successLight }]}
                    >
                      <Feather name="arrow-right-circle" size={16} color={colors.success} />
                    </Pressable>
                    <Pressable
                      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); removeRoutineTask(task.id); }}
                      style={[styles.timerBtn, { backgroundColor: colors.dangerLight }]}
                    >
                      <Feather name="trash-2" size={14} color={colors.danger} />
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { paddingHorizontal: 20, gap: 16 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  title: { fontFamily: "Nunito_800ExtraBold", fontSize: 26 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, marginTop: 2 },
  addBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  progressTrack: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 4 },
  addForm: { borderRadius: 20, borderWidth: 1.5, padding: 16, gap: 12 },
  addFormTitle: { fontFamily: "Nunito_700Bold", fontSize: 16 },
  input: { borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10, fontFamily: "Nunito_400Regular", fontSize: 15 },
  durationRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  durationLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, flex: 1 },
  durationInput: { borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8, fontFamily: "Nunito_400Regular", fontSize: 15, width: 80, textAlign: "center" },
  saveBtn: { borderRadius: 14, paddingVertical: 12, alignItems: "center" },
  saveBtnText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 15 },
  tabsScroll: { marginHorizontal: -20 },
  tabs: { flexDirection: "row", gap: 8, paddingHorizontal: 20, paddingVertical: 4 },
  tab: { paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20 },
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  empty: { alignItems: "center", paddingVertical: 40, gap: 12 },
  emptyText: { fontFamily: "Nunito_400Regular", fontSize: 15 },
  tasks: { gap: 10 },
  taskCard: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 18, borderWidth: 1.5, padding: 14 },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  taskIcon: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  taskInfo: { flex: 1 },
  taskName: { fontFamily: "Nunito_700Bold", fontSize: 15 },
  taskMeta: { fontFamily: "Nunito_400Regular", fontSize: 12, marginTop: 2 },
  taskActions: { flexDirection: "row", gap: 6 },
  timerBtn: { width: 34, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
});
