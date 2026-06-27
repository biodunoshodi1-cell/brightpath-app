import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EMOTION_DATA } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

const EMOTION_IMAGES = [
  require("../assets/images/emotion1.png"),
  require("../assets/images/emotion2.png"),
  require("../assets/images/emotion3.png"),
  require("../assets/images/emotion4.png"),
  require("../assets/images/emotion5.png"),
];

export default function EmotionScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentEmotion, setEmotion } = useApp();
  const [selected, setSelected] = useState(currentEmotion);

  const selectedData = EMOTION_DATA.find((e) => e.level === selected) ?? EMOTION_DATA[2]!;

  const handleSelect = (level: number) => {
    setSelected(level);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleSave = () => {
    setEmotion(selected);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.back();
  };

  return (
    <View style={[styles.root, { backgroundColor: selectedData.bgColor }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: colors.card }]}
        >
          <Feather name="x" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>How are you feeling?</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Big Emotion Image */}
      <View style={styles.bigImageWrap}>
        <Image
          source={EMOTION_IMAGES[selected - 1]}
          style={styles.bigImage}
          resizeMode="contain"
        />
        <Text style={[styles.emotionName, { color: selectedData.color }]}>
          {selectedData.label}
        </Text>
        <Text style={[styles.emotionDesc, { color: colors.mutedForeground }]}>
          {selectedData.description}
        </Text>
      </View>

      {/* Emotion Scale */}
      <View style={[styles.scaleCard, { backgroundColor: colors.card }]}>
        <Text style={[styles.scaleTitle, { color: colors.text }]}>
          Tap how you feel
        </Text>
        <View style={styles.scaleRow}>
          {EMOTION_DATA.map((emotion) => (
            <Pressable
              key={emotion.level}
              onPress={() => handleSelect(emotion.level)}
              style={[
                styles.scaleItem,
                {
                  backgroundColor: selected === emotion.level ? emotion.color : emotion.bgColor,
                  borderColor: emotion.color,
                  borderWidth: selected === emotion.level ? 0 : 2.5,
                  transform: [{ scale: selected === emotion.level ? 1.1 : 1 }],
                },
              ]}
            >
              <Image
                source={EMOTION_IMAGES[emotion.level - 1]}
                style={styles.scaleImg}
                resizeMode="contain"
              />
            </Pressable>
          ))}
        </View>

        {/* Number scale labels */}
        <View style={styles.labelsRow}>
          <Text style={[styles.scaleEndLabel, { color: EMOTION_DATA[0]!.color }]}>
            Very{"\n"}Upset
          </Text>
          <View style={[styles.scaleLine, { backgroundColor: colors.border }]} />
          <Text style={[styles.scaleEndLabel, { color: EMOTION_DATA[4]!.color }]}>
            Very{"\n"}Happy
          </Text>
        </View>

        {/* Save Button */}
        <Pressable
          onPress={handleSave}
          style={[styles.saveBtn, { backgroundColor: selectedData.color }]}
        >
          <Feather name="check" size={22} color="#fff" />
          <Text style={styles.saveBtnText}>Save My Feeling</Text>
        </Pressable>
      </View>

      <View style={{ height: insets.bottom + 20 }} />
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
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 20 },
  bigImageWrap: { alignItems: "center", paddingVertical: 20, gap: 12 },
  bigImage: { width: 160, height: 160 },
  emotionName: { fontFamily: "Nunito_800ExtraBold", fontSize: 32 },
  emotionDesc: { fontFamily: "Nunito_400Regular", fontSize: 16 },
  scaleCard: {
    marginHorizontal: 16,
    borderRadius: 28,
    padding: 24,
    gap: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },
  scaleTitle: { fontFamily: "Nunito_700Bold", fontSize: 18, textAlign: "center" },
  scaleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  scaleItem: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  scaleImg: { width: 40, height: 40 },
  labelsRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  scaleEndLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, textAlign: "center" },
  scaleLine: { flex: 1, height: 2, borderRadius: 1 },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 16,
    borderRadius: 20,
  },
  saveBtnText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 17 },
});
