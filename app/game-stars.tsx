import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RewardBurst } from "../components/RewardBurst";
import { useApp } from "../context/AppContext";

const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get("window");
const GAME_DURATION = 30;

interface StarObj {
  id: string;
  x: Animated.Value;
  y: Animated.Value;
  size: number;
  color: string;
  visible: boolean;
  caught: boolean;
}

const STAR_COLORS = ["#FFD600", "#FF6B35", "#7C4DFF", "#00C896", "#0091EA", "#FF4560"];

function makeId() {
  return Date.now().toString() + Math.random().toString(36).slice(2, 7);
}

export default function StarGameScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gameProgress, updateGameProgress, addStars: addAppStars } = useApp();

  const progress = gameProgress["stars"];
  const [stage, setStage] = useState(progress?.stage ?? 1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [gameState, setGameState] = useState<"idle" | "playing" | "ended">("idle");
  const [showReward, setShowReward] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);
  const [stars, setStars] = useState<StarObj[]>([]);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const spawnRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scaleAnims = useRef<Record<string, Animated.Value>>({});

  const spawnInterval = Math.max(600, 1200 - stage * 200);
  const fallDuration = Math.max(1500, 3000 - stage * 400);

  const getScaleAnim = (id: string) => {
    if (!scaleAnims.current[id]) scaleAnims.current[id] = new Animated.Value(1);
    return scaleAnims.current[id]!;
  };

  const spawnStar = useCallback(() => {
    const id = makeId();
    const x = Math.random() * (SCREEN_W - 60) + 10;
    const size = 40 + Math.random() * 20;
    const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]!;
    const xAnim = new Animated.Value(x);
    const yAnim = new Animated.Value(-60);

    const star: StarObj = { id, x: xAnim, y: yAnim, size, color, visible: true, caught: false };

    setStars((prev) => [...prev.slice(-12), star]);

    Animated.timing(yAnim, {
      toValue: SCREEN_H + 60,
      duration: fallDuration,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setStars((prev) => prev.filter((s) => s.id !== id));
      }
    });
  }, [fallDuration]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setStars([]);
    scaleAnims.current = {};
    setGameState("playing");
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  };

  useEffect(() => {
    if (gameState === "playing") {
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            clearInterval(spawnRef.current!);
            setGameState("ended");
            return 0;
          }
          if (t <= 6) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          return t - 1;
        });
      }, 1000);
      spawnRef.current = setInterval(spawnStar, spawnInterval);
      spawnStar();
    } else {
      clearInterval(timerRef.current!);
      clearInterval(spawnRef.current!);
    }
    return () => {
      clearInterval(timerRef.current!);
      clearInterval(spawnRef.current!);
    };
  }, [gameState, spawnStar, spawnInterval]);

  const handleCatchStar = (star: StarObj) => {
    if (star.caught || gameState !== "playing") return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    const anim = getScaleAnim(star.id);
    Animated.sequence([
      Animated.timing(anim, { toValue: 1.5, duration: 100, useNativeDriver: true }),
      Animated.timing(anim, { toValue: 0, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      setStars((prev) => prev.filter((s) => s.id !== star.id));
    });
    star.y.stopAnimation();
    star.caught = true;
    setScore((s) => s + 1);
  };

  useEffect(() => {
    if (gameState === "ended") {
      const earned = Math.floor(score / 5);
      setStarsEarned(earned);
      if (earned > 0) {
        addAppStars(earned);
        setShowReward(true);
      }
      const newStage = score >= 15 ? Math.min(stage + 1, 3) : stage;
      updateGameProgress("stars", newStage, score);
      if (newStage > stage) setStage(newStage);
    }
  }, [gameState]);

  const timerPercent = (timeLeft / GAME_DURATION) * 100;
  const timerColor = timeLeft > 10 ? "#00C896" : timeLeft > 5 ? "#FFD600" : "#FF4560";

  return (
    <View style={[styles.root]}>
      <RewardBurst
        stars={starsEarned}
        visible={showReward}
        onDone={() => { setShowReward(false); setGameState("idle"); }}
      />

      {/* Gradient BG stars effect */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {[...Array(20)].map((_, i) => (
          <Text
            key={i}
            style={[
              styles.bgStar,
              {
                top: Math.random() * SCREEN_H,
                left: Math.random() * SCREEN_W,
                fontSize: 8 + Math.random() * 12,
                opacity: 0.1 + Math.random() * 0.2,
              },
            ]}
          >
            ★
          </Text>
        ))}
      </View>

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Star Catcher</Text>
          <Text style={styles.headerSub}>Stage {stage} — Movement Break</Text>
        </View>
        <View style={styles.scoreBadge}>
          <Feather name="star" size={16} color="#FFD600" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {gameState === "idle" && (
        <View style={styles.centerContent}>
          <Text style={styles.idleEmoji}>⭐</Text>
          <Text style={styles.idleTitle}>Star Catcher!</Text>
          <Text style={styles.idleDesc}>Tap the falling stars before they disappear! Move your body to reach them all!</Text>
          <Text style={styles.stageTip}>Stage {stage}: Stars fall {stage === 1 ? "slowly" : stage === 2 ? "at medium speed" : "fast"}!</Text>
          <Pressable onPress={startGame} style={styles.startBtn}>
            <Feather name="play" size={28} color="#1A0533" />
            <Text style={styles.startBtnText}>Catch Stars!</Text>
          </Pressable>
        </View>
      )}

      {gameState === "ended" && (
        <View style={styles.centerContent}>
          <Text style={styles.idleEmoji}>🏆</Text>
          <Text style={styles.idleTitle}>Finished!</Text>
          <View style={styles.resultRow}>
            <Feather name="star" size={40} color="#FFD600" />
            <Text style={styles.resultScore}>{score}</Text>
            <Text style={styles.resultLabel}>stars caught!</Text>
          </View>
          <Text style={styles.idleDesc}>
            {score >= 15 ? "Superstar! You unlocked the next stage!" : score >= 8 ? "Brilliant catching!" : "Great movement! Try again!"}
          </Text>
          <View style={styles.endBtns}>
            <Pressable onPress={startGame} style={styles.startBtn}>
              <Feather name="rotate-ccw" size={22} color="#1A0533" />
              <Text style={styles.startBtnText}>Play Again</Text>
            </Pressable>
            <Pressable onPress={() => router.back()} style={styles.backToGames}>
              <Text style={styles.backToGamesText}>Back to Games</Text>
            </Pressable>
          </View>
        </View>
      )}

      {gameState === "playing" && (
        <View style={styles.gameArea}>
          {/* Timer */}
          <View style={styles.timerRow}>
            <View style={styles.timerTrack}>
              <View style={[styles.timerFill, { width: `${timerPercent}%`, backgroundColor: timerColor }]} />
            </View>
            <Text style={[styles.timerNum, { color: timerColor }]}>{timeLeft}</Text>
          </View>

          {/* Stars */}
          {stars.map((star) => {
            const scale = getScaleAnim(star.id);
            return (
              <TouchableWithoutFeedback key={star.id} onPress={() => handleCatchStar(star)}>
                <Animated.View
                  style={[
                    styles.star,
                    {
                      transform: [
                        { translateX: star.x },
                        { translateY: star.y },
                        { scale },
                      ],
                    },
                  ]}
                >
                  <Text style={{ fontSize: star.size, color: star.color }}>★</Text>
                </Animated.View>
              </TouchableWithoutFeedback>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0D0020" },
  bgStar: { position: "absolute", color: "#fff" },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 16, gap: 12, zIndex: 10 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  headerSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.7)", fontSize: 13 },
  scoreBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.15)" },
  scoreText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 16 },
  centerContent: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20, paddingHorizontal: 32 },
  idleEmoji: { fontSize: 72 },
  idleTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 36 },
  idleDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.8)", fontSize: 16, textAlign: "center", lineHeight: 24 },
  stageTip: { fontFamily: "Nunito_700Bold", color: "#FFD600", fontSize: 15 },
  startBtn: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 30, paddingVertical: 16, borderRadius: 24, backgroundColor: "#FFD600" },
  startBtnText: { fontFamily: "Nunito_800ExtraBold", color: "#1A0533", fontSize: 18 },
  resultRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  resultScore: { fontFamily: "Nunito_800ExtraBold", color: "#FFD600", fontSize: 56 },
  resultLabel: { fontFamily: "Nunito_700Bold", color: "rgba(255,255,255,0.8)", fontSize: 18 },
  endBtns: { gap: 12, alignItems: "center" },
  backToGames: { paddingVertical: 10 },
  backToGamesText: { fontFamily: "Nunito_700Bold", color: "rgba(255,255,255,0.6)", fontSize: 15 },
  gameArea: { flex: 1 },
  timerRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 20, marginBottom: 8, zIndex: 10 },
  timerTrack: { flex: 1, height: 10, borderRadius: 5, overflow: "hidden", backgroundColor: "rgba(255,255,255,0.15)" },
  timerFill: { height: "100%", borderRadius: 5 },
  timerNum: { fontFamily: "Nunito_800ExtraBold", fontSize: 18, width: 30, textAlign: "right" },
  star: { position: "absolute", top: 0, left: 0 },
});
