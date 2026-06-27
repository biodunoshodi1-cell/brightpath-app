import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { EmotionLevel } from "../constants/data";

interface Props {
  emotion: EmotionLevel;
  selected: boolean;
  onSelect: (level: number) => void;
  size?: "small" | "large";
}

const FACE_ICONS: Record<string, string> = {
  "sad-cry": "frown",
  frown: "frown",
  meh: "meh",
  smile: "smile",
  laugh: "laugh",
};

export function EmotionFace({ emotion, selected, onSelect, size = "large" }: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Animated.sequence([
      Animated.spring(scale, { toValue: 1.2, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
    ]).start();
    onSelect(emotion.level);
  };

  const isSmall = size === "small";
  const circleSize = isSmall ? 56 : 80;
  const iconSize = isSmall ? 28 : 40;
  const fontSize = isSmall ? 11 : 13;

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <Animated.View style={[styles.container, { transform: [{ scale }] }]}>
        <View
          style={[
            styles.circle,
            {
              width: circleSize,
              height: circleSize,
              borderRadius: circleSize / 2,
              backgroundColor: selected ? emotion.color : emotion.bgColor,
              borderColor: emotion.color,
              borderWidth: selected ? 0 : 2.5,
            },
          ]}
        >
          <Feather
            name={FACE_ICONS[emotion.face] as any || "smile"}
            size={iconSize}
            color={selected ? "#fff" : emotion.color}
          />
        </View>
        <Text style={[styles.label, { color: emotion.color, fontSize }]}>
          {emotion.label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 6,
  },
  circle: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "Nunito_700Bold",
    textAlign: "center",
  },
});
