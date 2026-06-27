import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RewardBurst } from "../components/RewardBurst";
import { BUBBLE_GAME_STAGES } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

const BUBBLE_COLORS = ["#7C4DFF", "#FF6B35", "#00C896", "#0091EA", "#FF4560", "#FFD600", "#E91E8C", "#4CAF50"];
const BUBBLE_COUNT = 6;
const ROUND_TIME = 25;

interface Bubble {
  id: string;
  letter: string;
  color: string;
  x: number;
  isTarget: boolean;
}

function makeId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 7);
}

export default function BubbleGameScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gameProgress, updateGameProgress, addStars } = useApp();

  const currentProgress = gameProgress["bubble"];
  const [stage, setStage] = useState(currentProgress?.stage ?? 1);
  const stageData = BUBBLE_GAME_STAGES[stage - 1] ?? BUBBLE_GAME_STAGES[0]!;

  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [gameState, setGameState] = useState<"idle" | "playing" | "ended">("idle");
  const [targetLetter, setTargetLetter] = useState("");
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [showReward, setShowReward] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const scaleAnims = useRef<Record<string, Animated.Value>>({});
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getOrCreateAnim = (id: string) => {
    if (!scaleAnims.current[id]) {
      scaleAnims.current[id] = new Animated.Value(1);
    }
    return scaleAnims.current[id]!;
  };

  const generateRound = useCallback(() => {
    const letters = stageData.letters;
    const target = letters[Math.floor(Math.random() * letters.length)]!;
    setTargetLetter(target);

    const usedLetters = new Set<string>([target]);
    const newBubbles: Bubble[] = [];
    const targetIdx = Math.floor(Math.random() * BUBBLE_COUNT);

    for (let i = 0; i < BUBBLE_COUNT; i++) {
      if (i === targetIdx) {
        newBubbles.push({
          id: makeId(),
          letter: target,
          color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)]!,
          x: (i % 3) * 33 + Math.random() * 10,
          isTarget: true,
        });
      } else {
        let l = target;
        let attempts = 0;
        while (l === target || (usedLetters.has(l) && attempts < 20)) {
          l = letters[Math.floor(Math.random() * letters.length)]!;
          attempts++;
        }
        usedLetters.add(l);
        newBubbles.push({
          id: makeId(),
          letter: l,
          color: BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)]!,
          x: (i % 3) * 33 + Math.random() * 10,
          isTarget: false,
        });
      }
    }
    setBubbles(newBubbles);
    scaleAnims.current = {};
  }, [stageData]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(ROUND_TIME);
    setGameState("playing");
    generateRound();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  useEffect(() => {
    if (gameState === "playing") {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            setGameState("ended");
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current!);
  }, [gameState]);

  const handleBubbleTap = (bubble: Bubble) => {
    if (gameState !== "playing") return;
    const anim = getOrCreateAnim(bubble.id);

    if (bubble.isTarget) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Animated.sequence([
        Animated.timing(anim, { toValue: 1.5, duration: 100, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start(() => generateRound());
      setScore((s) => s + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setWrongId(bubble.id);
      Animated.sequence([
        Animated.timing(anim, { toValue: 0.85, duration: 80, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 1.05, duration: 80, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 1, duration: 80, useNativeDriver: true }),
      ]).start(() => setWrongId(null));
    }
  };

  const handleEndGame = () => {
    const stars = Math.floor(score / 3);
    if (stars > 0) {
      addStars(stars);
      setShowReward(true);
    }
    const newStage = score >= 8 ? Math.min(stage + 1, 3) : stage;
    updateGameProgress("bubble", newStage, score);
    if (newStage > stage) setStage(newStage);
  };

  useEffect(() => {
    if (gameState === "ended") handleEndGame();
  }, [gameState]);

  const timerPercent = (timeLeft / ROUND_TIME) * 100;
  const timerColor = timeLeft > 10 ? colors.success : timeLeft > 5 ? colors.warning : colors.danger;

  return (
    <View style={[styles.root, { backgroundColor: "#0D1B40" }]}>
      <RewardBurst
        stars={Math.floor(score / 3)}
        visible={showReward}
        onDone={() => { setShowReward(false); setGameState("idle"); }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable
          onPress={() => router.back()}
          style={[styles.backBtn, { backgroundColor: "rgba(255,255,255,0.15)" }]}
        >
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Bubble Pop!</Text>
          <Text style={styles.stageText}>Stage {stage} — {stageData.title}</Text>
        </View>
        <View style={[styles.scoreBadge, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
          <Feather name="star" size={16} color="#FFD600" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {gameState === "idle" && (
        <View style={styles.centerContent}>
          <Text style={styles.idleTitle}>Bubble Pop!</Text>
          <Text style={styles.idleDesc}>Pop the correct letter bubble as fast as you can!</Text>
          <Text style={styles.idleStage}>Stage {stage}: {stageData.title}</Text>
          <Pressable onPress={startGame} style={[styles.startBtn, { backgroundColor: "#0091EA" }]}>
            <Feather name="play" size={28} color="#fff" />
            <Text style={styles.startBtnText}>Start Game</Text>
          </Pressable>
        </View>
      )}

      {gameState === "ended" && (
        <View style={styles.centerContent}>
          <Text style={styles.idleTitle}>Time's Up!</Text>
          <View style={styles.resultRow}>
            <Feather name="star" size={36} color="#FFD600" />
            <Text style={styles.resultScore}>{score}</Text>
          </View>
          <Text style={styles.idleDesc}>
            {score >= 8 ? "Incredible! You unlocked the next stage!" : score >= 4 ? "Great job! Keep practicing!" : "Good try! Play again to improve!"}
          </Text>
          <View style={styles.endBtns}>
            <Pressable onPress={startGame} style={[styles.startBtn, { backgroundColor: "#0091EA" }]}>
              <Feather name="rotate-ccw" size={22} color="#fff" />
              <Text style={styles.startBtnText}>Play Again</Text>
            </Pressable>
            <Pressable onPress={() => router.back()} style={[styles.startBtn, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <Text style={styles.startBtnText}>Go Back</Text>
            </Pressable>
          </View>
        </View>
      )}

      {gameState === "playing" && (
        <View style={styles.gameArea}>
          {/* Timer Bar */}
          <View style={styles.timerRow}>
            <View style={[styles.timerTrack, { backgroundColor: "rgba(255,255,255,0.15)" }]}>
              <View style={[styles.timerFill, { width: `${timerPercent}%`, backgroundColor: timerColor }]} />
            </View>
            <Text style={[styles.timerNum, { color: timerColor }]}>{timeLeft}</Text>
          </View>

          {/* Target */}
          <View style={styles.targetWrap}>
            <Text style={styles.targetPrompt}>{stageData.description}</Text>
            <View style={[styles.targetCircle, { backgroundColor: "#0091EA" }]}>
              <Text style={styles.targetLetter}>{targetLetter}</Text>
            </View>
          </View>

          {/* Bubbles */}
          <View style={styles.bubblesArea}>
            {bubbles.map((bubble, idx) => {
              const anim = getOrCreateAnim(bubble.id);
              const row = Math.floor(idx / 3);
              const col = idx % 3;
              return (
                <Pressable
                  key={bubble.id}
                  onPress={() => handleBubbleTap(bubble)}
                  style={[
                    styles.bubbleWrap,
                    { top: row * 150 + 20, left: col * 120 + 10 },
                  ]}
                >
                  <Animated.View
                    style={[
                      styles.bubble,
                      {
                        backgroundColor: wrongId === bubble.id ? "#FF4560" : bubble.color,
                        transform: [{ scale: anim }],
                      },
                    ]}
                  >
                    <Text style={styles.bubbleLetter}>{bubble.letter}</Text>
                  </Animated.View>
                </Pressable>
              );
            })}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 16,
    gap: 12,
  },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  stageText: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.7)", fontSize: 13 },
  scoreBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16 },
  scoreText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 16 },
  centerContent: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20, paddingHorizontal: 32 },
  idleTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 36 },
  idleDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.8)", fontSize: 16, textAlign: "center", lineHeight: 24 },
  idleStage: { fontFamily: "Nunito_700Bold", color: "#0091EA", fontSize: 16 },
  startBtn: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 30, paddingVertical: 16, borderRadius: 24 },
  startBtnText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18 },
  resultRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  resultScore: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 60 },
  endBtns: { gap: 12, alignItems: "center" },
  gameArea: { flex: 1 },
  timerRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, marginBottom: 16 },
  timerTrack: { flex: 1, height: 10, borderRadius: 5, overflow: "hidden" },
  timerFill: { height: "100%", borderRadius: 5 },
  timerNum: { fontFamily: "Nunito_800ExtraBold", fontSize: 18, width: 30, textAlign: "right" },
  targetWrap: { alignItems: "center", gap: 8, marginBottom: 20 },
  targetPrompt: { fontFamily: "Nunito_600SemiBold", color: "rgba(255,255,255,0.8)", fontSize: 16 },
  targetCircle: { width: 90, height: 90, borderRadius: 45, alignItems: "center", justifyContent: "center" },
  targetLetter: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 40 },
  bubblesArea: { position: "relative", height: 320, marginHorizontal: 10 },
  bubbleWrap: { position: "absolute" },
  bubble: { width: 90, height: 90, borderRadius: 45, alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 8 },
  bubbleLetter: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 30 },
});
