import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EMOTION_DATA } from "../../constants/data";
import { useApp } from "../../context/AppContext";

const EMOTION_IMAGES: Record<number, ImageSourcePropType> = {
  1: require("../../assets/images/emotion1.png"),
  2: require("../../assets/images/emotion2.png"),
  3: require("../../assets/images/emotion3.png"),
  4: require("../../assets/images/emotion4.png"),
  5: require("../../assets/images/emotion5.png"),
};

const LEARNING_AREAS = [
  { id: "phonics", name: "Sounds & Phonics", emoji: "🔤", color: "#F4A261", route: "/phonics" },
  { id: "communication", name: "Communication", emoji: "🗣️", color: "#9B7FD4", route: "/communication" },
  { id: "social", name: "Social Skills", emoji: "🤝", color: "#48CAE4", route: "/social" },
  { id: "life", name: "Life Skills", emoji: "🏠", color: "#52B788", route: "/life-skills" },
  { id: "wellbeing", name: "Wellbeing & Feelings", emoji: "🧘", color: "#FFB703", route: "/emotion" },
];

const BG = "#EBF6F6";
const CARD_BG = "#FFFFFF";
const CARD_BORDER = "#C6E2E2";
const TEXT_DARK = "#1D3A3A";
const TEXT_MUTED = "#5A7A7A";
const PRIMARY = "#7EB5B5";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { childName, totalStars, todayStars, currentEmotion, nowTask, nextTask } = useApp();

  const currentEmotionData = EMOTION_DATA.find((e) => e.level === currentEmotion) ?? EMOTION_DATA[2]!;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.container, { paddingBottom: insets.bottom + 110 }]}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Header ── */}
      <View style={[styles.header, { paddingTop: insets.top + 14 }]}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerGreeting}>{greeting}</Text>
          <Text style={styles.headerName}>{childName || "Star Learner"}</Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/profile"); }}
            style={styles.starsPill}
          >
            <Feather name="star" size={15} color="#FFB703" />
            <Text style={styles.starsPillText}>{totalStars} stars</Text>
          </Pressable>
          <Pressable
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/profile"); }}
            style={styles.profileBtn}
          >
            <Feather name="user" size={20} color={TEXT_DARK} />
          </Pressable>
        </View>
      </View>

      <View style={styles.content}>

        {/* ── Emotion check-in card ── */}
        <Pressable
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/emotion"); }}
          style={styles.emotionCard}
        >
          <Image source={EMOTION_IMAGES[currentEmotion] ?? EMOTION_IMAGES[3]} style={styles.emotionImg} />
          <View style={styles.emotionBody}>
            <Text style={styles.emotionLabel}>How I Feel Right Now</Text>
            <Text style={[styles.emotionValue, { color: currentEmotionData.color }]}>
              {currentEmotionData.label}
            </Text>
          </View>
          <View style={[styles.checkInBtn, { backgroundColor: currentEmotionData.color }]}>
            <Text style={styles.checkInText}>Check In</Text>
          </View>
        </Pressable>

        {/* ── Today strip ── */}
        {todayStars > 0 && (
          <View style={styles.todayStrip}>
            <Feather name="zap" size={16} color="#FFB703" />
            <Text style={styles.todayText}>Today: {todayStars} star{todayStars !== 1 ? "s" : ""} earned — keep going! 🚀</Text>
          </View>
        )}

        {/* ── Learning Areas ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning Areas</Text>
          <View style={styles.areasCol}>
            {LEARNING_AREAS.map((area) => (
              <LearningAreaCard key={area.id} area={area} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push(area.route as any); }} />
            ))}
          </View>
        </View>

        {/* ── Quick Access ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickRow}>
            <QuickCard
              emoji="📅"
              label="Now & Next"
              color="#9B7FD4"
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/now-next"); }}
            />
            <QuickCard
              emoji="📋"
              label="Routine"
              color="#48CAE4"
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/(tabs)/routine"); }}
            />
            <QuickCard
              emoji="⏱️"
              label="Timer"
              color="#52B788"
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/timer"); }}
            />
          </View>
        </View>

        {/* ── Stars banner ── */}
        <Pressable
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push("/profile"); }}
          style={styles.starsBanner}
        >
          <View style={styles.starsBannerLeft}>
            <Text style={styles.starsBannerEmoji}>⭐</Text>
            <View>
              <Text style={styles.starsBannerLabel}>My Stars & Rewards</Text>
              <Text style={styles.starsBannerCount}>{totalStars} total stars collected</Text>
            </View>
          </View>
          <View style={styles.starsBannerArrow}>
            <Text style={styles.starsBannerArrowText}>View All</Text>
          </View>
        </Pressable>

      </View>
    </ScrollView>
  );
}

function LearningAreaCard({ area, onPress }: { area: typeof LEARNING_AREAS[number]; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.areaCard,
        { backgroundColor: area.color, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <View style={styles.areaEmojiBox}>
        <Text style={styles.areaEmoji}>{area.emoji}</Text>
      </View>
      <View style={styles.areaBody}>
        <Text style={styles.areaName}>{area.name}</Text>
        <View style={styles.areaHint}>
          <Feather name="play-circle" size={13} color="rgba(255,255,255,0.85)" />
          <Text style={styles.areaHintText}>Tap to learn</Text>
        </View>
      </View>
      <View style={styles.areaArrow}>
        <Feather name="chevron-right" size={22} color="rgba(255,255,255,0.85)" />
      </View>
    </Pressable>
  );
}

function QuickCard({ emoji, label, color, onPress }: { emoji: string; label: string; color: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.quickCard,
        { opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.96 : 1 }] },
      ]}
    >
      <View style={[styles.quickIconBg, { backgroundColor: color + "22" }]}>
        <Text style={styles.quickEmoji}>{emoji}</Text>
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: BG },
  container: { gap: 0 },

  header: {
    backgroundColor: PRIMARY,
    paddingHorizontal: 22,
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    shadowColor: "#5A9999",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  headerLeft: { gap: 2 },
  headerGreeting: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.82)", fontSize: 14 },
  headerName: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 26 },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 10, paddingBottom: 4 },
  starsPill: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "rgba(255,255,255,0.25)", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  starsPillText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 14 },
  profileBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center" },

  content: { paddingHorizontal: 18, paddingTop: 22, gap: 26 },

  emotionCard: {
    backgroundColor: CARD_BG,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: CARD_BORDER,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#5A9999",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  emotionImg: { width: 52, height: 52, borderRadius: 26 },
  emotionBody: { flex: 1, gap: 2 },
  emotionLabel: { fontFamily: "Nunito_400Regular", color: TEXT_MUTED, fontSize: 12 },
  emotionValue: { fontFamily: "Nunito_800ExtraBold", fontSize: 18 },
  checkInBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  checkInText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 13 },

  todayStrip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFF8E1",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#FFE082",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  todayText: { fontFamily: "Nunito_600SemiBold", color: "#7A5A00", fontSize: 14, flex: 1 },

  section: { gap: 14 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", color: TEXT_DARK, fontSize: 20 },

  areasCol: { gap: 12 },
  areaCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    padding: 16,
    gap: 16,
    borderBottomWidth: 5,
    borderBottomColor: "rgba(0,0,0,0.12)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  areaEmojiBox: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.22)",
    alignItems: "center",
    justifyContent: "center",
  },
  areaEmoji: { fontSize: 40 },
  areaBody: { flex: 1, gap: 5 },
  areaName: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18, lineHeight: 24 },
  areaHint: { flexDirection: "row", alignItems: "center", gap: 5 },
  areaHintText: { fontFamily: "Nunito_600SemiBold", color: "rgba(255,255,255,0.82)", fontSize: 13 },
  areaArrow: { width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.18)", alignItems: "center", justifyContent: "center" },

  quickRow: { flexDirection: "row", gap: 12 },
  quickCard: {
    flex: 1,
    backgroundColor: CARD_BG,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: CARD_BORDER,
    padding: 18,
    alignItems: "center",
    gap: 10,
    shadowColor: "#5A9999",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },
  quickIconBg: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  quickEmoji: { fontSize: 28 },
  quickLabel: { fontFamily: "Nunito_700Bold", color: TEXT_DARK, fontSize: 13, textAlign: "center" },

  starsBanner: {
    backgroundColor: "#FFF3CD",
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "#FFE082",
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#FFB703",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 2,
  },
  starsBannerLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  starsBannerEmoji: { fontSize: 36 },
  starsBannerLabel: { fontFamily: "Nunito_800ExtraBold", color: "#7A5A00", fontSize: 16 },
  starsBannerCount: { fontFamily: "Nunito_600SemiBold", color: "#A07800", fontSize: 13, marginTop: 2 },
  starsBannerArrow: { backgroundColor: "rgba(255,183,3,0.2)", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 14 },
  starsBannerArrowText: { fontFamily: "Nunito_700Bold", color: "#7A5A00", fontSize: 14 },
});
