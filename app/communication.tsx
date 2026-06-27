import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { COMMUNICATION_TOPICS, CommunicationTopic } from "../constants/data";
import { useColors } from "../hooks/useColors";

function speakText(text: string) {
  Speech.stop();
  Speech.speak(text, { rate: 0.72, pitch: 1.0 });
}

async function speakSequentially(texts: string[]) {
  Speech.stop();
  for (let i = 0; i < texts.length; i++) {
    await new Promise<void>((resolve) => {
      Speech.speak(texts[i]!, { rate: 0.68, pitch: 1.0, onDone: resolve, onStopped: resolve, onError: resolve });
    });
    if (i < texts.length - 1) await new Promise((r) => setTimeout(r, 800));
  }
}

export default function CommunicationScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedTopic, setSelectedTopic] = useState<CommunicationTopic | null>(null);
  const [speakingPhrase, setSpeakingPhrase] = useState<string | null>(null);

  const handleTopicPress = (topic: CommunicationTopic) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedTopic(topic);
  };

  const handlePhrasePress = (phrase: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSpeakingPhrase(phrase);
    speakText(phrase);
    setTimeout(() => setSpeakingPhrase(null), 2000);
  };

  const handleReadAloud = (topic: CommunicationTopic) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const fullText = `${topic.title}. ${topic.fullExplanation}. Steps: ${topic.steps.join(". ")}. Example phrases: ${topic.examplePhrases.join(". ")}.`;
    speakText(fullText);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Pressable
          onPress={() => { Speech.stop(); router.back(); }}
          style={[styles.backBtn, { backgroundColor: "#0091EA20" }]}
        >
          <Feather name="arrow-left" size={22} color="#0091EA" />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Communication</Text>
          <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>Tap any skill to learn & listen</Text>
        </View>
        <View style={[styles.headerBadge, { backgroundColor: "#0091EA" }]}>
          <Feather name="message-circle" size={20} color="#fff" />
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 30 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro Banner */}
        <View style={[styles.introBanner, { backgroundColor: "#0091EA" }]}>
          <View style={styles.introLeft}>
            <Text style={styles.introEmoji}>💬</Text>
          </View>
          <View style={styles.introRight}>
            <Text style={styles.introTitle}>Communication Skills</Text>
            <Text style={styles.introDesc}>
              Learn how to express yourself, ask for help, and connect with others. Tap any card to get started!
            </Text>
          </View>
        </View>

        {/* Topic Cards */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>Choose a skill to explore</Text>
        {COMMUNICATION_TOPICS.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            onPress={() => handleTopicPress(topic)}
          />
        ))}
      </ScrollView>

      {/* Detail Modal */}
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
                {/* Modal Header */}
                <View style={[styles.modalHeader, { backgroundColor: selectedTopic.color }]}>
                  <View style={styles.modalHeaderRow}>
                    <View style={[styles.modalIconCircle, { backgroundColor: "rgba(255,255,255,0.25)" }]}>
                      <Feather name={selectedTopic.icon as any} size={30} color="#fff" />
                    </View>
                    <View style={styles.modalTitleBlock}>
                      <Text style={styles.modalTitle}>{selectedTopic.title}</Text>
                      <Text style={styles.modalSubtitle}>{selectedTopic.shortDesc}</Text>
                    </View>
                  </View>
                  <View style={styles.modalHeaderActions}>
                    <Pressable
                      onPress={() => handleReadAloud(selectedTopic)}
                      style={[styles.readAloudBtn, { backgroundColor: "rgba(255,255,255,0.25)" }]}
                    >
                      <Feather name="volume-2" size={18} color="#fff" />
                      <Text style={styles.readAloudText}>Read Aloud</Text>
                    </Pressable>
                    <Pressable
                      onPress={() => { Speech.stop(); setSelectedTopic(null); }}
                      style={[styles.closeBtn, { backgroundColor: "rgba(255,255,255,0.25)" }]}
                    >
                      <Feather name="x" size={20} color="#fff" />
                    </Pressable>
                  </View>
                </View>

                <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
                  {/* Explanation */}
                  <View style={[styles.explanationCard, { backgroundColor: selectedTopic.color + "12", borderColor: selectedTopic.color + "30" }]}>
                    <Feather name="info" size={18} color={selectedTopic.color} />
                    <Text style={[styles.explanationText, { color: colors.text }]}>
                      {selectedTopic.fullExplanation}
                    </Text>
                  </View>

                  {/* Steps */}
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    📋  Step by Step — tap each to hear!
                  </Text>
                  <View style={styles.stepsContainer}>
                    {selectedTopic.steps.map((step, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => { speakText(step); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                        activeOpacity={0.75}
                        style={[styles.stepRow, { borderColor: selectedTopic.color + "25" }]}
                      >
                        <View style={[styles.stepEmojiWrap, { backgroundColor: selectedTopic.color + "15" }]}>
                          <Text style={styles.stepEmoji}>{(selectedTopic.stepEmojis ?? [])[i] ?? "▶️"}</Text>
                        </View>
                        <View style={styles.stepContent}>
                          <Text style={[styles.stepNum, { color: selectedTopic.color }]}>Step {i + 1}</Text>
                          <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
                        </View>
                        <Feather name="volume-2" size={16} color={selectedTopic.color + "80"} />
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Example Phrases */}
                  <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    💬  Phrases you can use — tap to hear!
                  </Text>
                  <View style={styles.phrasesGrid}>
                    {selectedTopic.examplePhrases.map((phrase, i) => (
                      <TouchableOpacity
                        key={i}
                        onPress={() => handlePhrasePress(phrase)}
                        activeOpacity={0.78}
                        style={[
                          styles.phraseChip,
                          {
                            backgroundColor: speakingPhrase === phrase ? selectedTopic.color : selectedTopic.color + "15",
                            borderColor: selectedTopic.color,
                          },
                        ]}
                      >
                        <Feather
                          name="volume-2"
                          size={14}
                          color={speakingPhrase === phrase ? "#fff" : selectedTopic.color}
                        />
                        <Text
                          style={[
                            styles.phraseText,
                            { color: speakingPhrase === phrase ? "#fff" : selectedTopic.color },
                          ]}
                        >
                          {phrase}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  {/* Tip */}
                  <View style={[styles.tipCard, { backgroundColor: "#FFD60020", borderColor: "#FFD60060" }]}>
                    <Text style={styles.tipEmoji}>💡</Text>
                    <Text style={[styles.tipText, { color: colors.text }]}>
                      <Text style={{ fontFamily: "Nunito_700Bold" }}>Tip: </Text>
                      {selectedTopic.tip}
                    </Text>
                  </View>

                  {/* Hear All Phrases */}
                  <Pressable
                    onPress={() => speakSequentially(selectedTopic.examplePhrases)}
                    style={[styles.hearAllBtn, { backgroundColor: selectedTopic.color }]}
                  >
                    <Feather name="play-circle" size={20} color="#fff" />
                    <Text style={styles.hearAllText}>Hear All Phrases</Text>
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

function TopicCard({ topic, onPress }: { topic: CommunicationTopic; onPress: () => void }) {
  const colors = useColors();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.topicCard,
        {
          backgroundColor: colors.card,
          borderColor: topic.color + "40",
          opacity: pressed ? 0.88 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={[styles.topicIconBg, { backgroundColor: topic.color }]}>
        <Feather name={topic.icon as any} size={26} color="#fff" />
      </View>
      <View style={styles.topicInfo}>
        <Text style={[styles.topicTitle, { color: colors.text }]}>{topic.title}</Text>
        <Text style={[styles.topicDesc, { color: colors.mutedForeground }]}>{topic.shortDesc}</Text>
        <View style={[styles.learnTag, { backgroundColor: topic.color + "18" }]}>
          <Text style={[styles.learnTagText, { color: topic.color }]}>Tap to learn + hear</Text>
        </View>
      </View>
      <View style={[styles.arrowCircle, { backgroundColor: topic.color + "20" }]}>
        <Feather name="chevron-right" size={20} color={topic.color} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20, paddingBottom: 14, gap: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 22 },
  headerSub: { fontFamily: "Nunito_400Regular", fontSize: 13, marginTop: 1 },
  headerBadge: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },

  content: { paddingHorizontal: 18, gap: 10, paddingTop: 4 },
  sectionLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 13, paddingVertical: 4 },

  introBanner: { borderRadius: 24, padding: 20, flexDirection: "row", gap: 16, alignItems: "center", marginBottom: 4 },
  introLeft: { width: 52, height: 52, alignItems: "center", justifyContent: "center" },
  introEmoji: { fontSize: 40 },
  introRight: { flex: 1 },
  introTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 18 },
  introDesc: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.9)", fontSize: 13, marginTop: 4, lineHeight: 20 },

  topicCard: { flexDirection: "row", alignItems: "center", gap: 14, borderRadius: 22, borderWidth: 2, padding: 16 },
  topicIconBg: { width: 54, height: 54, borderRadius: 27, alignItems: "center", justifyContent: "center" },
  topicInfo: { flex: 1, gap: 3 },
  topicTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16 },
  topicDesc: { fontFamily: "Nunito_400Regular", fontSize: 13 },
  learnTag: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10, alignSelf: "flex-start", marginTop: 4 },
  learnTagText: { fontFamily: "Nunito_600SemiBold", fontSize: 11 },
  arrowCircle: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalSheet: { borderTopLeftRadius: 32, borderTopRightRadius: 32, maxHeight: "92%", overflow: "hidden" },
  modalHeader: { padding: 20, gap: 12 },
  modalHeaderRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  modalIconCircle: { width: 60, height: 60, borderRadius: 30, alignItems: "center", justifyContent: "center" },
  modalTitleBlock: { flex: 1 },
  modalTitle: { fontFamily: "Nunito_800ExtraBold", color: "#fff", fontSize: 24 },
  modalSubtitle: { fontFamily: "Nunito_400Regular", color: "rgba(255,255,255,0.88)", fontSize: 14, marginTop: 3 },
  modalHeaderActions: { flexDirection: "row", gap: 10, alignItems: "center" },
  readAloudBtn: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 16 },
  readAloudText: { fontFamily: "Nunito_700Bold", color: "#fff", fontSize: 14 },
  closeBtn: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },

  modalBody: { paddingHorizontal: 18 },

  explanationCard: { flexDirection: "row", gap: 12, padding: 16, borderRadius: 18, borderWidth: 1.5, marginVertical: 14, alignItems: "flex-start" },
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
