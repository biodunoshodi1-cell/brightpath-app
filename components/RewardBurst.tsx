import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

interface Props {
  stars: number;
  visible: boolean;
  onDone?: () => void;
}

export function RewardBurst({ stars, visible, onDone }: Props) {
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.parallel([
          Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]),
        Animated.delay(1200),
        Animated.parallel([
          Animated.timing(scale, { toValue: 0, duration: 300, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
      ]).start(() => onDone?.());
    } else {
      scale.setValue(0);
      opacity.setValue(0);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <Animated.View style={[styles.burst, { transform: [{ scale }] }]}>
        <Text style={styles.sparkle}>✨</Text>
        <View style={styles.starsRow}>
          {Array.from({ length: Math.min(stars, 5) }).map((_, i) => (
            <Feather key={i} name="star" size={32} color="#FFD600" />
          ))}
        </View>
        <Text style={styles.well}>Well done!</Text>
        <Text style={styles.count}>+{stars} star{stars !== 1 ? "s" : ""}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.45)",
    zIndex: 100,
  },
  burst: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    paddingHorizontal: 40,
    paddingVertical: 32,
    alignItems: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 12,
  },
  sparkle: {
    fontSize: 48,
  },
  starsRow: {
    flexDirection: "row",
    gap: 6,
  },
  well: {
    fontFamily: "Nunito_800ExtraBold",
    fontSize: 28,
    color: "#1A1A2E",
  },
  count: {
    fontFamily: "Nunito_700Bold",
    fontSize: 20,
    color: "#7C4DFF",
  },
});
