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
import { GAMES } from "../../constants/data";
import { useApp } from "../../context/AppContext";
import { useColors } from "../../hooks/useColors";

const TYPE_LABEL: Record<string, string> = {
  educational: "Educational",
  movement: "Movement Break",
  reward: "Reward",
};
const TYPE_COLOR: Record<string, string> = {
  educational: "#7C4DFF",
  movement: "#00C896",
  reward: "#FFD600",
};

export default function GamesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { gameProgress } = useApp();

  const movementGames = GAMES.filter((g) => g.type === "movement");
  const eduGames = GAMES.filter((g) => g.type !== "movement");

  return (
    <ScrollView
      style={[styles.scroll, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 90 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>Games</Text>
      <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
        Learn, play, and take breaks!
      </Text>

      {/* Movement Breaks */}
      <View>
        <View style={styles.sectionHeader}>
          <View style={[styles.badge, { backgroundColor: "#E0FBF3" }]}>
            <Feather name="activity" size={14} color="#00C896" />
            <Text style={[styles.badgeText, { color: "#00C896" }]}>Movement Breaks</Text>
          </View>
        </View>
        {movementGames.map((game) => {
          const progress = gameProgress[game.id];
          const currentStage = progress?.stage ?? 1;
          const highScore = progress?.highScore ?? 0;
          return (
            <GameCard
              key={game.id}
              game={game}
              currentStage={currentStage}
              highScore={highScore}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push(game.route as any);
              }}
            />
          );
        })}
      </View>

      {/* Educational Games */}
      <View>
        <View style={styles.sectionHeader}>
          <View style={[styles.badge, { backgroundColor: colors.primaryLight }]}>
            <Feather name="book-open" size={14} color={colors.primary} />
            <Text style={[styles.badgeText, { color: colors.primary }]}>Educational Games</Text>
          </View>
        </View>
        {eduGames.map((game) => {
          const progress = gameProgress[game.id];
          const currentStage = progress?.stage ?? 1;
          const highScore = progress?.highScore ?? 0;
          return (
            <GameCard
              key={game.id}
              game={game}
              currentStage={currentStage}
              highScore={highScore}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push(game.route as any);
              }}
            />
          );
        })}
      </View>
    </ScrollView>
  );
}

function GameCard({
  game,
  currentStage,
  highScore,
  onPress,
}: {
  game: (typeof GAMES)[0];
  currentStage: number;
  highScore: number;
  onPress: () => void;
}) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.gameCard,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.88 : 1 },
      ]}
    >
      <View style={[styles.gameIconWrap, { backgroundColor: game.color }]}>
        <Feather name={game.icon as any} size={30} color="#fff" />
      </View>
      <View style={styles.gameInfo}>
        <View style={styles.gameTopRow}>
          <Text style={[styles.gameName, { color: colors.text }]}>{game.name}</Text>
          <View style={[styles.typeBadge, { backgroundColor: TYPE_COLOR[game.type] + "20" }]}>
            <Text style={[styles.typeBadgeText, { color: TYPE_COLOR[game.type] }]}>
              {TYPE_LABEL[game.type]}
            </Text>
          </View>
        </View>
        <Text style={[styles.gameDesc, { color: colors.mutedForeground }]}>{game.description}</Text>
        <View style={styles.gameStats}>
          <View style={styles.statItem}>
            <Feather name="layers" size={13} color={colors.mutedForeground} />
            <Text style={[styles.statText, { color: colors.mutedForeground }]}>
              Stage {currentStage}/{game.stages}
            </Text>
          </View>
          {highScore > 0 && (
            <View style={styles.statItem}>
              <Feather name="star" size={13} color="#FFD600" />
              <Text style={[styles.statText, { color: colors.mutedForeground }]}>
                Best: {highScore}
              </Text>
            </View>
          )}
        </View>
        <View style={styles.stagesRow}>
          {Array.from({ length: game.stages }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.stageDot,
                { backgroundColor: i < currentStage ? game.color : colors.muted },
              ]}
            />
          ))}
        </View>
      </View>
      <View style={[styles.playBtn, { backgroundColor: game.color }]}>
        <Feather name="play" size={20} color="#fff" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { paddingHorizontal: 20, gap: 20 },
  title: { fontFamily: "Nunito_800ExtraBold", fontSize: 28 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 15, marginTop: -10 },
  sectionHeader: { marginBottom: 12 },
  badge: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: "flex-start" },
  badgeText: { fontFamily: "Nunito_700Bold", fontSize: 13 },
  gameCard: { flexDirection: "row", alignItems: "center", gap: 14, borderRadius: 22, borderWidth: 1.5, padding: 16, marginBottom: 12 },
  gameIconWrap: { width: 60, height: 60, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  gameInfo: { flex: 1, gap: 5 },
  gameTopRow: { flexDirection: "row", alignItems: "center", gap: 8, flexWrap: "wrap" },
  gameName: { fontFamily: "Nunito_800ExtraBold", fontSize: 17 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  typeBadgeText: { fontFamily: "Nunito_600SemiBold", fontSize: 11 },
  gameDesc: { fontFamily: "Nunito_400Regular", fontSize: 13 },
  gameStats: { flexDirection: "row", gap: 12 },
  statItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  statText: { fontFamily: "Nunito_400Regular", fontSize: 12 },
  stagesRow: { flexDirection: "row", gap: 5, marginTop: 2 },
  stageDot: { width: 10, height: 10, borderRadius: 5 },
  playBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
