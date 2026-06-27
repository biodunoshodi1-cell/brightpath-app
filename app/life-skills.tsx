import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import * as Speech from "expo-speech";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "../hooks/useColors";

interface LifeSkill {
  id: string;
  title: string;
  icon: string;
  color: string;
  gradientColors: [string, string];
  shortDesc: string;
  fullExplanation: string;
  steps: string[];
  stepEmojis: string[];
  examplePhrases: string[];
  tip: string;
}

const LIFE_SKILLS: LifeSkill[] = [
  {
    id: "dressing",
    title: "Getting Dressed",
    icon: "user",
    color: "#00C896",
    gradientColors: ["#00C896", "#00A87A"],
    shortDesc: "Step-by-step guide to getting ready each day",
    fullExplanation: "Getting dressed is a skill that helps us feel ready for the day. Doing it in the same order every time makes it much easier. Over time it becomes automatic, like a superpower!",
    steps: [
      "The night before: lay out tomorrow's clothes",
      "Wake up and sit on the edge of your bed",
      "Put on underwear and socks first",
      "Put your shirt or top on over your head",
      "Put on your trousers, skirt, or shorts",
      "Put on your shoes — check left and right feet!",
      "Look in the mirror to check everything is on correctly",
      "Well done — you are ready for the day!",
    ],
    stepEmojis: ["🌙", "🛏️", "🩲", "👕", "👖", "👟", "🪞", "✅"],
    examplePhrases: ["I am getting dressed now", "I need help with my buttons", "My clothes are ready", "I am almost ready", "Can you help me with my zip?"],
    tip: "Laying out your clothes the night before makes mornings so much calmer. Try it tonight!",
  },
  {
    id: "teeth",
    title: "Brushing Teeth",
    icon: "smile",
    color: "#0091EA",
    gradientColors: ["#0091EA", "#0070C0"],
    shortDesc: "Keeping your smile bright, clean and healthy",
    fullExplanation: "Brushing your teeth twice a day — morning and before bed — keeps them strong and clean. It only takes two minutes and makes a big difference to your health and smile!",
    steps: [
      "Get your toothbrush from its holder",
      "Put a small pea-sized amount of toothpaste on it",
      "Wet the brush gently under the tap",
      "Brush the front teeth in small circles",
      "Brush the back teeth on both sides",
      "Brush gently along the gumline",
      "Brush your tongue gently once",
      "Spit the toothpaste out and rinse your mouth",
      "Rinse your toothbrush and put it away",
      "Smile at yourself — great job!",
    ],
    stepEmojis: ["🪥", "🧴", "💧", "😬", "🦷", "😊", "👅", "🚰", "🧹", "✨"],
    examplePhrases: ["I am going to brush my teeth", "I brushed my teeth already", "I need more toothpaste please", "My teeth feel clean now", "Two minutes is done!"],
    tip: "Use a timer or sing a song — brushing for 2 full minutes gives the best clean. Some toothbrushes play music!",
  },
  {
    id: "hands",
    title: "Washing Hands",
    icon: "droplet",
    color: "#7C4DFF",
    gradientColors: ["#7C4DFF", "#5C35EE"],
    shortDesc: "Stay clean and healthy — germs do not stand a chance",
    fullExplanation: "Washing our hands removes germs that we cannot see. We should wash them before eating, after the toilet, after playing outside, and after sneezing. Clean hands keep us and others healthy!",
    steps: [
      "Turn on the tap to comfortably warm water",
      "Wet both hands under the tap",
      "Put soap on your hands — pump or bar",
      "Rub your palms together to make bubbles",
      "Scrub between your fingers and under your nails",
      "Rub the backs of both hands",
      "Keep rubbing for 20 seconds — sing Happy Birthday twice!",
      "Rinse all the soap off under the tap",
      "Turn off the tap",
      "Dry your hands with a clean towel",
    ],
    stepEmojis: ["🚰", "💧", "🧼", "👐", "🖐️", "🤲", "⏱️", "💧", "🔴", "🧻"],
    examplePhrases: ["I need to wash my hands", "I washed my hands before eating", "The soap is finished", "My hands are clean now", "Can I have a towel please?"],
    tip: "Washing hands is the single most effective thing we can do to stop germs spreading. 20 seconds is the magic number!",
  },
  {
    id: "snack",
    title: "Making a Snack",
    icon: "coffee",
    color: "#FF6B35",
    gradientColors: ["#FF6B35", "#E55520"],
    shortDesc: "Simple, healthy snacks you can make yourself",
    fullExplanation: "Being able to make your own snack is a brilliant skill. It helps you feel independent and proud. Always start by asking a grown-up if it is okay, and always wash your hands first!",
    steps: [
      "Ask a grown-up if it is okay to make a snack",
      "Wash your hands thoroughly first",
      "Choose your snack — fruit, crackers, or bread",
      "Get a plate and any tools you need safely",
      "Prepare your snack step by step",
      "If using a knife, ask for help or use a safe children's knife",
      "Put your snack on the plate",
      "Carry it carefully to where you will eat",
      "Sit down and enjoy your snack",
      "Clear up — put wrappers in the bin and plate in the sink",
    ],
    stepEmojis: ["🙋", "🧼", "🍎", "🍽️", "👨‍🍳", "🔪", "🫙", "🚶", "🪑", "🗑️"],
    examplePhrases: ["Can I make a snack please?", "I would like an apple", "I need help cutting please", "I made my own snack!", "I am putting my plate away"],
    tip: "Great snacks for independence: banana, apple slices, crackers with cheese, carrot sticks, or a bowl of cereal. Simple and tasty!",
  },
  {
    id: "room",
    title: "Tidying My Room",
    icon: "home",
    color: "#FFD600",
    gradientColors: ["#FFD600", "#F5A800"],
    shortDesc: "How to keep your space neat and feel calm",
    fullExplanation: "A tidy room helps us feel calm and helps our brains work better. Tidying up can feel like a big job, so we break it into small steps. Doing a little bit each day makes it much easier!",
    steps: [
      "Pick up any clothes from the floor",
      "Put toys back in their correct boxes or places",
      "Collect any rubbish and put it in the bin",
      "Put books and papers in their correct place",
      "Make your bed — straighten the duvet and pillows",
      "Put anything on your desk or shelves neatly",
      "Take any cups or plates to the kitchen",
      "Do a final check — does the room look tidy?",
    ],
    stepEmojis: ["👕", "🧸", "🗑️", "📚", "🛏️", "🗂️", "☕", "👀"],
    examplePhrases: ["I am tidying my room", "My toys are put away", "My room is clean now", "Can you help me tidy please?", "I need more time to finish"],
    tip: "Put on your favourite music while you tidy! It makes the time go faster and can even make it fun.",
  },
  {
    id: "help",
    title: "Asking for Help",
    icon: "help-circle",
    color: "#FF4560",
    gradientColors: ["#FF4560", "#DD2040"],
    shortDesc: "When and how to ask a grown-up for help",
    fullExplanation: "Asking for help is a sign of strength, not weakness. Everyone needs help sometimes — even adults! Knowing when to ask and how to ask clearly is a very important life skill.",
    steps: [
      "Notice when something feels too hard or overwhelming",
      "Decide you need help — that is brave!",
      "Find a trusted adult: parent, teacher, or carer",
      "Wait for a good moment — not when they are very busy",
      "Say: 'Excuse me, can you help me please?'",
      "Explain what you need help with clearly",
      "Be patient while they help you",
      "Say thank you when they have helped you",
    ],
    stepEmojis: ["🤔", "💪", "👨‍👩‍👧", "⏳", "🗣️", "📢", "🧘", "🙏"],
    examplePhrases: ["Excuse me, can you help me please?", "I need help with this", "I do not understand this part", "Thank you for helping me", "I am finding this difficult"],
    tip: "There is never anything wrong with asking for help. The bravest thing you can do is say 'I need help' when you do!",
  },
  {
    id: "road",
    title: "Crossing the Road",
    icon: "navigation",
    color: "#E91E8C",
    gradientColors: ["#E91E8C", "#C2185B"],
    shortDesc: "Staying safe when going out — the Green Cross Code",
    fullExplanation: "Road safety is one of the most important life skills to learn. Always cross with a grown-up until you are ready to cross alone. The Green Cross Code keeps us safe every time.",
    steps: [
      "Find a safe place to cross — zebra crossing or traffic lights",
      "Stop at the edge of the pavement — never step onto the road yet",
      "Look RIGHT for traffic",
      "Look LEFT for traffic",
      "Look RIGHT again to double check",
      "Listen carefully — can you hear any cars?",
      "Only cross when it is completely clear in both directions",
      "Walk quickly and directly across — keep looking",
      "When safely across, well done!",
    ],
    stepEmojis: ["🦺", "🛑", "👀", "👁️", "👀", "👂", "✅", "🚶", "🎉"],
    examplePhrases: ["Let us find a safe crossing", "I will look both ways first", "Is it safe to cross now?", "We should wait for the green man", "I need to hold your hand to cross"],
    tip: "Always hold a grown-up's hand when crossing. Even when using a safe crossing, always look and listen before stepping off the kerb.",
  },
];

async function speakSequentially(texts: string[]) {
  Speech.stop();
  for (let i = 0; i < texts.length; i++) {
    await new Promise<void>((resolve) => {
      Speech.speak(texts[i]!, { rate: 0.68, pitch: 1.0, onDone: resolve, onStopped: resolve, onError: resolve });
    });
    if (i < texts.length - 1) await new Promise((r) => setTimeout(r, 750));
  }
}

function speakText(text: string) {
  Speech.stop();
  Speech.speak(text, { rate: 0.72, pitch: 1.0 });
}

export default function LifeSkillsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedSkill, setSelectedSkill] = useState<LifeSkill | null>(null);
  const [speakingPhrase, setSpeakingPhrase] = useState<string | null>(null);

  const handlePhrasePress = (phrase: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSpeakingPhrase(phrase);
    speakText(phrase);
    setTimeout(() => setSpeakingPhrase(null), 2500);
  };

  return (
    <View style={[styles.root, { backgroundColor: "#F4F2FF" }]}>
      <LinearGradient
        colors={["#00C896", "#00A87A"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Pressable onPress={() => { Speech.stop(); router.back(); }} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Life Skills</Text>
          <Text style={styles.headerSub}>Tap any skill to learn step by step</Text>
        </View>
        <View style={[styles.headerIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
          <Feather name="home" size={20} color="#fff" />
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introBanner}>
          <Text style={styles.introEmoji}>🏆</Text>
          <View style={styles.introText}>
            <Text style={[styles.introTitle, { color: "#1A1235" }]}>Everyday Life Skills</Text>
            <Text style={[styles.introDesc, { color: "#6B6B8A" }]}>
              Each skill has a visual guide — see the picture, hear the step, practise together!
            </Text>
          </View>
        </View>

        {LIFE_SKILLS.map((skill) => (
          <SkillCard key={skill.id} skill={skill} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setSelectedSkill(skill); }} />
        ))}
      </ScrollView>

      <Modal
        visible={selectedSkill !== null}
        animationType="slide"
        transparent
        onRequestClose={() => { Speech.stop(); setSelectedSkill(null); }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: colors.background }]}>
            {selectedSkill && (
              <>
                <LinearGradient
                  colors={selectedSkill.gradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalHeader}
                >
                  <View style={styles.modalHeaderRow}>
                    <View style={[styles.modalIconCircle, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                      <Feather name={selectedSkill.icon as any} size={30} color="#fff" />
                    </View>
                    <View style={styles.modalTitleBlock}>
                      <Text style={styles.modalTitle}>{selectedSkill.title}</Text>
                      <Text style={styles.modalSubtitle}>{selectedSkill.shortDesc}</Text>
                    </View>
                  </View>
                  <View style={styles.modalActions}>
                    <Pressable
                      onPress={() => speakSequentially([selectedSkill.fullExplanation, ...selectedSkill.steps])}
                      style={[styles.readAloudBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
                    >
                      <Feather name="volume-2" size={16} color="#fff" />
                      <Text style={styles.readAloudText}>Read Aloud</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => { Speech.stop(); setSelectedSkill(null); }}
                      style={[styles.closeBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
                    >
                      <Feather name="x" size={20} color="#fff" />
                    </Pressable>
                  </View>
                </LinearGradient>

                <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                  {/* Explanation */}
                  <View style={[styles.explanationCard, { backgroundColor: selectedSkill.color + "10", borderColor: selectedSkill.color + "25" }]}>
                    <Text style={styles.explanationEmoji}>💡</Text>
                    <Text style={[styles.explanationText, { color: colors.text }]}>{selectedSkill.fullExplanation}</Text>
                  </View>

                  {/* Steps with visuals */}
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>📋  Step by Step — tap each to hear!</Text>
                  <View style={styles.stepsContainer}>
                    {selectedSkill.steps.map((step, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => { speakText(step); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                        activeOpacity={0.75}
                        style={[styles.stepRow, { borderColor: selectedSkill.color + "25" }]}
                      >
                        <View style={[styles.stepEmojiWrap, { backgroundColor: selectedSkill.color + "15" }]}>
                          <Text style={styles.stepEmoji}>{selectedSkill.stepEmojis[i] ?? "▶️"}</Text>
                        </View>
                        <View style={styles.stepContent}>
                          <Text style={[styles.stepNum, { color: selectedSkill.color }]}>Step {i + 1}</Text>
                          <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
                        </View>
                        <Feather name="volume-2" size={16} color={selectedSkill.color + "80"} />
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Phrases */}
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>💬  Things You Can Say — tap to hear!</Text>
                  <View style={styles.phrasesGrid}>
                    {selectedSkill.examplePhrases.map((phrase, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => handlePhrasePress(phrase)}
                        activeOpacity={0.78}
                        style={[
                          styles.phraseChip,
                          { backgroundColor: speakingPhrase === phrase ? selectedSkill.color : selectedSkill.color + "12", borderColor: selectedSkill.color },
                        ]}
                      >
                        <Feather name="volume-2" size={13} color={speakingPhrase === phrase ? "#fff" : selectedSkill.color} />
                        <Text style={[styles.phraseText, { color: speakingPhrase === phrase ? "#fff" : selectedSkill.color }]}>{phrase}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Tip */}
                  <View style={[styles.tipCard, { backgroundColor: "#FFF8E1", borderColor: "#FFD60050" }]}>
                    <Text style={styles.tipEmoji}>💡</Text>
                    <Text style={[styles.tipText, { color: "#5D4037" }]}>
                      <Text style={{ fontFamily: "Nunito_700Bold" }}>Helpful Tip: </Text>
                      {selectedSkill.tip}
                    </Text>
                  </View>

                  <Pressable
                    onPress={() => speakSequentially(selectedSkill.steps)}
                    style={[styles.hearAllBtn, { backgroundColor: selectedSkill.color }]}
                  >
                    <Feather name="play-circle" size={20} color="#fff" />
                    <Text style={styles.hearAllText}>Read All Steps Aloud</Text>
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

function SkillCard({ skill, onPress }: { skill: LifeSkill; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.skillCard,
        { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <LinearGradient
        colors={skill.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.skillCardLeft}
      >
        <Text style={styles.skillCardEmoji}>{skill.stepEmojis[0]}</Text>
      </LinearGradient>
      <View style={styles.skillCardBody}>
        <Text style={styles.skillCardTitle}>{skill.title}</Text>
        <Text style={styles.skillCardDesc}>{skill.shortDesc}</Text>
        <View style={[styles.skillTag, { backgroundColor: skill.color + "14" }]}>
          <Text style={[styles.skillTagText, { color: skill.color }]}>{skill.steps.length} steps with pictures inside</Text>
        </View>
      </View>
      <View style={[styles.arrowCircle, { backgroundColor: skill.color + "14" }]}>
        <Feather name="chevron-right" size={20} color={skill.color} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 18, gap: 12 },
  backBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 22 },
  headerSub: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.82)", fontSize: 13, marginTop: 2 },
  headerIcon: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },

  content: { paddingHorizontal: 18, paddingTop: 20, gap: 12 },

  introBanner: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#fff", borderRadius: 20, padding: 18, shadowColor: "#7C4DFF", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3, marginBottom: 4 },
  introEmoji: { fontSize: 40 },
  introText: { flex: 1, gap: 3 },
  introTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 17 },
  introDesc: { fontFamily: "Nunito_400Regular", fontSize: 13, lineHeight: 19 },

  skillCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 22, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3 },
  skillCardLeft: { width: 74, alignSelf: "stretch", alignItems: "center", justifyContent: "center" },
  skillCardEmoji: { fontSize: 34 },
  skillCardBody: { flex: 1, padding: 16, gap: 4 },
  skillCardTitle: { fontFamily: "Nunito_800ExtraBold", color: "#1A1235", fontSize: 16 },
  skillCardDesc: { fontFamily: "Nunito_400Regular", color: "#6B6B8A", fontSize: 13, lineHeight: 19 },
  skillTag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, alignSelf: "flex-start", marginTop: 4 },
  skillTagText: { fontFamily: "Nunito_600SemiBold", fontSize: 11 },
  arrowCircle: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", marginRight: 14 },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalSheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32, maxHeight: "92%", overflow: "hidden" },
  modalHeader: { padding: 22, gap: 14 },
  modalHeaderRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  modalIconCircle: { width: 58, height: 58, borderRadius: 29, alignItems: "center", justifyContent: "center" },
  modalTitleBlock: { flex: 1 },
  modalTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 22 },
  modalSubtitle: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.85)", fontSize: 13, marginTop: 3 },
  modalActions: { flexDirection: "row", gap: 10, alignItems: "center" },
  readAloudBtn: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  readAloudText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 13 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },

  modalBody: { paddingHorizontal: 18 },
  explanationCard: { flexDirection: "row", gap: 12, padding: 16, borderRadius: 18, borderWidth: 1.5, marginVertical: 14, alignItems: "flex-start" },
  explanationEmoji: { fontSize: 22 },
  explanationText: { fontFamily: "Nunito_400Regular", fontSize: 15, lineHeight: 24, flex: 1 },
  sectionTitle: { fontFamily: "Nunito_700Bold", fontSize: 16, marginTop: 6, marginBottom: 10 },

  stepsContainer: { gap: 8, marginBottom: 16 },
  stepRow: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 18, borderWidth: 1.5, backgroundColor: "#fff", padding: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  stepEmojiWrap: { width: 60, height: 60, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  stepEmoji: { fontSize: 34 },
  stepContent: { flex: 1, gap: 1 },
  stepNum: { fontFamily: "Nunito_700Bold", fontSize: 11, letterSpacing: 0.5 },
  stepText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, lineHeight: 20 },

  phrasesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  phraseChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 26, borderWidth: 2 },
  phraseText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  tipCard: { flexDirection: "row", gap: 12, padding: 16, borderRadius: 18, borderWidth: 1.5, marginBottom: 16, alignItems: "flex-start" },
  tipEmoji: { fontSize: 22 },
  tipText: { fontFamily: "Nunito_400Regular", fontSize: 14, lineHeight: 22, flex: 1 },
  hearAllBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 32, borderRadius: 18, paddingVertical: 16 },
  hearAllText: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 16 },
});
