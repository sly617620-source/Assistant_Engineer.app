import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { trpc } from "@/lib/trpc";

type Message = { id: string; role: "user" | "assistant"; content: string };

const SESSION_KEY = "muhandis.ai.anonymous-session";

function createGuestId() {
  return `guest_${Date.now()}_${Math.random().toString(36).slice(2, 14)}`;
}

export default function AiScreen() {
  const agentsQuery = trpc.ai.agents.useQuery();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<"engineering_assistant" | "project_reviewer" | "materials_advisor">("engineering_assistant");
  const [conversationId, setConversationId] = useState<number | undefined>();
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "assistant", content: "مرحبًا، أنا مساعدك الهندسي. اسألني عن فكرة تصميم، خطوة في البرنامج، أو اختيار مادة وسأجيبك بشكل تعليمي ومنظم." },
  ]);
  const [error, setError] = useState<string | null>(null);
  const sendMutation = trpc.ai.send.useMutation();

  useEffect(() => {
    AsyncStorage.getItem(SESSION_KEY).then((saved) => {
      const id = saved || createGuestId();
      setSessionId(id);
      if (!saved) void AsyncStorage.setItem(SESSION_KEY, id);
    });
  }, []);

  const activeAgent = useMemo(() => agentsQuery.data?.find((agent) => agent.id === selectedAgent), [agentsQuery.data, selectedAgent]);

  async function sendMessage() {
    const message = draft.trim();
    if (!message || !sessionId || sendMutation.isPending) return;
    setError(null);
    setDraft("");
    setMessages((current) => [...current, { id: `user_${Date.now()}`, role: "user", content: message }]);
    try {
      const result = await sendMutation.mutateAsync({
        conversationId,
        agentType: selectedAgent,
        message,
        anonymousSessionId: sessionId,
      });
      setConversationId(result.conversationId);
      setMessages((current) => [...current, { id: `assistant_${Date.now()}`, role: "assistant", content: result.answer }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "تعذر إرسال السؤال الآن.");
    }
  }

  return (
    <ScreenContainer>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <Text style={styles.eyebrow}>وكلاء الذكاء الاصطناعي</Text>
            <Text style={styles.title}>المساعد الهندسي</Text>
            <Text style={styles.subtitle}>إجابة عربية، سياق محفوظ، وتنبيه واضح عند الحاجة لمتخصص.</Text>
          </View>
          <View style={styles.headerIcon}><MaterialIcons name="auto-awesome" size={25} color="#FFD21F" /></View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.agentRow}>
          {(agentsQuery.data ?? []).map((agent) => (
            <Pressable key={agent.id} onPress={() => setSelectedAgent(agent.id)} style={[styles.agentChip, selectedAgent === agent.id && styles.agentChipSelected]}>
              <Text style={[styles.agentChipText, selectedAgent === agent.id && styles.agentChipTextSelected]}>{agent.nameAr}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <Text style={styles.agentDescription}>{activeAgent?.descriptionAr ?? "اختر وكيلًا للبدء."}</Text>

        <ScrollView style={styles.messages} contentContainerStyle={styles.messagesContent} showsVerticalScrollIndicator={false}>
          {messages.map((message) => (
            <View key={message.id} style={[styles.messageBubble, message.role === "user" ? styles.userBubble : styles.assistantBubble]}>
              <Text style={[styles.messageLabel, message.role === "user" ? styles.userLabel : styles.assistantLabel]}>{message.role === "user" ? "أنت" : activeAgent?.nameAr ?? "المساعد"}</Text>
              <Text style={[styles.messageText, message.role === "user" && styles.userMessageText]}>{message.content}</Text>
            </View>
          ))}
          {sendMutation.isPending ? <View style={styles.typing}><ActivityIndicator size="small" color="#E5A500" /><Text style={styles.typingText}>يجهّز الوكيل إجابته...</Text></View> : null}
          {error ? <View style={styles.errorBox}><MaterialIcons name="error-outline" size={17} color="#B24635" /><Text style={styles.errorText}>{error}</Text></View> : null}
        </ScrollView>

        <View style={styles.composer}>
          <Pressable accessibilityRole="button" accessibilityLabel="إرسال السؤال" onPress={sendMessage} style={({ pressed }) => [styles.sendButton, pressed && styles.pressed, (!draft.trim() || !sessionId || sendMutation.isPending) && styles.sendButtonDisabled]}>
            <MaterialIcons name="arrow-upward" size={21} color="#18344E" />
          </Pressable>
          <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={sendMessage} editable={!sendMutation.isPending} placeholder="اكتب سؤالك الهندسي هنا..." placeholderTextColor="#9AA8B2" multiline maxLength={4000} textAlign="right" style={styles.input} />
        </View>
        <Text style={styles.disclaimer}>الإجابة تعليمية وتقديرية وليست بديلًا عن الكود المحلي أو مراجعة مهندس مرخّص.</Text>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { backgroundColor: "#18344E", borderRadius: 22, padding: 18, flexDirection: "row-reverse", alignItems: "center", marginBottom: 13 },
  headerCopy: { flex: 1, alignItems: "flex-end" },
  eyebrow: { color: "#FFD21F", fontSize: 11, fontWeight: "800", textAlign: "right", marginBottom: 4 },
  title: { color: "#FFFFFF", fontSize: 23, fontWeight: "900", textAlign: "right" },
  subtitle: { color: "#C8D6DE", fontSize: 11, lineHeight: 17, textAlign: "right", marginTop: 5 },
  headerIcon: { width: 49, height: 49, borderRadius: 16, backgroundColor: "#294964", alignItems: "center", justifyContent: "center", marginLeft: 12 },
  agentRow: { flexDirection: "row-reverse", gap: 8, paddingBottom: 8 },
  agentChip: { borderWidth: 1, borderColor: "#DDE6EA", borderRadius: 12, backgroundColor: "#FFFFFF", paddingHorizontal: 13, paddingVertical: 9 },
  agentChipSelected: { borderColor: "#18344E", backgroundColor: "#18344E" },
  agentChipText: { color: "#627884", fontSize: 11, fontWeight: "800" },
  agentChipTextSelected: { color: "#FFFFFF" },
  agentDescription: { color: "#788896", fontSize: 11, textAlign: "right", lineHeight: 17, marginBottom: 9 },
  messages: { flex: 1 },
  messagesContent: { paddingVertical: 5, gap: 9 },
  messageBubble: { maxWidth: "88%", borderRadius: 17, padding: 13, borderWidth: 1 },
  assistantBubble: { alignSelf: "flex-end", backgroundColor: "#FFFFFF", borderColor: "#E2E9ED" },
  userBubble: { alignSelf: "flex-start", backgroundColor: "#18344E", borderColor: "#18344E" },
  messageLabel: { fontSize: 10, fontWeight: "900", textAlign: "right", marginBottom: 4 },
  assistantLabel: { color: "#E5A500" },
  userLabel: { color: "#FFD21F" },
  messageText: { color: "#304D62", fontSize: 12, lineHeight: 20, textAlign: "right" },
  userMessageText: { color: "#FFFFFF" },
  typing: { flexDirection: "row-reverse", alignItems: "center", gap: 7, alignSelf: "flex-end", padding: 8 },
  typingText: { color: "#8A9AA5", fontSize: 11 },
  errorBox: { flexDirection: "row-reverse", alignItems: "center", gap: 6, backgroundColor: "#FFF0ED", borderRadius: 12, padding: 10 },
  errorText: { color: "#B24635", fontSize: 11, textAlign: "right", flex: 1 },
  composer: { flexDirection: "row-reverse", alignItems: "flex-end", gap: 8, borderWidth: 1, borderColor: "#DCE5E9", borderRadius: 17, backgroundColor: "#FFFFFF", padding: 7, marginTop: 10 },
  input: { flex: 1, minHeight: 42, maxHeight: 110, color: "#18344E", fontSize: 12, paddingHorizontal: 8, paddingVertical: 9 },
  sendButton: { width: 42, height: 42, borderRadius: 13, backgroundColor: "#FFD21F", alignItems: "center", justifyContent: "center" },
  sendButtonDisabled: { opacity: 0.45 },
  pressed: { opacity: 0.75 },
  disclaimer: { color: "#8A9AA5", fontSize: 9, lineHeight: 14, textAlign: "right", marginTop: 7, marginBottom: 3 },
});
