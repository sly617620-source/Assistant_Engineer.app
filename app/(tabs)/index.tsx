import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { BlockCard, BrandHeader, QuickAction, SectionHeading, TemplateCard } from "@/components/mvp-ui";
import { ScreenContainer } from "@/components/screen-container";
import { blocks, templates } from "@/data/catalog";

const profileImage = require("@/assets/branding/profile-default.png");

export default function HomeScreen() {
  return (
    <ScreenContainer safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <BrandHeader />

        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.heroEyebrow}>مساحتك الهندسية تبدأ هنا</Text>
            <Text style={styles.heroTitle}>فكّر، صمّم،{`\n`}وأنجز بثقة.</Text>
            <Text style={styles.heroDescription}>أدوات عربية عملية تختصر عليك البحث وتساعدك في خطواتك اليومية.</Text>
            <Pressable accessibilityRole="button" onPress={() => router.push("/library")} style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}>
              <Text style={styles.heroButtonText}>استكشف المكتبة</Text>
              <MaterialIcons name="arrow-back" size={18} color="#18344E" />
            </Pressable>
          </View>
          <View style={styles.heroBadge}>
            <Image accessibilityLabel="شعار مساعد المهندس" source={profileImage} style={styles.heroLogo} />
            <View style={styles.heroDot} />
          </View>
        </View>

        <View style={styles.statsRow}>
          <Stat value="200+" label="بلوك أساسي" />
          <Stat value="12" label="حاسبة تعليمية" />
          <Stat value="24/7" label="محتوى متاح" />
        </View>

        <SectionHeading title="ماذا تحتاج اليوم؟" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          <QuickAction icon="grid-view" label="المكتبة" caption="بلوكات وقوالب" color="#E5A500" onPress={() => router.push("/library")} />
          <QuickAction icon="calculate" label="الحاسبات" caption="نتائج سريعة" color="#3B829C" onPress={() => router.push("/calculators")} />
          <QuickAction icon="folder-open" label="مشاريعي" caption="قريبًا في MVP" color="#D66C39" onPress={() => undefined} />
          <QuickAction icon="auto-awesome" label="مساعد AI" caption="اسأل وكيلًا" color="#7953A6" onPress={() => router.push("/ai")} />
        </ScrollView>

        <SectionHeading title="موارد مقترحة" action="عرض الكل" onAction={() => router.push("/library")} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
          {blocks.slice(0, 4).map((block) => <BlockCard key={block.id} block={block} compact />)}
        </ScrollView>

        <SectionHeading title="قوالب جاهزة" action="المكتبة" onAction={() => router.push("/library")} />
        {templates.slice(0, 2).map((template) => <TemplateCard key={template.id} template={template} />)}

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}><MaterialIcons name="lightbulb" size={20} color="#F1A900" /></View>
          <View style={styles.tipCopy}>
            <Text style={styles.tipTitle}>نصيحة اليوم</Text>
            <Text style={styles.tipText}>سمِّ طبقاتك بوضوح من البداية؛ ستوفر وقتًا كبيرًا عند تجهيز اللوحات.</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return <View style={styles.stat}><Text style={styles.statValue}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingBottom: 32 },
  hero: { backgroundColor: "#18344E", borderRadius: 26, minHeight: 206, padding: 20, flexDirection: "row-reverse", overflow: "hidden", marginBottom: 14 },
  heroCopy: { flex: 1, alignItems: "flex-end", zIndex: 1 },
  heroEyebrow: { color: "#FFD21F", fontSize: 11, fontWeight: "800", textAlign: "right", marginBottom: 7 },
  heroTitle: { color: "#FFFFFF", fontSize: 25, fontWeight: "900", lineHeight: 31, textAlign: "right" },
  heroDescription: { color: "#C8D6DE", fontSize: 11, lineHeight: 18, textAlign: "right", maxWidth: 208, marginTop: 7 },
  heroButton: { alignSelf: "flex-end", backgroundColor: "#FFD21F", borderRadius: 12, paddingHorizontal: 13, minHeight: 38, flexDirection: "row-reverse", alignItems: "center", gap: 7, marginTop: 14 },
  heroButtonText: { color: "#18344E", fontSize: 12, fontWeight: "900" },
  heroBadge: { width: 92, alignItems: "center", justifyContent: "center", marginLeft: 10, position: "relative" },
  heroLogo: { width: 88, height: 88, borderRadius: 24, opacity: 0.95 },
  heroDot: { position: "absolute", top: 3, right: 2, width: 13, height: 13, borderRadius: 7, backgroundColor: "#FFD21F", borderWidth: 3, borderColor: "#18344E" },
  statsRow: { flexDirection: "row-reverse", justifyContent: "space-around", backgroundColor: "#FFFFFF", borderRadius: 18, paddingVertical: 14, marginBottom: 24, borderWidth: 1, borderColor: "#E9EEF2" },
  stat: { alignItems: "center", flex: 1, borderLeftWidth: 1, borderLeftColor: "#EDF1F3" },
  statValue: { color: "#18344E", fontSize: 17, fontWeight: "900" },
  statLabel: { color: "#8796A1", fontSize: 10, marginTop: 3 },
  horizontalList: { paddingBottom: 5, paddingRight: 1, marginBottom: 22 },
  tipCard: { backgroundColor: "#FFF9E9", borderRadius: 16, padding: 14, flexDirection: "row-reverse", alignItems: "center", gap: 10, borderWidth: 1, borderColor: "#F4E3B0", marginTop: 4 },
  tipIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" },
  tipCopy: { flex: 1, alignItems: "flex-end" },
  tipTitle: { color: "#765A17", fontSize: 13, fontWeight: "900", textAlign: "right" },
  tipText: { color: "#8C7337", fontSize: 11, lineHeight: 18, textAlign: "right", marginTop: 3 },
  pressed: { opacity: 0.8 },
});
