import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RewardBurst } from "../components/RewardBurst";
import { MEMORY_CARDS } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

interface Card {
  id: string;
  pairId: string;
  icon: string;
  label: string;
  color: string;
  flipped: boolean;
  matched: boolean;
}

const STAGE_PAIRS = [4, 6, 8];

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

function buildDeck(stage: number): Card[] {
  const pairs = STAGE_PAIRS[stage - 1] ?? 4;
  const sourceCards = MEMORY_CARDS.slice(0, pairs);
  const doubled = [
    ...sourceCards.map((c) => ({ ...c, id: `${c.id}-a`, pairId: c.id, flipped: false, matched: false })),
    ...sourceCards.map((c) => ({ ...c, id: `${c.id}-b`, pairId: c.id, flipped: false, matched: false })),
  ];
  return shuffleArray(doubled);
}

export default function MemoryGameScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gameProgress, updateGameProgress, addStars } = useApp();

  const currentProgress = gameProgress["memory"];
  const [stage, setStage] = useState(currentProgress?.stage ?? 1);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameState, setGameState] = useState<"idle" | "playing" | "ended">("idle");
  const [showReward, setShowReward] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);
  const lockRef = useRef(false);

  const flipAnims = useRef<Record<string, Animated.Value>>({});
  const getFlipAnim = (id: string) => {
    if (!flipAnims.current[id]) flipAnims.current[id] = new Animated.Value(0);
    return flipAnims.current[id]!;
  };

  const startGame = () => {
    const deck = buildDeck(stage);
    setCards(deck);
    setFlippedIds([]);
    setMoves(0);
    setGameState("playing");
    flipAnims.current = {};
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleCardPress = (card: Card) => {
    if (lockRef.current || card.flipped || card.matched || gameState !== "playing") return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Flip animation
    const anim = getFlipAnim(card.id);
    Animated.timing(anim, { toValue: 1, duration: 300, useNativeDriver: true }).start();

    const newFlipped = [...flippedIds, card.id];
    setFlippedIds(newFlipped);
    setCards((prev) => prev.map((c) => c.id === card.id ? { ...c, flipped: true } : c));

    if (newFlipped.length === 2) {
      lockRef.current = true;
      setMoves((m) => m + 1);
      const [id1, id2] = newFlipped as [string, string];
      const c1 = cards.find((c) => c.id === id1)!;
      const c2 = { ...card };

      setTimeout(() => {
        if (c1.pairId === c2.pairId) {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          setCards((prev) =>
            prev.map((c) => (c.id === id1 || c.id === id2) ? { ...c, matched: true } : c)
          );
          setFlippedIds([]);
          lockRef.current = false;
        } else {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
          // Flip back
          Animated.timing(getFlipAnim(id1), { toValue: 0, duration: 300, useNativeDriver: true }).start();
          Animated.timing(getFlipAnim(id2), { toValue: 0, duration: 300, useNativeDriver: true }).start();
          setCards((prev) =>
            prev.map((c) => (c.id === id1 || c.id === id2) ? { ...c, flipped: false } : c)
          );
          setFlippedIds([]);
          lockRef.current = false;
        }
      }, 700);
    }
  };

  useEffect(() => {
    if (gameState === "playing" && cards.length > 0 && cards.every((c) => c.matched)) {
      const pairs = STAGE_PAIRS[stage - 1] ?? 4;
      const stars = Math.max(1, pairs - Math.max(0, moves - pairs));
      setStarsEarned(stars);
      addStars(stars);
      setShowReward(true);
      const newStage = Math.min(stage + 1, 3);
      updateGameProgress("memory", newStage, moves);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [cards]);

  const matchedCount = cards.filter((c) => c.matched).length / 2;
  const totalPairs = (STAGE_PAIRS[stage - 1] ?? 4);

  return (
    <View style={[styles.root, { backgroundColor: "#1A0533" }]}>
      <RewardBurst
        stars={starsEarned}
        visible={showReward}
        onDone={() => {
          setShowReward(false);
          setStage((s) => Math.min(s + 1, 3));
          setGameState("idle");
        }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Memory Match</Text>
          <Text style={styles.headerSub}>Stage {stage} — {totalPairs} pairs</Text>
        </View>
        <View style={[styles.moveBadge, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
          <Text style={styles.moveText}>{moves} moves</Text>
        </View>
      </View>

      {gameState === "idle" && (
        <View style={styles.centerContent}>
          <Feather name="grid" size={60} color="#7C4DFF" />
          <Text style={styles.idleTitle}>Memory Match</Text>
          <Text style={styles.idleDesc}>Find all the matching pairs! Fewer moves = more stars!</Text>
          <Text style={styles.stageInfo}>Stage {stage}: {totalPairs} pairs to match</Text>
          <Pressable onPress={startGame} style={[styles.startBtn, { backgroundColor: "#7C4DFF" }]}>
            <Feather name="play" size={24} color="#fff" />
            <Text style={styles.startBtnText}>Start Game</Text>
          </Pressable>
        </View>
      )}

      {gameState === "playing" && (
        <ScrollView contentContainerStyle={[styles.gameContent, { paddingBottom: insets.bottom + 20 }]}>
          <View style={styles.progressRow}>
            <Text style={styles.progressText}>{matchedCount}/{totalPairs} matched</Text>
            <View style={[styles.progressTrack, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <View style={[styles.progressFill, { width: `${(matchedCount / totalPairs) * 100}%` }]} />
            </View>
          </View>

          <View style={[styles.grid, { flexDirection: "row", flexWrap: "wrap" }]}>
            {cards.map((card) => {
              const anim = getFlipAnim(card.id);
              const frontRotate = anim.interpolate({ inputRange: [0, 1], outputRange: ["180deg", "360deg"] });
              const backRotate = anim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "180deg"] });

              return (
                <Pressable key={card.id} onPress={() => handleCardPress(card)} style={styles.cardWrap}>
                  {/* Back face */}
                  <Animated.View
                    style={[
                      styles.card,
                      styles.cardBack,
                      {
                        transform: [{ rotateY: backRotate }],
                        opacity: card.flipped || card.matched ? 0 : 1,
                        backgroundColor: card.matched ? "transparent" : "#3A1A66",
                      },
                    ]}
                  >
                    <Feather name="star" size={28} color="rgba(255,255,255,0.3)" />
                  </Animated.View>
                  {/* Front face */}
                  <Animated.View
                    style={[
                      styles.card,
                      styles.cardFront,
                      {
                        transform: [{ rotateY: frontRotate }],
                        backgroundColor: card.matched ? card.color + "40" : card.color + "25",
                        borderColor: card.matched ? card.color : "rgba(255,255,255,0.2)",
                      },
                    ]}
                  >
                    <Feather name={card.icon as any} size={32} color={card.matched ? card.color : "#fff"} />
                    <Text style={[styles.cardLabel, { color: card.matched ? card.color : "rgba(255,255,255,0.8)" }]}>
                      {card.label}
                    </Text>
                    {card.matched && (
                      <View style={[styles.matchedBadge, { backgroundColor: card.color }]}>
                        <Feather name="check" size={12} color="#fff" />
                      </View>
                    )}
                  </Animated.View>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 16, gap: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  headerSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.7)", fontSize: 13 },
  moveBadge: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  moveText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 14 },
  centerContent: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20, paddingHorizontal: 32 },
  idleTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 34 },
  idleDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.8)", fontSize: 16, textAlign: "center", lineHeight: 24 },
  stageInfo: { fontFamily: "Nunito_700Bold", color: "#7C4DFF", fontSize: 15 },
  startBtn: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 30, paddingVertical: 16, borderRadius: 24 },
  startBtnText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18 },
  gameContent: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },
  progressRow: { gap: 8 },
  progressText: { fontFamily: "Nunito_600SemiBold", color: "rgba(255,255,255,0.8)", fontSize: 14 },
  progressTrack: { height: 8, borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 4, backgroundColor: "#7C4DFF" },
  grid: { gap: 10 },
  cardWrap: { width: "23%", margin: "1%", aspectRatio: 0.85, position: "relative" },
  card: { position: "absolute", width: "100%", height: "100%", borderRadius: 16, alignItems: "center", justifyContent: "center", gap: 4, borderWidth: 2, backfaceVisibility: "hidden" },
  cardBack: { zIndex: 1 },
  cardFront: { zIndex: 2 },
  cardLabel: { fontFamily: "Nunito_700Bold", fontSize: 10, textAlign: "center" },
  matchedBadge: { position: "absolute", top: 4, right: 4, width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
});
