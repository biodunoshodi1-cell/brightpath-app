import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { RewardBurst } from "../components/RewardBurst";
import { WORD_BUILDER_STAGES } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

function shuffleStr(word: string): string[] {
  const arr = word.split("");
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

export default function WordGameScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gameProgress, updateGameProgress, addStars } = useApp();

  const progress = gameProgress["word"];
  const [stage, setStage] = useState(progress?.stage ?? 1);
  const stageWords = WORD_BUILDER_STAGES[stage - 1]?.words ?? WORD_BUILDER_STAGES[0]!.words;
  const [wordIndex, setWordIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<"idle" | "playing" | "ended">("idle");
  const [showReward, setShowReward] = useState(false);
  const [starsEarned, setStarsEarned] = useState(0);

  const currentWord = stageWords[wordIndex] ?? "";
  const [shuffled, setShuffled] = useState<string[]>([]);
  const [selected, setSelected] = useState<Array<{ letter: string; origIdx: number }>>([]);
  const [correct, setCorrect] = useState<boolean | null>(null);

  const startGame = () => {
    setWordIndex(0);
    setScore(0);
    setSelected([]);
    setCorrect(null);
    const word = stageWords[0] ?? "";
    setShuffled(shuffleStr(word));
    setGameState("playing");
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const handleLetterTap = (letter: string, idx: number) => {
    if (selected.some((s) => s.origIdx === idx)) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newSel = [...selected, { letter, origIdx: idx }];
    setSelected(newSel);

    if (newSel.length === currentWord.length) {
      const formed = newSel.map((s) => s.letter).join("");
      if (formed === currentWord) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setCorrect(true);
        setScore((s) => s + 1);
        setTimeout(() => {
          if (wordIndex + 1 >= stageWords.length) {
            const earned = Math.ceil(score / 2) + 2;
            setStarsEarned(earned);
            addStars(earned);
            setShowReward(true);
            const newStage = Math.min(stage + 1, 3);
            updateGameProgress("word", newStage, score + 1);
            setStage(newStage);
          } else {
            const nextWord = stageWords[wordIndex + 1] ?? "";
            setWordIndex((i) => i + 1);
            setShuffled(shuffleStr(nextWord));
            setSelected([]);
            setCorrect(null);
          }
        }, 800);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        setCorrect(false);
        setTimeout(() => {
          setSelected([]);
          setCorrect(null);
        }, 700);
      }
    }
  };

  const handleRemoveLetter = (idx: number) => {
    setSelected((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <View style={[styles.root, { backgroundColor: "#0A2617" }]}>
      <RewardBurst
        stars={starsEarned}
        visible={showReward}
        onDone={() => {
          setShowReward(false);
          setWordIndex(0);
          setSelected([]);
          setCorrect(null);
          setShuffled(shuffleStr(stageWords[0] ?? ""));
          setGameState("playing");
        }}
      />

      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Word Builder</Text>
          <Text style={styles.headerSub}>Stage {stage} — {wordIndex + 1}/{stageWords.length} words</Text>
        </View>
        <View style={styles.scoreBadge}>
          <Feather name="star" size={16} color="#FFD600" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {gameState === "idle" && (
        <View style={styles.center}>
          <Feather name="edit-3" size={60} color="#00C896" />
          <Text style={styles.idleTitle}>Word Builder</Text>
          <Text style={styles.idleDesc}>Tap letters in the right order to spell each word!</Text>
          <Text style={styles.stageLabel}>Stage {stage}: {currentWord.length}-letter words</Text>
          <Pressable onPress={startGame} style={styles.startBtn}>
            <Feather name="play" size={26} color="#0A2617" />
            <Text style={styles.startBtnText}>Start Building!</Text>
          </Pressable>
        </View>
      )}

      {gameState === "playing" && (
        <View style={styles.gameArea}>
          <Text style={styles.prompt}>Spell the word:</Text>

          {/* Answer area */}
          <View style={[styles.answerRow, { borderColor: correct === true ? "#00C896" : correct === false ? "#FF4560" : "rgba(255,255,255,0.2)" }]}>
            {currentWord.split("").map((_, i) => {
              const sel = selected[i];
              return (
                <Pressable
                  key={i}
                  onPress={() => sel && handleRemoveLetter(i)}
                  style={[
                    styles.answerSlot,
                    {
                      backgroundColor: sel
                        ? correct === true ? "#00C896" : correct === false ? "#FF4560" : "#00C896"
                        : "rgba(255,255,255,0.1)",
                    },
                  ]}
                >
                  <Text style={styles.answerLetter}>{sel?.letter ?? ""}</Text>
                </Pressable>
              );
            })}
          </View>

          {correct === true && (
            <Text style={[styles.feedback, { color: "#00C896" }]}>Correct!</Text>
          )}
          {correct === false && (
            <Text style={[styles.feedback, { color: "#FF4560" }]}>Try again!</Text>
          )}

          {/* Letter tiles */}
          <View style={styles.tilesRow}>
            {shuffled.map((letter, idx) => {
              const isUsed = selected.some((s) => s.origIdx === idx);
              return (
                <Pressable
                  key={idx}
                  onPress={() => !isUsed && handleLetterTap(letter, idx)}
                  style={[
                    styles.tile,
                    { backgroundColor: isUsed ? "rgba(255,255,255,0.1)" : "#00C896", opacity: isUsed ? 0.35 : 1 },
                  ]}
                >
                  <Text style={[styles.tileLetter, { color: isUsed ? "rgba(255,255,255,0.3)" : "#0A2617" }]}>
                    {letter}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={() => setSelected([])}
            style={styles.clearBtn}
          >
            <Feather name="x-circle" size={18} color="rgba(255,255,255,0.5)" />
            <Text style={styles.clearBtnText}>Clear</Text>
          </Pressable>

          {/* Progress */}
          <View style={styles.progressRow}>
            {stageWords.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, { backgroundColor: i < wordIndex ? "#00C896" : i === wordIndex ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.2)" }]}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 16, gap: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: "rgba(255,255,255,0.15)", alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  headerSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.7)", fontSize: 13 },
  scoreBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.15)" },
  scoreText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20, paddingHorizontal: 32 },
  idleTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 34 },
  idleDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.8)", fontSize: 16, textAlign: "center", lineHeight: 24 },
  stageLabel: { fontFamily: "Nunito_700Bold", color: "#00C896", fontSize: 15 },
  startBtn: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 30, paddingVertical: 16, borderRadius: 24, backgroundColor: "#00C896" },
  startBtnText: { fontFamily: "Nunito_800ExtraBold", color: "#0A2617", fontSize: 18 },
  gameArea: { flex: 1, alignItems: "center", paddingHorizontal: 20, gap: 24, paddingTop: 20 },
  prompt: { fontFamily: "Nunito_700Bold", color: "rgba(255,255,255,0.8)", fontSize: 18 },
  answerRow: { flexDirection: "row", gap: 8, borderWidth: 2, borderRadius: 20, padding: 12 },
  answerSlot: { width: 52, height: 60, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  answerLetter: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 28 },
  feedback: { fontFamily: "Nunito_800ExtraBold", fontSize: 22 },
  tilesRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 10 },
  tile: { width: 64, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  tileLetter: { fontFamily: "Nunito_800ExtraBold", fontSize: 28 },
  clearBtn: { flexDirection: "row", alignItems: "center", gap: 6 },
  clearBtnText: { fontFamily: "Nunito_600SemiBold", color: "rgba(255,255,255,0.5)", fontSize: 14 },
  progressRow: { flexDirection: "row", gap: 6 },
  dot: { width: 10, height: 10, borderRadius: 5 },
});
