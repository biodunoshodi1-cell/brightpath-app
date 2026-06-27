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

interface SocialTopic {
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

const SOCIAL_TOPICS: SocialTopic[] = [
  {
    id: "starting",
    title: "Starting a Conversation",
    icon: "message-circle",
    color: "#FF6B35",
    gradientColors: ["#FF6B35", "#E55520"],
    shortDesc: "How to say hello and begin talking to others",
    fullExplanation: "Starting a conversation can feel scary, but it gets easier with practice. Most people are pleased when someone friendly talks to them. You only need to say a few words to begin!",
    steps: [
      "Look for someone who seems friendly and not busy",
      "Walk near them — not too close, leave some space",
      "Make eye contact and smile if you feel comfortable",
      "Say hello and use their name if you know it",
      "Ask a simple question or make a comment about something nearby",
      "Listen carefully to what they say back",
      "Reply to what they said — keep the conversation going!",
      "If they do not want to talk, that is okay — try someone else",
    ],
    stepEmojis: ["👀", "🚶", "😊", "👋", "❓", "👂", "💬", "🤗"],
    examplePhrases: ["Hi! My name is...", "Can I join you?", "What are you doing?", "Do you want to play?", "I like your bag!", "What is your favourite game?"],
    tip: "The easiest conversation starter is a question or a compliment. Try: 'I like your...' or 'Can I ask you something?'",
  },
  {
    id: "turns",
    title: "Taking Turns",
    icon: "repeat",
    color: "#7C4DFF",
    gradientColors: ["#7C4DFF", "#5C35EE"],
    shortDesc: "Practice listening and waiting your turn patiently",
    fullExplanation: "Conversations are like a ball game — you throw, they catch, then they throw, and you catch. Taking turns in talking shows that you value the other person. It takes practice but feels great when it works!",
    steps: [
      "When someone is speaking, stop and really listen",
      "Look at them to show you are paying attention",
      "Do not plan your answer while they are still talking",
      "Wait for them to finish speaking fully",
      "When there is a pause, you can start speaking",
      "If you want to speak urgently, put up your hand",
      "Try not to interrupt — wait for your moment",
      "Remember: they need their turn just like you do",
    ],
    stepEmojis: ["👂", "👁️", "🧠", "⏳", "▶️", "✋", "🤫", "↔️"],
    examplePhrases: ["Can I say something?", "I heard you say...", "That is interesting! I also think...", "Go ahead, I am listening", "Thank you for listening to me", "My turn — here is what I think"],
    tip: "Good conversations go back and forth equally. If you notice you have been talking for a long time, ask the other person a question!",
  },
  {
    id: "sharing",
    title: "Sharing with Others",
    icon: "share-2",
    color: "#00C896",
    gradientColors: ["#00C896", "#00A87A"],
    shortDesc: "How to share toys, time and space with friends",
    fullExplanation: "Sharing can be difficult, especially with things we love. But sharing builds friendships and makes others feel included. We can share toys, time, ideas, and even food. It always works best when both people agree.",
    steps: [
      "Think about whether you are ready to share your item",
      "Remember: sharing is a choice, not a force",
      "Offer the item with a smile: 'Would you like a turn?'",
      "Set a time if it helps: 'You can have it for 5 minutes'",
      "While they use it, try to be patient and wait",
      "When their time is up, gently ask for it back",
      "Say 'thank you for sharing' when someone shares with you",
      "Remember how good it feels — you might do it again!",
    ],
    stepEmojis: ["🤔", "💝", "🤲", "⏱️", "😌", "🤝", "🙏", "😊"],
    examplePhrases: ["Would you like a turn?", "You can use it for a little while", "Can I have it back when you are done?", "Thank you for sharing with me", "Let us take turns", "We can both use it together"],
    tip: "Sharing feels much better when it is your own choice. Starting with less precious things first can help you practise!",
  },
  {
    id: "sorry",
    title: "Saying Sorry",
    icon: "heart",
    color: "#FF4560",
    gradientColors: ["#FF4560", "#DD2040"],
    shortDesc: "What to do when you make a mistake or hurt someone",
    fullExplanation: "Everyone makes mistakes — including grown-ups! What matters is what we do afterwards. Saying sorry means we understand we did something that hurt another person, and we want to make it better. A genuine sorry is one of the most powerful things you can say.",
    steps: [
      "Stop — take a breath and notice what happened",
      "Think about how the other person might be feeling",
      "Decide to make it right — that takes courage!",
      "Go to the person calmly and find a quiet moment",
      "Look at them and say: 'I am sorry for...'",
      "Name what you did wrong clearly",
      "Say: 'I will try not to do that again'",
      "Ask: 'Is there anything I can do to make it better?'",
      "Give them time to respond — do not rush them",
    ],
    stepEmojis: ["🛑", "🤔", "💪", "🚶", "👀", "🗣️", "🌱", "🙋", "⏳"],
    examplePhrases: ["I am sorry for what I did", "I should not have done that", "I did not mean to hurt you", "How can I make it better?", "I will try to do better", "I understand why you are upset"],
    tip: "A good apology has three parts: say sorry, say what you did, and say what you will do differently. That shows you really mean it.",
  },
  {
    id: "friends",
    title: "Making New Friends",
    icon: "users",
    color: "#0091EA",
    gradientColors: ["#0091EA", "#0070C0"],
    shortDesc: "Tips for meeting and connecting with new people",
    fullExplanation: "Making friends takes time, and that is completely normal. Friendships grow slowly from small moments — a smile, a shared activity, a kind word. The best friendships are built step by step. You do not need to be best friends right away!",
    steps: [
      "Look for people who enjoy similar things to you",
      "Smile and be open — friendly body language matters",
      "Start with small talk: ask what they are doing or thinking",
      "Share something about yourself when there is an opening",
      "Find a shared activity you can both do together",
      "Remember their name and use it when you speak to them",
      "Be kind, patient, and yourself — do not pretend",
      "Keep talking to them over several days — friendships grow slowly",
    ],
    stepEmojis: ["🔍", "😊", "💬", "🗣️", "🎮", "💡", "❤️", "🔄"],
    examplePhrases: ["Do you want to play together?", "What do you like doing?", "I like that too!", "Can I sit with you?", "Want to be friends?", "See you tomorrow!"],
    tip: "The best way to make a friend is to be one first. Showing kindness, interest, and care is the fastest way to build a real friendship.",
  },
  {
    id: "bodylanguage",
    title: "Body Language",
    icon: "activity",
    color: "#FFD600",
    gradientColors: ["#FFD600", "#F5A800"],
    shortDesc: "Reading how others feel by watching their body",
    fullExplanation: "People tell us a lot without using words! Body language — the way we hold our bodies, our faces, and our posture — gives us clues about how someone is feeling. Learning to read these clues helps us understand and connect with others better.",
    steps: [
      "Look at the person's face — are they smiling or frowning?",
      "Look at their eyes — do they look happy, worried, or tired?",
      "Look at their body — are they relaxed or are their arms crossed?",
      "Look at their posture — are they leaning in or turning away?",
      "Listen to their tone of voice — slow, fast, loud, or quiet?",
      "Put all these clues together to guess how they feel",
      "If unsure, gently ask: 'Are you okay?'",
      "Remember: your own body language speaks too!",
    ],
    stepEmojis: ["😊", "👀", "🤸", "↩️", "🎵", "🧩", "❓", "🪞"],
    examplePhrases: ["You look a bit sad — are you okay?", "You seem happy today!", "I can see you look worried", "Are you feeling alright?", "You look like you need some space", "I am here if you want to talk"],
    tip: "You do not have to make eye contact to read body language. Noticing posture, facial expressions, and movement are all ways to understand how someone feels.",
  },
  {
    id: "disagreement",
    title: "Handling Disagreements",
    icon: "shield",
    color: "#9C27B0",
    gradientColors: ["#9C27B0", "#7B1FA2"],
    shortDesc: "How to stay calm and solve problems with others",
    fullExplanation: "Disagreements happen to everyone. What matters is how we handle them. Staying calm, listening, and looking for solutions that work for both people is the key. It is okay to disagree — it is not okay to be unkind.",
    steps: [
      "When a disagreement starts, take a slow deep breath",
      "Stay calm — do not shout, hit, or walk away",
      "Let the other person explain their point of view",
      "Listen fully before responding — really hear them",
      "Explain your point of view calmly: 'I think...' or 'I feel...'",
      "Look for a compromise: what works for both of you?",
      "If too upset, ask for a short break and come back",
      "When solved, you may want to say sorry and move on",
    ],
    stepEmojis: ["🌬️", "😌", "👂", "🎧", "🗣️", "🤝", "⏸️", "💝"],
    examplePhrases: ["I understand what you mean, but I think...", "Can we find a solution that works for both of us?", "I need a moment to calm down", "Let us talk about this calmly", "I hear you. My view is...", "Can we agree to disagree on this?"],
    tip: "A disagreement is not a competition to win. The goal is to understand each other and find a way forward together.",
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

export default function SocialScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedTopic, setSelectedTopic] = useState<SocialTopic | null>(null);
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
        colors={["#FF6B35", "#E55520"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Pressable onPress={() => { Speech.stop(); router.back(); }} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#fff" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Social Skills</Text>
          <Text style={styles.headerSub}>Tap any topic to learn & listen</Text>
        </View>
        <View style={[styles.headerIcon, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
          <Feather name="users" size={20} color="#fff" />
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.introBanner}>
          <Text style={styles.introEmoji}>🤝</Text>
          <View style={styles.introText}>
            <Text style={[styles.introTitle, { color: "#1A1235" }]}>Social Skills</Text>
            <Text style={[styles.introDesc, { color: "#6B6B8A" }]}>
              Each card has a picture guide with every step — see it, hear it, learn it!
            </Text>
          </View>
        </View>

        {SOCIAL_TOPICS.map((topic) => (
          <TopicCard key={topic.id} topic={topic} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); setSelectedTopic(topic); }} />
        ))}
      </ScrollView>

      <Modal
        visible={selectedTopic !== null}
        animationType="slide"
        transparent
        onRequestClose={() => { Speech.stop(); setSelectedTopic(null); }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: colors.background }]}>
            {selectedTopic && (
              <>
                <LinearGradient
                  colors={selectedTopic.gradientColors}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.modalHeader}
                >
                  <View style={styles.modalHeaderRow}>
                    <View style={[styles.modalIconCircle, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                      <Feather name={selectedTopic.icon as any} size={30} color="#fff" />
                    </View>
                    <View style={styles.modalTitleBlock}>
                      <Text style={styles.modalTitle}>{selectedTopic.title}</Text>
                      <Text style={styles.modalSubtitle}>{selectedTopic.shortDesc}</Text>
                    </View>
                  </View>
                  <View style={styles.modalActions}>
                    <Pressable
                      onPress={() => speakSequentially([selectedTopic.fullExplanation, ...selectedTopic.steps])}
                      style={[styles.readAloudBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
                    >
                      <Feather name="volume-2" size={16} color="#fff" />
                      <Text style={styles.readAloudText}>Read Aloud</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => { Speech.stop(); setSelectedTopic(null); }}
                      style={[styles.closeBtn, { backgroundColor: "rgba(255,255,255,0.2)" }]}
                    >
                      <Feather name="x" size={20} color="#fff" />
                    </Pressable>
                  </View>
                </LinearGradient>

                <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                  <View style={[styles.explanationCard, { backgroundColor: selectedTopic.color + "10", borderColor: selectedTopic.color + "25" }]}>
                    <Text style={styles.explanationEmoji}>💡</Text>
                    <Text style={[styles.explanationText, { color: colors.text }]}>{selectedTopic.fullExplanation}</Text>
                  </View>

                  <Text style={[styles.sectionTitle, { color: colors.text }]}>📋  Step by Step — tap each to hear!</Text>
                  <View style={styles.stepsContainer}>
                    {selectedTopic.steps.map((step, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => { speakText(step); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                        activeOpacity={0.75}
                        style={[styles.stepRow, { borderColor: selectedTopic.color + "25" }]}
                      >
                        <View style={[styles.stepEmojiWrap, { backgroundColor: selectedTopic.color + "15" }]}>
                          <Text style={styles.stepEmoji}>{selectedTopic.stepEmojis[i] ?? "▶️"}</Text>
                        </View>
                        <View style={styles.stepContent}>
                          <Text style={[styles.stepNum, { color: selectedTopic.color }]}>Step {i + 1}</Text>
                          <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
                        </View>
                        <Feather name="volume-2" size={16} color={selectedTopic.color + "80"} />
                      </TouchableOpacity>
                    ))}
                  </View>

                  <Text style={[styles.sectionTitle, { color: colors.text }]}>💬  Phrases to Use — tap to hear!</Text>
                  <View style={styles.phrasesGrid}>
                    {selectedTopic.examplePhrases.map((phrase, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => handlePhrasePress(phrase)}
                        activeOpacity={0.78}
                        style={[
                          styles.phraseChip,
                          { backgroundColor: speakingPhrase === phrase ? selectedTopic.color : selectedTopic.color + "12", borderColor: selectedTopic.color },
                        ]}
                      >
                        <Feather name="volume-2" size={13} color={speakingPhrase === phrase ? "#fff" : selectedTopic.color} />
                        <Text style={[styles.phraseText, { color: speakingPhrase === phrase ? "#fff" : selectedTopic.color }]}>{phrase}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <View style={[styles.tipCard, { backgroundColor: "#FFF8E1", borderColor: "#FFD60050" }]}>
                    <Text style={styles.tipEmoji}>💡</Text>
                    <Text style={[styles.tipText, { color: "#5D4037" }]}>
                      <Text style={{ fontFamily: "Nunito_700Bold" }}>Tip: </Text>
                      {selectedTopic.tip}
                    </Text>
                  </View>

                  <Pressable
                    onPress={() => speakSequentially(selectedTopic.steps)}
                    style={[styles.hearAllBtn, { backgroundColor: selectedTopic.color }]}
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

function TopicCard({ topic, onPress }: { topic: SocialTopic; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.topicCard, { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}
    >
      <LinearGradient
        colors={topic.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.topicCardLeft}
      >
        <Text style={styles.topicCardEmoji}>{topic.stepEmojis[0]}</Text>
      </LinearGradient>
      <View style={styles.topicCardBody}>
        <Text style={styles.topicCardTitle}>{topic.title}</Text>
        <Text style={styles.topicCardDesc}>{topic.shortDesc}</Text>
        <View style={[styles.topicTag, { backgroundColor: topic.color + "14" }]}>
          <Text style={[styles.topicTagText, { color: topic.color }]}>{topic.steps.length} steps · see & hear guide inside</Text>
        </View>
      </View>
      <View style={[styles.arrowCircle, { backgroundColor: topic.color + "14" }]}>
        <Feather name="chevron-right" size={20} color={topic.color} />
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
  topicCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", borderRadius: 22, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.07, shadowRadius: 10, elevation: 3 },
  topicCardLeft: { width: 74, alignSelf: "stretch", alignItems: "center", justifyContent: "center" },
  topicCardEmoji: { fontSize: 34 },
  topicCardBody: { flex: 1, padding: 16, gap: 4 },
  topicCardTitle: { fontFamily: "Nunito_800ExtraBold", color: "#1A1235", fontSize: 16 },
  topicCardDesc: { fontFamily: "Nunito_400Regular", color: "#6B6B8A", fontSize: 13, lineHeight: 19 },
  topicTag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, alignSelf: "flex-start", marginTop: 4 },
  topicTagText: { fontFamily: "Nunito_600SemiBold", fontSize: 11 },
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
