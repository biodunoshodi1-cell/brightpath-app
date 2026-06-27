import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PHONICS_CATEGORIES, SUBJECTS } from "../../constants/data";
import { useColors } from "../../hooks/useColors";

export default function LearnScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 90 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>Learn</Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
        Choose a subject to start learning
      </Text>

      {/* Subject Cards */}
      <View style={styles.grid}>
        {SUBJECTS.map((subject) => (
          <Pressable
            key={subject.id}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push(subject.route as any);
            }}
            style={({ pressed }) => [
              styles.subjectCard,
              {
                backgroundColor: subject.color + "15",
                borderColor: subject.color + "40",
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <View style={[styles.subjectIcon, { backgroundColor: subject.color }]}>
              <Feather name={subject.icon as any} size={28} color="#fff" />
            </View>
            <Text style={[styles.subjectName, { color: colors.text }]}>{subject.name}</Text>
            <Text style={[styles.subjectDesc, { color: colors.mutedForeground }]}>
              {subject.description}
            </Text>
            <View style={[styles.startBtn, { backgroundColor: subject.color }]}>
              <Text style={styles.startBtnText}>Start</Text>
              <Feather name="arrow-right" size={14} color="#fff" />
            </View>
          </Pressable>
        ))}
      </View>

      {/* Phonics Quick Access */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Phonics Categories</Text>
      <View style={styles.phonicsGrid}>
        {PHONICS_CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push({ pathname: "/phonics-lesson", params: { categoryId: cat.id } });
            }}
            style={({ pressed }) => [
              styles.phonicsCard,
              {
                backgroundColor: cat.color,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Feather name={cat.icon as any} size={28} color="#fff" />
            <Text style={styles.phonicsName}>{cat.name}</Text>
            <Text style={styles.phonicsDesc}>{cat.description}</Text>
            <View style={styles.phonicsCount}>
              <Text style={styles.phonicsCountText}>{cat.items.length} sounds</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20, gap: 20 },
  title: { fontFamily: "Nunito_800ExtraBold", fontSize: 28 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 15, marginTop: -10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  subjectCard: {
    width: "47%",
    borderRadius: 22,
    borderWidth: 2,
    padding: 18,
    gap: 10,
  },
  subjectIcon: { width: 54, height: 54, borderRadius: 27, alignItems: "center", justifyContent: "center" },
  subjectName: { fontFamily: "Nunito_800ExtraBold", fontSize: 17 },
  subjectDesc: { fontFamily: "Nunito_400Regular", fontSize: 12, lineHeight: 18 },
  startBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 14, alignSelf: "flex-start", marginTop: 4 },
  startBtnText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 13 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 20 },
  phonicsGrid: { gap: 12 },
  phonicsCard: { borderRadius: 20, padding: 20, gap: 6 },
  phonicsName: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18 },
  phonicsDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.85)", fontSize: 13 },
  phonicsCount: { backgroundColor: "rgba(255,255,255,0.25)", borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-start", marginTop: 4 },
  phonicsCountText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 12 },
});
