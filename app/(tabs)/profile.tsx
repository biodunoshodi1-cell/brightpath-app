import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { useApp } from "../../context/AppContext";
import { useColors } from "../../hooks/useColors";

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { childName, totalStars, todayStars, currentEmotion, resetDailyProgress, setChildName } = useApp();
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(childName);

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setChildName(nameInput.trim());
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setEditing(false);
  };

  const handleReset = () => {
    Alert.alert(
      "Reset Today",
      "This will clear today's completed tasks and stars. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetDailyProgress();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  const emotionEmoji = ["", "😢", "😕", "😐", "🙂", "😊"][currentEmotion] ?? "😐";

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 90 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile Card */}
      <View style={[styles.profileCard, { backgroundColor: colors.primary }]}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>{emotionEmoji}</Text>
        </View>
        <View style={styles.profileInfo}>
          {editing ? (
            <TextInput
              style={[styles.nameInput, { color: "#fff", borderColor: "rgba(255,255,255,0.5)" }]}
              value={nameInput}
              onChangeText={setNameInput}
              onBlur={handleSaveName}
              autoFocus
              selectionColor="#fff"
            />
          ) : (
            <Text style={styles.profileName}>{childName}</Text>
          )}
          <Text style={styles.profileSub}>Bright Learner</Text>
        </View>
        <Pressable
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setEditing(!editing); if (editing) handleSaveName(); }}
          style={styles.editBtn}
        >
          <Feather name={editing ? "check" : "edit-2"} size={18} color="#fff" />
        </Pressable>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatCard icon="star" label="Total Stars" value={totalStars.toString()} color={colors.warning} bg={colors.warningLight} />
        <StatCard icon="sun" label="Today Stars" value={todayStars.toString()} color={colors.success} bg={colors.successLight} />
        <StatCard icon="heart" label="Mood" value={emotionEmoji} color={colors.danger} bg={colors.dangerLight} />
      </View>

      {/* Settings */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
      <View style={[styles.settingsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <SettingRow
          icon="user"
          label="My Name"
          value={childName}
          color={colors.primary}
          onPress={() => { setEditing(true); setNameInput(childName); }}
        />
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <SettingRow
          icon="refresh-cw"
          label="Reset Today's Progress"
          value="Clear completed tasks"
          color={colors.danger}
          onPress={handleReset}
        />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>About BrightPath</Text>
      <View style={[styles.aboutCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary + "30" }]}>
        <Feather name="star" size={28} color={colors.primary} />
        <Text style={[styles.aboutTitle, { color: colors.primary }]}>BrightPath</Text>
        <Text style={[styles.aboutText, { color: colors.mutedForeground }]}>
          A learning and communication app designed to support children aged 5–13. Build skills, follow routines, and have fun every day!
        </Text>
      </View>
    </ScrollView>
  );
}

function StatCard({ icon, label, value, color, bg }: { icon: string; label: string; value: string; color: string; bg: string }) {
  return (
    <View style={[styles.statCard, { backgroundColor: bg }]}>
      <Feather name={icon as any} size={20} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color }]}>{label}</Text>
    </View>
  );
}

function SettingRow({ icon, label, value, color, onPress }: { icon: string; label: string; value: string; color: string; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress(); }} style={styles.settingRow}>
      <View style={[styles.settingIcon, { backgroundColor: color + "20" }]}>
        <Feather name={icon as any} size={18} color={color} />
      </View>
      <View style={styles.settingText}>
        <Text style={[styles.settingLabel, { color: colors.text }]}>{label}</Text>
        <Text style={[styles.settingValue, { color: colors.mutedForeground }]}>{value}</Text>
      </View>
      <Feather name="chevron-right" size={18} color={colors.mutedForeground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20, gap: 20 },
  profileCard: { borderRadius: 24, padding: 24, flexDirection: "row", alignItems: "center", gap: 16 },
  avatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: "rgba(255,255,255,0.3)", alignItems: "center", justifyContent: "center" },
  avatarEmoji: { fontSize: 38 },
  profileInfo: { flex: 1 },
  nameInput: { fontFamily: "Nunito_800ExtraBold", fontSize: 22, borderBottomWidth: 1, paddingBottom: 2 },
  profileName: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 22 },
  profileSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.8)", fontSize: 14, marginTop: 2 },
  editBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  statsRow: { flexDirection: "row", gap: 10 },
  statCard: { flex: 1, borderRadius: 18, padding: 14, alignItems: "center", gap: 4 },
  statValue: { fontFamily: "Nunito_800ExtraBold", fontSize: 22 },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, textAlign: "center" },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 20 },
  settingsCard: { borderRadius: 20, borderWidth: 1.5, overflow: "hidden" },
  settingRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  settingIcon: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  settingText: { flex: 1 },
  settingLabel: { fontFamily: "Nunito_700Bold", fontSize: 15 },
  settingValue: { fontFamily: "Nunito_400Regular", fontSize: 13, marginTop: 1 },
  divider: { height: 1, marginLeft: 66 },
  aboutCard: { borderRadius: 20, borderWidth: 1.5, padding: 24, alignItems: "center", gap: 10 },
  aboutTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 22 },
  aboutText: { fontFamily: "Nunito_400Regular", fontSize: 14, textAlign: "center", lineHeight: 22 },
});
