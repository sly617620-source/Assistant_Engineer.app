import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Disclaimer } from "@/components/mvp-ui";
import { ScreenContainer } from "@/components/screen-container";
import { blocks } from "@/data/catalog";

export default function BlockDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const block = blocks.find((item) => item.id === id) ?? blocks[0];

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.topBar}><Pressable accessibilityRole="button" accessibilityLabel="العودة" onPress={() => router.back()} style={styles.backButton}><MaterialIcons name="arrow-forward" size={21} color="#18344E" /></Pressable><Text style={styles.topTitle}>تفاصيل المورد</Text><View style={styles.backButtonPlaceholder} /></View>
        <View style={[styles.preview, { backgroundColor: `${block.accent}18` }]}><MaterialIcons name="architecture" size={82} color={block.accent} /><View style={styles.previewLabel}><Text style={[styles.previewLabelText, { color: block.accent }]}>معاينة {block.views.join(" · ")}</Text></View></View>
        <View style={styles.headingRow}><View style={styles.programBadge}><Text style={styles.programText}>{block.program}</Text></View><View style={styles.headingCopy}><Text style={styles.title}>{block.nameAr}</Text><Text style={styles.english}>{block.nameEn}</Text></View></View>
        <Text style={styles.description}>{block.description}</Text>

        <View style={styles.infoGrid}><Info label="التصنيف" value={block.categoryAr} icon="category" /><Info label="الوحدة" value={block.unit} icon="straighten" /><Info label="المقاس" value={block.size} icon="aspect-ratio" /><Info label="نقطة الإدراج" value={block.insertionPoint} icon="my-location" /></View>

        <Text style={styles.sectionTitle}>حالات الرؤية</Text>
        <View style={styles.viewsRow}>{(["Plan", "Elevation", "Section"] as const).map((view) => <View key={view} style={[styles.viewItem, block.views.includes(view) && styles.viewItemActive]}><MaterialIcons name="visibility" size={16} color={block.views.includes(view) ? "#E5A500" : "#A6B2B9"} /><Text style={[styles.viewText, block.views.includes(view) && styles.viewTextActive]}>{view}</Text></View>)}</View>

        <View style={styles.licenseCard}><MaterialIcons name="verified-user" size={20} color="#3B829C" /><View style={styles.licenseCopy}><Text style={styles.licenseTitle}>الترخيص والتوافق</Text><Text style={styles.licenseText}>{block.license} · راجع الشروط قبل استخدام الملف في مشروع تجاري.</Text></View></View>
        <Disclaimer />
        <Pressable accessibilityRole="button" onPress={() => undefined} style={({ pressed }) => [styles.downloadButton, pressed && styles.pressed]}><MaterialIcons name="download" size={20} color="#18344E" /><Text style={styles.downloadText}>تنزيل نسخة تجريبية</Text></Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

function Info({ label, value, icon }: { label: string; value: string; icon: React.ComponentProps<typeof MaterialIcons>["name"] }) {
  return <View style={styles.infoItem}><MaterialIcons name={icon} size={18} color="#E5A500" /><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue} numberOfLines={2}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingBottom: 36 },
  topBar: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 17 },
  topTitle: { color: "#18344E", fontSize: 16, fontWeight: "900" },
  backButton: { width: 42, height: 42, borderRadius: 14, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#E6ECEF" },
  backButtonPlaceholder: { width: 42 },
  preview: { height: 220, borderRadius: 25, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#E6ECEF", position: "relative" },
  previewLabel: { position: "absolute", bottom: 14, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, backgroundColor: "#FFFFFF" },
  previewLabelText: { fontSize: 10, fontWeight: "900" },
  headingRow: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 11, marginTop: 19 },
  headingCopy: { flex: 1, alignItems: "flex-end" },
  title: { color: "#18344E", fontSize: 23, fontWeight: "900", textAlign: "right" },
  english: { color: "#8796A1", fontSize: 11, textAlign: "right", marginTop: 4 },
  programBadge: { backgroundColor: "#FFF4D1", paddingHorizontal: 9, paddingVertical: 6, borderRadius: 8, marginTop: 2 },
  programText: { color: "#A86E00", fontSize: 10, fontWeight: "900" },
  description: { color: "#607583", fontSize: 13, lineHeight: 22, textAlign: "right", marginTop: 14 },
  infoGrid: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 8, marginTop: 20 },
  infoItem: { width: "48%", backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, borderWidth: 1, borderColor: "#E6ECEF", alignItems: "flex-end" },
  infoLabel: { color: "#8A9AA5", fontSize: 10, marginTop: 8 },
  infoValue: { color: "#18344E", fontSize: 12, fontWeight: "800", textAlign: "right", marginTop: 3 },
  sectionTitle: { color: "#18344E", fontSize: 17, fontWeight: "900", textAlign: "right", marginTop: 23, marginBottom: 10 },
  viewsRow: { flexDirection: "row-reverse", gap: 7 },
  viewItem: { flex: 1, minHeight: 52, backgroundColor: "#FFFFFF", borderRadius: 13, alignItems: "center", justifyContent: "center", gap: 4, borderWidth: 1, borderColor: "#E6ECEF" },
  viewItemActive: { borderColor: "#F4D57A", backgroundColor: "#FFF9E9" },
  viewText: { color: "#A6B2B9", fontSize: 10, fontWeight: "800" },
  viewTextActive: { color: "#8A6B24" },
  licenseCard: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 9, backgroundColor: "#EEF8FA", borderRadius: 15, padding: 13, marginTop: 18 },
  licenseCopy: { flex: 1, alignItems: "flex-end" },
  licenseTitle: { color: "#2B6371", fontSize: 12, fontWeight: "900", textAlign: "right" },
  licenseText: { color: "#4B7883", fontSize: 11, lineHeight: 17, textAlign: "right", marginTop: 4 },
  downloadButton: { backgroundColor: "#FFD21F", borderRadius: 14, minHeight: 52, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 17 },
  downloadText: { color: "#18344E", fontSize: 14, fontWeight: "900" },
  pressed: { opacity: 0.75 },
});
