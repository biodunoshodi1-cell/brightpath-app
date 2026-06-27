import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PHONICS_CATEGORIES } from "../constants/data";
import { useColors } from "../hooks/useColors";

export default function PhonicsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.card }]}
        >
          <Feather name="arrow-left" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Phonics</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Choose a category to start learning sounds
        </Text>

        {PHONICS_CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              router.push({ pathname: "/phonics-lesson", params: { categoryId: cat.id } });
            }}
            style={({ pressed }) => [styles.catCard, { backgroundColor: cat.color, opacity: pressed ? 0.88 : 1 }]}
          >
            <View style={styles.catLeft}>
              <View style={[styles.catIconWrap, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
                <Feather name={cat.icon as any} size={32} color="#fff" />
              </View>
              <View style={styles.catInfo}>
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catDesc}>{cat.description}</Text>
                <View style={[styles.countBadge, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
                  <Text style={styles.countText}>{cat.items.length} sounds to learn</Text>
                </View>
              </View>
            </View>
            <View style={[styles.arrowCircle, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
              <Feather name="arrow-right" size={22} color="#fff" />
            </View>
          </Pressable>
        ))}

        <View style={[styles.tipCard, { backgroundColor: colors.primaryLight, borderColor: colors.primary + "30" }]}>
          <Feather name="info" size={20} color={colors.primary} />
          <Text style={[styles.tipText, { color: colors.primary }]}>
            Tip: Tap each letter card to practice the sound. Use the clap game in Syllables to feel the beats in words!
          </Text>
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
  content: { paddingHorizontal: 20, gap: 16, paddingTop: 8 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 15 },
  catCard: { borderRadius: 24, padding: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  catLeft: { flexDirection: "row", alignItems: "center", gap: 16, flex: 1 },
  catIconWrap: { width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  catInfo: { flex: 1, gap: 4 },
  catName: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  catDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.85)", fontSize: 13 },
  countBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, alignSelf: "flex-start", marginTop: 4 },
  countText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 12 },
  arrowCircle: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  tipCard: { borderRadius: 18, borderWidth: 1.5, padding: 16, flexDirection: "row", gap: 12, alignItems: "flex-start" },
  tipText: { fontFamily: "Nunito_400Regular", fontSize: 14, flex: 1, lineHeight: 22 },
});
