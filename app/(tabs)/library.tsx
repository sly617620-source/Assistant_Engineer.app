import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { BlockCard, EmptyState, SectionHeading, TemplateCard } from "@/components/mvp-ui";
import { ScreenContainer } from "@/components/screen-container";
import { categories, filterBlocks, programs, templates } from "@/data/catalog";
import { trpc } from "@/lib/trpc";

export default function LibraryScreen() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("الكل");
  const [program, setProgram] = useState("الكل");
  const resourcesQuery = trpc.resources.list.useQuery(undefined, { staleTime: 30_000 });
  const remoteBlocks = useMemo(() => (resourcesQuery.data?.items ?? []).filter((item) => item.kind === "block").map((item) => ({
    id: item.id,
    nameAr: item.nameAr,
    nameEn: item.nameEn,
    category: item.category,
    categoryAr: item.categoryAr ?? item.category,
    program: (item.program ?? "AutoCAD") as "AutoCAD" | "Revit" | "SketchUp",
    unit: (item.unit ?? "mm") as "mm" | "cm" | "m",
    insertionPoint: item.insertionPoint ?? "غير محدد",
    license: item.license ?? "مراجعة الترخيص مطلوبة",
    views: item.views as ("Plan" | "Elevation" | "Section")[],
    size: item.size ?? "غير محدد",
    accent: item.accent ?? "#456B8D",
    description: item.description,
    tags: item.tags,
  })), [resourcesQuery.data]);
  const remoteTemplates = useMemo(() => (resourcesQuery.data?.items ?? []).filter((item) => item.kind === "template").map((item) => ({
    id: item.id,
    nameAr: item.nameAr,
    nameEn: item.nameEn,
    format: item.format ?? "A1",
    scale: item.scale ?? "1:100",
    category: item.category,
    description: item.description,
  })), [resourcesQuery.data]);
  const allBlocks = remoteBlocks.length ? remoteBlocks : undefined;
  const filteredBlocks = useMemo(() => {
    if (!allBlocks) return filterBlocks(query, category, program);
    const normalized = query.trim().toLowerCase();
    return allBlocks.filter((block) => {
      const matchesQuery = !normalized || [block.nameAr, block.nameEn, block.categoryAr, ...block.tags].join(" ").toLowerCase().includes(normalized);
      return matchesQuery && (category === "الكل" || block.category === category) && (program === "الكل" || block.program === program);
    });
  }, [allBlocks, query, category, program]);
  const visibleTemplates = remoteTemplates.length ? remoteTemplates : templates;

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.topLine}>
          <View style={styles.headingCopy}><Text style={styles.eyebrow}>مكتبة مساعد المهندس</Text><Text style={styles.title}>الأدوات والموارد</Text></View>
          <View style={styles.iconButton}><MaterialIcons name="download-done" size={21} color="#E5A500" /></View>
        </View>
        <Text style={styles.subtitle}>ابحث عن البلوك أو القالب المناسب لمشروعك.</Text>

        <View style={styles.searchBox}>
          <MaterialIcons name="search" size={22} color="#8A9AA5" />
          <TextInput accessibilityLabel="البحث في المكتبة" value={query} onChangeText={setQuery} placeholder="مثال: باب، نافذة، A1" placeholderTextColor="#9AA8B2" style={styles.searchInput} textAlign="right" />
          {query ? <Pressable accessibilityRole="button" onPress={() => setQuery("")}><MaterialIcons name="close" size={18} color="#8A9AA5" /></Pressable> : null}
        </View>

        <Text style={styles.filterLabel}>التخصص</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {categories.map((item) => <FilterChip key={item} label={item} selected={category === item} onPress={() => setCategory(item)} />)}
        </ScrollView>
        <Text style={styles.filterLabel}>البرنامج</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {programs.map((item) => <FilterChip key={item} label={item} selected={program === item} onPress={() => setProgram(item)} />)}
        </ScrollView>

        <View style={styles.resultHeader}><Text style={styles.resultCount}>{filteredBlocks.length} موارد</Text><Text style={styles.resultTitle}>بلوكات مقترحة</Text></View>
        {filteredBlocks.length ? filteredBlocks.map((block) => <BlockCard key={block.id} block={block} />) : <EmptyState title="لم نعثر على مورد" description="جرّب كلمة مختلفة أو أزل أحد الفلاتر للوصول إلى نتائج أكثر." />}

        <SectionHeading title="قوالب اللوحات" />
        {visibleTemplates.map((template) => <TemplateCard key={template.id} template={template} />)}

        <View style={styles.libraryNote}><MaterialIcons name="verified" size={18} color="#3B829C" /><Text style={styles.noteText}>{resourcesQuery.data?.source === "database" ? "الموارد الحالية محمّلة من قاعدة البيانات. تحقّق من الترخيص والمصدر قبل استخدامها في مشروع فعلي." : "تعمل المكتبة مؤقتًا على بيانات محلية إلى أن يتوفر اتصال Backend وقاعدة البيانات."}</Text></View>
      </ScrollView>
    </ScreenContainer>
  );
}

function FilterChip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={[styles.chip, selected && styles.chipSelected]}><Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text></Pressable>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingBottom: 36 },
  topLine: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 5 },
  headingCopy: { alignItems: "flex-end" },
  eyebrow: { color: "#E89900", fontSize: 12, fontWeight: "800", textAlign: "right", marginBottom: 4 },
  title: { color: "#18344E", fontSize: 27, fontWeight: "900", textAlign: "right" },
  subtitle: { color: "#788896", fontSize: 12, lineHeight: 19, textAlign: "right", marginBottom: 17 },
  iconButton: { width: 44, height: 44, borderRadius: 15, backgroundColor: "#FFF5D6", alignItems: "center", justifyContent: "center" },
  searchBox: { flexDirection: "row-reverse", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 15, borderWidth: 1, borderColor: "#E3EAEE", minHeight: 50, paddingHorizontal: 14, gap: 9, marginBottom: 18 },
  searchInput: { flex: 1, color: "#18344E", fontSize: 13, paddingVertical: 0 },
  filterLabel: { color: "#607583", fontSize: 11, fontWeight: "800", textAlign: "right", marginBottom: 8 },
  chipsRow: { flexDirection: "row-reverse", gap: 7, paddingBottom: 15 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#E1E8EC" },
  chipSelected: { backgroundColor: "#18344E", borderColor: "#18344E" },
  chipText: { color: "#637885", fontSize: 11, fontWeight: "700" },
  chipTextSelected: { color: "#FFFFFF" },
  resultHeader: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginTop: 7, marginBottom: 11 },
  resultTitle: { color: "#18344E", fontSize: 18, fontWeight: "900", textAlign: "right" },
  resultCount: { color: "#8B9AA4", fontSize: 11 },
  libraryNote: { flexDirection: "row-reverse", gap: 7, alignItems: "flex-start", backgroundColor: "#EEF8FA", padding: 12, borderRadius: 13, marginTop: 3 },
  noteText: { flex: 1, color: "#3A6874", fontSize: 11, lineHeight: 17, textAlign: "right" },
});
