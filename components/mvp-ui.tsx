import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";

import type { Block, Template } from "@/data/catalog";

const logo = require("@/assets/images/icon.png");

export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <Text style={styles.eyebrow}>مساعد المهندس</Text>
        <Text style={[styles.title, compact && styles.titleCompact]}>أنجزها بخطوة</Text>
      </View>
      <Image accessibilityLabel="شعار مساعد المهندس" source={logo} style={styles.logo} />
    </View>
  );
}

export function SectionHeading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.headingMark} />
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && onAction ? (
        <Pressable accessibilityRole="button" onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function QuickAction({ icon, label, caption, color, onPress }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; label: string; caption: string; color: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.quickAction, pressed && styles.pressed]}>
      <View style={[styles.quickIcon, { backgroundColor: `${color}20` }]}>
        <MaterialIcons name={icon} size={22} color={color} />
      </View>
      <Text style={styles.quickLabel}>{label}</Text>
      <Text style={styles.quickCaption}>{caption}</Text>
    </Pressable>
  );
}

export function BlockCard({ block, compact = false }: { block: Block; compact?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`فتح تفاصيل ${block.nameAr}`}
      onPress={() => router.push({ pathname: "/block/[id]", params: { id: block.id } })}
      style={({ pressed }) => [styles.blockCard, compact && styles.blockCardCompact, pressed && styles.pressed]}
    >
      <View style={[styles.blockVisual, { backgroundColor: `${block.accent}18` }]}>
        <MaterialIcons name="architecture" size={28} color={block.accent} />
        <Text style={[styles.viewBadge, { color: block.accent }]}>{block.views[0]}</Text>
      </View>
      <View style={styles.blockBody}>
        <View style={styles.rowBetween}>
          <Text style={styles.blockName} numberOfLines={1}>{block.nameAr}</Text>
          <Text style={styles.program}>{block.program}</Text>
        </View>
        <Text style={styles.blockMeta}>{block.categoryAr} · {block.size}</Text>
        <View style={styles.tagRow}>
          {block.tags.slice(0, 2).map((tag) => <Text key={tag} style={styles.tag}>{tag}</Text>)}
        </View>
      </View>
      <MaterialIcons name="chevron-left" size={20} color="#9CA8B4" />
    </Pressable>
  );
}

export function TemplateCard({ template }: { template: Template }) {
  return (
    <View style={styles.templateCard}>
      <View style={styles.templateTop}>
        <View style={styles.formatBadge}><Text style={styles.formatText}>{template.format}</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={styles.templateName}>{template.nameAr}</Text>
          <Text style={styles.blockMeta}>{template.category} · مقياس {template.scale}</Text>
        </View>
        <MaterialIcons name="description" size={22} color="#F1A900" />
      </View>
      <Text style={styles.templateDescription}>{template.description}</Text>
      <Pressable accessibilityRole="button" style={styles.outlineButton} onPress={() => undefined}>
        <Text style={styles.outlineButtonText}>معاينة القالب</Text>
        <MaterialIcons name="visibility" size={16} color="#18344E" />
      </Pressable>
    </View>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}><MaterialIcons name="search-off" size={28} color="#F1A900" /></View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDescription}>{description}</Text>
    </View>
  );
}

export function Disclaimer() {
  return (
    <View style={styles.disclaimer}>
      <MaterialIcons name="info-outline" size={18} color="#8A5E00" />
      <Text style={styles.disclaimerText}>النتائج تعليمية وتقديرية، وليست بديلًا عن مراجعة مهندس معتمد أو متطلبات الكود المحلي.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  headerCopy: { alignItems: "flex-end", flex: 1 },
  logo: { width: 62, height: 62, borderRadius: 18, marginLeft: 14 },
  eyebrow: { color: "#E89900", fontSize: 13, fontWeight: "700", marginBottom: 4, textAlign: "right" },
  title: { color: "#18344E", fontSize: 30, fontWeight: "800", letterSpacing: -0.5, textAlign: "right" },
  titleCompact: { fontSize: 24 },
  sectionHeading: { flexDirection: "row-reverse", alignItems: "center", gap: 8, marginBottom: 12 },
  headingMark: { width: 5, height: 22, borderRadius: 4, backgroundColor: "#FFD21F" },
  sectionTitle: { flex: 1, color: "#18344E", fontSize: 19, fontWeight: "800", textAlign: "right" },
  action: { color: "#D88900", fontSize: 13, fontWeight: "700" },
  quickAction: { width: 118, minHeight: 120, borderRadius: 18, backgroundColor: "#FFFFFF", padding: 14, marginLeft: 10, borderWidth: 1, borderColor: "#E9EEF2", shadowColor: "#18344E", shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 2 },
  quickIcon: { width: 42, height: 42, borderRadius: 14, alignItems: "center", justifyContent: "center", marginBottom: 11 },
  quickLabel: { color: "#18344E", fontSize: 14, fontWeight: "800", textAlign: "right" },
  quickCaption: { color: "#788896", fontSize: 11, marginTop: 5, textAlign: "right", lineHeight: 16 },
  blockCard: { flexDirection: "row-reverse", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: "#E9EEF2", shadowColor: "#18344E", shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  blockCardCompact: { width: 280, marginLeft: 10, marginBottom: 0 },
  blockVisual: { width: 58, height: 58, borderRadius: 15, alignItems: "center", justifyContent: "center", marginLeft: 11 },
  viewBadge: { fontSize: 9, fontWeight: "800", marginTop: 3 },
  blockBody: { flex: 1, minWidth: 0 },
  rowBetween: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 6 },
  blockName: { color: "#18344E", fontSize: 14, fontWeight: "800", flex: 1, textAlign: "right" },
  program: { color: "#D88900", backgroundColor: "#FFF4D1", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3, fontSize: 9, fontWeight: "800" },
  blockMeta: { color: "#788896", fontSize: 11, textAlign: "right", marginTop: 5 },
  tagRow: { flexDirection: "row-reverse", gap: 5, marginTop: 8 },
  tag: { color: "#597080", backgroundColor: "#F0F4F6", paddingHorizontal: 7, paddingVertical: 3, borderRadius: 5, fontSize: 10 },
  pressed: { opacity: 0.74, transform: [{ scale: 0.99 }] },
  templateCard: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: "#E9EEF2" },
  templateTop: { flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  formatBadge: { width: 44, height: 44, borderRadius: 13, backgroundColor: "#18344E", alignItems: "center", justifyContent: "center", marginLeft: 3 },
  formatText: { color: "#FFD21F", fontWeight: "900", fontSize: 13 },
  templateName: { color: "#18344E", fontSize: 15, fontWeight: "800", textAlign: "right" },
  templateDescription: { color: "#657887", fontSize: 12, lineHeight: 20, textAlign: "right", marginTop: 12 },
  outlineButton: { borderWidth: 1, borderColor: "#DCE5EA", borderRadius: 11, minHeight: 38, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 13 },
  outlineButtonText: { color: "#18344E", fontSize: 12, fontWeight: "800" },
  emptyState: { alignItems: "center", paddingHorizontal: 28, paddingVertical: 48 },
  emptyIcon: { width: 58, height: 58, borderRadius: 20, backgroundColor: "#FFF4D1", alignItems: "center", justifyContent: "center", marginBottom: 14 },
  emptyTitle: { color: "#18344E", fontSize: 16, fontWeight: "800", textAlign: "center" },
  emptyDescription: { color: "#788896", fontSize: 13, textAlign: "center", lineHeight: 20, marginTop: 6 },
  disclaimer: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 8, borderRadius: 13, padding: 12, backgroundColor: "#FFF9E9", borderWidth: 1, borderColor: "#F4E3B0", marginTop: 14 },
  disclaimerText: { flex: 1, color: "#795B18", fontSize: 11, lineHeight: 18, textAlign: "right" },
});
