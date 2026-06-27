import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { PHONICS_CATEGORIES, PhonicsItem } from "../constants/data";
import { useApp } from "../context/AppContext";
import { useColors } from "../hooks/useColors";

const WORD_EMOJI: Record<string, string> = {
  Apple:"🍎", Ant:"🐜", Alligator:"🐊", Arrow:"➡️", Axe:"🪓", Acorn:"🌰", Anchor:"⚓",
  Ball:"⚽", Bear:"🐻", Boat:"⛵", Bee:"🐝", Book:"📚", Banana:"🍌", Bell:"🔔", Bird:"🐦", Box:"📦", Butterfly:"🦋",
  Cat:"🐱", Cup:"☕", Cake:"🎂", Car:"🚗", Coat:"🧥", Candle:"🕯️", Crab:"🦀", Carrot:"🥕", Cloud:"☁️", Corn:"🌽",
  Dog:"🐶", Duck:"🦆", Door:"🚪", Drum:"🥁", Dinosaur:"🦕", Diamond:"💎", Doll:"🪆", Deer:"🦌", Dress:"👗", Doughnut:"🍩",
  Egg:"🥚", Elephant:"🐘", Elf:"🧝", Envelope:"✉️",
  Fish:"🐟", Frog:"🐸", Flower:"🌸", Fox:"🦊", Fan:"💨", Feather:"🪶", Flag:"🚩", Fire:"🔥", Fork:"🍴", Fruit:"🍇",
  Goat:"🐐", Gorilla:"🦍", Gate:"🚧", Gift:"🎁", Glue:"🪣", Grass:"🌿", Grapes:"🍇", Garden:"🌷", Gold:"🥇",
  Hat:"🎩", Horse:"🐴", House:"🏠", Hand:"🖐️", Heart:"❤️", Honey:"🍯", Hammer:"🔨",
  Igloo:"🏔️", Insect:"🐛", Ink:"🖊️",
  Jam:"🍓", Jelly:"🫙", Jet:"✈️", Jacket:"🧥", Juice:"🥤", Jar:"🫙", Jungle:"🌴",
  Kite:"🪁", King:"👑", Koala:"🐨", Key:"🔑", Kangaroo:"🦘", Kitten:"🐱", Kettle:"🫖",
  Lion:"🦁", Lamp:"💡", Leaf:"🍃", Log:"🪵", Lemon:"🍋", Lizard:"🦎", Lock:"🔒", Ladder:"🪜", Lake:"🌊", Lunch:"🥗",
  Moon:"🌙", Monkey:"🐒", Map:"🗺️", Milk:"🥛", Mouse:"🐭", Mango:"🥭", Mountain:"⛰️", Magnet:"🧲", Medal:"🏅", Mud:"💩",
  Nest:"🪺", Net:"🥅", Nose:"👃", Night:"🌃", Nail:"🔨", Nurse:"👩‍⚕️", Noodles:"🍜", Nut:"🥜",
  Owl:"🦉", Octopus:"🐙", Orange:"🍊", Otter:"🦦", Olive:"🫒",
  Pig:"🐷", Parrot:"🦜", Pencil:"✏️", Pizza:"🍕", Panda:"🐼", Penguin:"🐧", Puddle:"💧", Pot:"🪣", Pear:"🍐", Planet:"🌍",
  Queen:"👑", Quilt:"🛏️", Quiz:"❓", Quack:"🦆",
  Rain:"🌧️", Rabbit:"🐰", Rainbow:"🌈", Robot:"🤖", River:"🏞️", Ring:"💍", Rose:"🌹", Rock:"🪨", Rocket:"🚀", Rope:"🪢",
  Sun:"☀️", Snake:"🐍", Star:"⭐", Sock:"🧦", Sheep:"🐑", Sandwich:"🥪", Ship:"🚢", Sand:"🏖️", Seal:"🦭", Swing:"🎠",
  Tree:"🌲", Tiger:"🐯", Train:"🚂", Turtle:"🐢", Tap:"🚰", Tooth:"🦷", Table:"🪑", Tent:"⛺", Toast:"🍞", Towel:"🧻",
  Umbrella:"☂️", Uncle:"👨", Upset:"😢",
  Van:"🚐", Vest:"🦺", Violin:"🎻", Volcano:"🌋", Vase:"🏺", Vegetables:"🥦", Voice:"🎤",
  Water:"💧", Window:"🪟", Whale:"🐳", Wolf:"🐺", Worm:"🪱", Wagon:"🛒", Watch:"⌚", Wings:"🪽", Walrus:"🦭",
  "X-ray":"🩻", Fox:"🦊", Mix:"🥣",
  Yak:"🦬", Yellow:"🟡", "Yo-yo":"🪀", Yarn:"🧶", Yawn:"😪",
  Zebra:"🦓", Zoo:"🦁", Zero:"0️⃣", Zipper:"🤐", Zone:"🗺️",
  Blue:"💙", Black:"🖤", Block:"🧱", Blow:"💨", Blade:"🔪", Blink:"👁️",
  Brown:"🟫", Bread:"🍞", Bright:"✨", Broom:"🧹", Bridge:"🌉", Brick:"🧱",
  Clock:"🕐", Clap:"👏", Clown:"🤡",
  Crown:"👑", Cream:"🥛", Crab:"🦀",
  Dragon:"🐉", Draw:"✏️", Dream:"💭", Drop:"💧", Drum:"🥁",
  Plane:"✈️", Play:"🎮", Plant:"🌿", Plum:"🍑",
  Prince:"🤴", Prize:"🏆", Proud:"💪", Pretty:"💐",
  Slide:"🛝", Slim:"🌿", Sleep:"😴", Slow:"🐢",
  Smile:"😊", Small:"🔍", Smoke:"💨", Smart:"🧠",
  Snow:"❄️", Snail:"🐌", Snap:"📸",
  Spider:"🕷️", Spin:"🌀", Spot:"🔵", Space:"🌌", Spoon:"🥄",
  Stop:"🛑", Step:"👟", Stone:"🪨", Stick:"🪵",
  Swan:"🦢", Sweet:"🍬", Swim:"🏊",
  Truck:"🚚", Trap:"🪤", Trip:"🗺️", Trophy:"🏆",
  Shell:"🐚", Shirt:"👕", Shoe:"👟", Shop:"🛍️",
  Chair:"🪑", Chip:"🍟", Chess:"♟️", Chain:"⛓️", Cheese:"🧀", Cherry:"🍒",
  Think:"🤔", Thumb:"👍", Three:"3️⃣",
  Wheel:"⚙️", White:"⬜",
  Phone:"📱", Photo:"📸", Dolphin:"🐬",
  Song:"🎵", Sing:"🎤", Ring:"💍",
  Tail:"🦊", Snail:"🐌", Paint:"🎨",
  Stay:"🧘", Day:"📅", Clay:"🪨",
  Feet:"🦶", Seed:"🌱",
  Eat:"🍽️", Meat:"🥩", Beach:"🏖️",
  Coat:"🧥", Toad:"🐸", Road:"🛣️",
  Food:"🍔", Pool:"🏊", Boot:"👢", School:"🏫", Tooth:"🦷",
  Cook:"👨‍🍳", Foot:"🦶", Good:"✅", Wood:"🪵",
  Coin:"🪙", Oil:"🛢️", Soil:"🌍", Boil:"🫕",
  Toy:"🧸", Boy:"👦", Joy:"😄",
  Found:"🔍", Shout:"📣", Mouse:"🐭", Ground:"🌍",
  Town:"🏙️", Down:"⬇️",
  Paw:"🐾", Saw:"🪚", Claw:"🐾",
  New:"✨", Flew:"✈️", Grew:"🌱",
  True:"✅", Clue:"🔍", Flute:"🎶",
};

function getWordEmoji(word: string): string {
  return WORD_EMOJI[word] ?? "🔤";
}

function speakText(text: string) {
  Speech.stop();
  Speech.speak(text, { rate: 0.68, pitch: 1.05 });
}

async function speakSequentially(words: string[]) {
  Speech.stop();
  for (let i = 0; i < words.length; i++) {
    await new Promise<void>((resolve) => {
      Speech.speak(words[i]!, { rate: 0.65, pitch: 1.05, onDone: resolve, onStopped: resolve, onError: resolve });
    });
    if (i < words.length - 1) await new Promise((r) => setTimeout(r, 800));
  }
}

export default function PhonicsLessonScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { addStars } = useApp();
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();

  const category = PHONICS_CATEGORIES.find((c) => c.id === categoryId) ?? PHONICS_CATEGORIES[0]!;
  const [practiced, setPracticed] = useState<Set<string>>(new Set());
  const [syllableClaps, setSyllableClaps] = useState<Record<string, number>>({});
  const [selectedItem, setSelectedItem] = useState<PhonicsItem | null>(null);
  const [speakingWord, setSpeakingWord] = useState<string | null>(null);
  const isSyllables = category.id === "syllables";

  const handleCardPress = (item: PhonicsItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    speakText(item.soundHint);
    if (!practiced.has(item.letter)) {
      const newPracticed = new Set(practiced);
      newPracticed.add(item.letter);
      setPracticed(newPracticed);
      if (newPracticed.size === category.items.length) {
        addStars(3);
      } else if (newPracticed.size % 5 === 0) {
        addStars(1);
      }
    }
    if (!isSyllables) {
      setSelectedItem(item);
    }
  };

  const handleSyllableClap = (item: PhonicsItem) => {
    const syllables = item.letter.split("·").length;
    const claps = (syllableClaps[item.letter] ?? 0) + 1;
    setSyllableClaps((prev) => ({ ...prev, [item.letter]: claps % (syllables + 1) }));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    speakText(item.soundHint);
    if (!practiced.has(item.letter)) {
      const newPracticed = new Set(practiced);
      newPracticed.add(item.letter);
      setPracticed(newPracticed);
    }
  };

  const handleExamplePress = (word: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSpeakingWord(word);
    speakText(word);
    setTimeout(() => setSpeakingWord(null), 1200);
  };

  const progressPercent = category.items.length > 0
    ? (practiced.size / category.items.length) * 100
    : 0;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16, backgroundColor: category.color }]}>
        <Pressable
          onPress={() => { Speech.stop(); router.back(); }}
          style={[styles.backBtn, { backgroundColor: "rgba(255,255,255,0.25)" }]}
        >
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{category.name}</Text>
          <Text style={styles.headerSub}>{practiced.size}/{category.items.length} practiced</Text>
        </View>
        <View style={[styles.starBadge, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
          <Feather name="star" size={16} color="#FFD600" />
          <Text style={styles.starText}>{practiced.size}</Text>
        </View>
      </View>

      {/* Progress Bar */}
      <View style={[styles.progressTrack, { backgroundColor: category.color + "30" }]}>
        <Animated.View style={[styles.progressFill, { backgroundColor: category.color, width: `${progressPercent}%` as any }]} />
      </View>

      {/* Hint */}
      <View style={[styles.hint, { backgroundColor: category.color + "15" }]}>
        <Feather name="volume-2" size={16} color={category.color} />
        <Text style={[styles.hintText, { color: category.color }]}>
          {isSyllables
            ? "Tap each word to hear it and clap the beats!"
            : "Tap any card to hear the sound, then see examples!"}
        </Text>
      </View>

      {/* Cards Grid */}
      <FlatList
        data={category.items}
        keyExtractor={(item) => item.letter}
        numColumns={isSyllables ? 2 : 3}
        contentContainerStyle={[styles.grid, { paddingBottom: insets.bottom + 30 }]}
        renderItem={({ item }) =>
          isSyllables ? (
            <SyllableCard
              item={item}
              claps={syllableClaps[item.letter] ?? 0}
              onPress={() => handleSyllableClap(item)}
              practiced={practiced.has(item.letter)}
              onPracticed={() => handleCardPress(item)}
            />
          ) : (
            <PhonicsCard
              item={item}
              practiced={practiced.has(item.letter)}
              onPress={() => handleCardPress(item)}
            />
          )
        }
      />

      {/* Completion Banner */}
      {practiced.size === category.items.length && (
        <View style={[styles.completeBanner, { backgroundColor: colors.success }]}>
          <Feather name="award" size={24} color="#fff" />
          <Text style={styles.completeText}>Amazing! You practiced all sounds! 🎉</Text>
          <Text style={styles.completeStars}>+3 stars earned!</Text>
        </View>
      )}

      {/* Examples Modal */}
      <Modal
        visible={selectedItem !== null}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: colors.card }]}>
            {selectedItem && (
              <>
                {/* Modal Header */}
                <View style={[styles.modalHeader, { backgroundColor: selectedItem.color }]}>
                  <View style={styles.modalHeaderLeft}>
                    <Text style={styles.modalLetter}>{selectedItem.letter}</Text>
                    <View style={styles.modalWordEmojiWrap}>
                      <Text style={styles.modalWordEmoji}>{getWordEmoji(selectedItem.word)}</Text>
                    </View>
                    <View>
                      <Text style={styles.modalWord}>{selectedItem.word}</Text>
                      <Text style={styles.modalDesc}>{selectedItem.description}</Text>
                    </View>
                  </View>
                  <View style={styles.modalHeaderRight}>
                    <Pressable
                      onPress={() => speakText(selectedItem.soundHint)}
                      style={[styles.speakBigBtn, { backgroundColor: "rgba(255,255,255,0.3)" }]}
                    >
                      <Feather name="volume-2" size={26} color="#fff" />
                      <Text style={styles.speakBigLabel}>Hear it!</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => setSelectedItem(null)}
                      style={[styles.closeBtn, { backgroundColor: "rgba(255,255,255,0.3)" }]}
                    >
                      <Feather name="x" size={20} color="#fff" />
                    </Pressable>
                  </View>
                </View>

                {/* Examples */}
                <View style={styles.examplesHeader}>
                  <Feather name="list" size={16} color={selectedItem.color} />
                  <Text style={[styles.examplesTitle, { color: selectedItem.color }]}>
                    Word Examples — tap each to hear it!
                  </Text>
                </View>
                <ScrollView style={styles.examplesScroll} showsVerticalScrollIndicator={false}>
                  <View style={styles.examplesGrid}>
                    {selectedItem.examples.map((word, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => handleExamplePress(word)}
                        activeOpacity={0.75}
                        style={[
                          styles.exampleChip,
                          {
                            backgroundColor: speakingWord === word ? selectedItem.color : selectedItem.color + "18",
                            borderColor: selectedItem.color,
                          },
                        ]}
                      >
                        <Text style={styles.exampleChipEmoji}>{getWordEmoji(word)}</Text>
                        <Text
                          style={[
                            styles.exampleWord,
                            { color: speakingWord === word ? "#fff" : selectedItem.color },
                          ]}
                        >
                          {word}
                        </Text>
                        <Feather
                          name="volume-2"
                          size={13}
                          color={speakingWord === word ? "#fff" : selectedItem.color}
                        />
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Hear all button */}
                  <Pressable
                    onPress={() => speakSequentially(selectedItem.examples)}
                    style={[styles.hearAllBtn, { backgroundColor: selectedItem.color }]}
                  >
                    <Feather name="play-circle" size={20} color="#fff" />
                    <Text style={styles.hearAllText}>Hear All Words</Text>
                  </Pressable>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

function PhonicsCard({
  item,
  practiced,
  onPress,
}: {
  item: PhonicsItem;
  practiced: boolean;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.85, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, overshootClamping: false }),
    ]).start();
    onPress();
  };

  return (
    <Pressable onPress={handlePress} style={styles.phonicsCardWrap}>
      <Animated.View
        style={[
          styles.phonicsCard,
          {
            backgroundColor: practiced ? item.color : item.color + "18",
            borderColor: item.color,
            transform: [{ scale }],
          },
        ]}
      >
        {practiced && (
          <View style={styles.practicedBadge}>
            <Feather name="check" size={12} color="#fff" />
          </View>
        )}
        <View style={[styles.soundIcon, { backgroundColor: practiced ? "rgba(255,255,255,0.2)" : item.color + "20" }]}>
          <Feather name="volume-2" size={14} color={practiced ? "#fff" : item.color} />
        </View>
        <Text style={[styles.letterText, { color: practiced ? "#fff" : item.color }]}>
          {item.letter}
        </Text>
        <Text style={styles.cardWordEmoji}>{getWordEmoji(item.word)}</Text>
        <Text style={[styles.wordText, { color: practiced ? "rgba(255,255,255,0.9)" : "#555" }]}>
          {item.word}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

function SyllableCard({
  item,
  claps,
  onPress,
  practiced,
  onPracticed,
}: {
  item: PhonicsItem;
  claps: number;
  onPress: () => void;
  practiced: boolean;
  onPracticed: () => void;
}) {
  const colors = useColors();
  const syllableParts = item.letter.split("·");
  const totalSyllables = syllableParts.length;
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.9, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
    ]).start();
    onPress();
    if (claps + 1 >= totalSyllables) {
      onPracticed();
    }
  };

  return (
    <Pressable onPress={handlePress} style={styles.syllableCardWrap}>
      <Animated.View
        style={[
          styles.syllableCard,
          { backgroundColor: practiced ? item.color : item.color + "18", borderColor: item.color, transform: [{ scale }] },
        ]}
      >
        {practiced && (
          <View style={styles.practicedBadge}>
            <Feather name="check" size={12} color="#fff" />
          </View>
        )}
        <View style={[styles.soundIcon, { backgroundColor: practiced ? "rgba(255,255,255,0.2)" : item.color + "20" }]}>
          <Feather name="volume-2" size={13} color={practiced ? "#fff" : item.color} />
        </View>
        <Text style={[styles.syllableWord, { color: practiced ? "#fff" : colors.text }]}>
          {item.word}
        </Text>
        <View style={styles.syllablePartsRow}>
          {syllableParts.map((part, i) => (
            <View
              key={i}
              style={[
                styles.syllablePart,
                { backgroundColor: i < claps ? item.color : "rgba(0,0,0,0.1)" },
              ]}
            >
              <Text style={[styles.syllablePartText, { color: i < claps ? "#fff" : item.color }]}>
                {part}
              </Text>
            </View>
          ))}
        </View>
        <View style={styles.clapsRow}>
          {Array.from({ length: totalSyllables }).map((_, i) => (
            <View
              key={i}
              style={[styles.clapDot, { backgroundColor: i < claps ? item.color : colors.border }]}
            />
          ))}
        </View>
        <Text style={[styles.clapCount, { color: item.color }]}>
          {item.description}
        </Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingBottom: 16, gap: 10 },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1, alignItems: "center" },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 20 },
  headerSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.85)", fontSize: 13, marginTop: 2 },
  starBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16 },
  starText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 14 },
  progressTrack: { height: 7 },
  progressFill: { height: "100%", borderRadius: 3 },
  hint: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingVertical: 10 },
  hintText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, flex: 1 },
  grid: { paddingHorizontal: 10, paddingTop: 12, gap: 8 },

  phonicsCardWrap: { flex: 1, padding: 4 },
  phonicsCard: { borderRadius: 20, borderWidth: 2.5, padding: 12, alignItems: "center", gap: 5, minHeight: 110, position: "relative", justifyContent: "center" },
  soundIcon: { width: 26, height: 26, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  practicedBadge: { position: "absolute", top: 6, right: 6, width: 20, height: 20, borderRadius: 10, backgroundColor: "rgba(0,0,0,0.2)", alignItems: "center", justifyContent: "center" },
  letterText: { fontFamily: "Nunito_800ExtraBold", fontSize: 34 },
  cardWordEmoji: { fontSize: 22 },
  wordText: { fontFamily: "Nunito_600SemiBold", fontSize: 11 },

  syllableCardWrap: { flex: 1, padding: 5 },
  syllableCard: { borderRadius: 18, borderWidth: 2.5, padding: 14, alignItems: "center", gap: 8, position: "relative" },
  syllableWord: { fontFamily: "Nunito_800ExtraBold", fontSize: 20 },
  syllablePartsRow: { flexDirection: "row", flexWrap: "wrap", gap: 4, justifyContent: "center" },
  syllablePart: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  syllablePartText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  clapsRow: { flexDirection: "row", gap: 6 },
  clapDot: { width: 10, height: 10, borderRadius: 5 },
  clapCount: { fontFamily: "Nunito_600SemiBold", fontSize: 12 },

  completeBanner: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 20, alignItems: "center", gap: 4 },
  completeText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18 },
  completeStars: { fontFamily: "Nunito_600SemiBold", color: "rgba(255,255,255,0.85)", fontSize: 14 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "flex-end" },
  modalSheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32, overflow: "hidden", maxHeight: "85%", minHeight: 400 },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 20, paddingBottom: 18 },
  modalHeaderLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  modalLetter: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 52, lineHeight: 60 },
  modalWordEmojiWrap: { width: 56, height: 56, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  modalWordEmoji: { fontSize: 34 },
  modalWord: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 22 },
  modalDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.85)", fontSize: 14, marginTop: 2 },
  modalHeaderRight: { gap: 10, alignItems: "center" },
  speakBigBtn: { alignItems: "center", justifyContent: "center", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 16, gap: 4 },
  speakBigLabel: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 12 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },

  examplesHeader: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 },
  examplesTitle: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  examplesScroll: { paddingHorizontal: 16 },
  examplesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, paddingBottom: 12, paddingTop: 4 },
  exampleChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 30, borderWidth: 2 },
  exampleChipEmoji: { fontSize: 20 },
  exampleWord: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  hearAllBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, margin: 16, marginTop: 4, borderRadius: 18, paddingVertical: 14 },
  hearAllText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 16 },
});
