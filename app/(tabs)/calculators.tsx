import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Disclaimer } from "@/components/mvp-ui";
import { ScreenContainer } from "@/components/screen-container";
import { calculateArea, calculateSlope, convertMeters, toNumber } from "@/data/calculators";

type CalculatorKey = "area" | "slope" | "convert";

export default function CalculatorsScreen() {
  const [active, setActive] = useState<CalculatorKey>("area");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [rise, setRise] = useState("");
  const [run, setRun] = useState("");
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState<"cm" | "mm" | "ft">("cm");

  const area = useMemo(() => calculateArea(toNumber(length), toNumber(width)), [length, width]);
  const slope = useMemo(() => calculateSlope(toNumber(rise), toNumber(run)), [rise, run]);
  const conversion = useMemo(() => convertMeters(toNumber(value), unit), [value, unit]);

  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>أدوات سريعة</Text>
        <Text style={styles.title}>الحاسبات الهندسية</Text>
        <Text style={styles.subtitle}>نتائج أولية تساعدك في الفهم والتخطيط، وليست اعتمادًا نهائيًا.</Text>

        <View style={styles.calculatorTabs}>
          <Tab label="مساحة" icon="crop-square" active={active === "area"} onPress={() => setActive("area")} />
          <Tab label="ميل" icon="trending-up" active={active === "slope"} onPress={() => setActive("slope")} />
          <Tab label="تحويل" icon="swap-horiz" active={active === "convert"} onPress={() => setActive("convert")} />
        </View>

        <View style={styles.calculatorCard}>
          {active === "area" ? <>
            <CalculatorHeader icon="crop-square" title="حاسبة المساحة" description="أدخل الطول والعرض بالمتر." />
            <View style={styles.fieldsRow}><Field label="الطول (م)" value={length} onChangeText={setLength} /><Field label="العرض (م)" value={width} onChangeText={setWidth} /></View>
            <Result label="المساحة الكلية" value={area ? `${area.toFixed(2)} م²` : "—"} icon="square-foot" />
          </> : null}
          {active === "slope" ? <>
            <CalculatorHeader icon="trending-up" title="حاسبة الميل" description="أدخل الارتفاع والمسافة الأفقية." />
            <View style={styles.fieldsRow}><Field label="الارتفاع (م)" value={rise} onChangeText={setRise} /><Field label="المسافة (م)" value={run} onChangeText={setRun} /></View>
            <Result label="نسبة الميل" value={slope ? `${slope.ratio.toFixed(1)}%` : "—"} icon="show-chart" secondary={slope ? `زاوية تقريبية ${slope.angle.toFixed(1)}°` : undefined} />
          </> : null}
          {active === "convert" ? <>
            <CalculatorHeader icon="swap-horiz" title="تحويل الوحدات" description="حوّل من المتر إلى وحدة شائعة." />
            <Field label="القيمة بالمتر" value={value} onChangeText={setValue} />
            <View style={styles.unitRow}>{(["cm", "mm", "ft"] as const).map((item) => <Pressable key={item} onPress={() => setUnit(item)} style={[styles.unitButton, unit === item && styles.unitButtonActive]}><Text style={[styles.unitText, unit === item && styles.unitTextActive]}>{item}</Text></Pressable>)}</View>
            <Result label={`القيمة بالـ ${unit}`} value={conversion !== null ? conversion.toFixed(2) : "—"} icon="straighten" />
          </> : null}
        </View>
        <Disclaimer />
      </ScrollView>
    </ScreenContainer>
  );
}

function Tab({ label, icon, active, onPress }: { label: string; icon: React.ComponentProps<typeof MaterialIcons>["name"]; active: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="tab" accessibilityState={{ selected: active }} onPress={onPress} style={[styles.tab, active && styles.tabActive]}><MaterialIcons name={icon} size={18} color={active ? "#FFFFFF" : "#82919B"} /><Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text></Pressable>;
}

function CalculatorHeader({ icon, title, description }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; title: string; description: string }) {
  return <View style={styles.calculatorHeader}><View style={styles.calculatorIcon}><MaterialIcons name={icon} size={22} color="#E5A500" /></View><View style={styles.calculatorCopy}><Text style={styles.cardTitle}>{title}</Text><Text style={styles.cardDescription}>{description}</Text></View></View>;
}

function Field({ label, value, onChangeText }: { label: string; value: string; onChangeText: (value: string) => void }) {
  return <View style={styles.field}><Text style={styles.fieldLabel}>{label}</Text><TextInput accessibilityLabel={label} keyboardType="decimal-pad" value={value} onChangeText={onChangeText} placeholder="0" placeholderTextColor="#B0BBC1" style={styles.input} textAlign="right" /></View>;
}

function Result({ label, value, icon, secondary }: { label: string; value: string; icon: React.ComponentProps<typeof MaterialIcons>["name"]; secondary?: string }) {
  return <View style={styles.result}><View style={styles.resultIcon}><MaterialIcons name={icon} size={22} color="#18344E" /></View><View style={styles.resultCopy}><Text style={styles.resultLabel}>{label}</Text><Text style={styles.resultValue}>{value}</Text>{secondary ? <Text style={styles.resultSecondary}>{secondary}</Text> : null}</View></View>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingBottom: 36 },
  eyebrow: { color: "#E89900", fontSize: 12, fontWeight: "800", textAlign: "right", marginTop: 3, marginBottom: 4 },
  title: { color: "#18344E", fontSize: 27, fontWeight: "900", textAlign: "right" },
  subtitle: { color: "#788896", fontSize: 12, lineHeight: 19, textAlign: "right", marginTop: 6, marginBottom: 20 },
  calculatorTabs: { flexDirection: "row-reverse", backgroundColor: "#EEF2F4", borderRadius: 15, padding: 4, marginBottom: 14, gap: 4 },
  tab: { flex: 1, minHeight: 43, borderRadius: 11, flexDirection: "row-reverse", alignItems: "center", justifyContent: "center", gap: 5 },
  tabActive: { backgroundColor: "#18344E" },
  tabText: { color: "#71838E", fontSize: 12, fontWeight: "800" },
  tabTextActive: { color: "#FFFFFF" },
  calculatorCard: { backgroundColor: "#FFFFFF", borderRadius: 22, padding: 18, borderWidth: 1, borderColor: "#E6ECEF" },
  calculatorHeader: { flexDirection: "row-reverse", alignItems: "center", gap: 11, marginBottom: 20 },
  calculatorIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: "#FFF4D1", alignItems: "center", justifyContent: "center" },
  calculatorCopy: { flex: 1, alignItems: "flex-end" },
  cardTitle: { color: "#18344E", fontSize: 16, fontWeight: "900", textAlign: "right" },
  cardDescription: { color: "#82919B", fontSize: 11, textAlign: "right", marginTop: 4 },
  fieldsRow: { flexDirection: "row-reverse", gap: 10 },
  field: { flex: 1, marginBottom: 15 },
  fieldLabel: { color: "#607583", fontSize: 11, fontWeight: "700", textAlign: "right", marginBottom: 7 },
  input: { height: 48, borderWidth: 1, borderColor: "#DDE6EA", backgroundColor: "#FAFCFC", borderRadius: 12, paddingHorizontal: 13, color: "#18344E", fontSize: 15, fontWeight: "700" },
  result: { backgroundColor: "#FFF9E9", borderRadius: 15, padding: 13, flexDirection: "row-reverse", alignItems: "center", gap: 10, marginTop: 3 },
  resultIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: "#FFD21F", alignItems: "center", justifyContent: "center" },
  resultCopy: { flex: 1, alignItems: "flex-end" },
  resultLabel: { color: "#8A6B24", fontSize: 11, textAlign: "right" },
  resultValue: { color: "#18344E", fontSize: 22, fontWeight: "900", textAlign: "right", marginTop: 2 },
  resultSecondary: { color: "#8A6B24", fontSize: 11, marginTop: 2, textAlign: "right" },
  unitRow: { flexDirection: "row-reverse", gap: 8, marginBottom: 10 },
  unitButton: { flex: 1, borderRadius: 10, borderWidth: 1, borderColor: "#DDE6EA", alignItems: "center", justifyContent: "center", minHeight: 40 },
  unitButtonActive: { backgroundColor: "#18344E", borderColor: "#18344E" },
  unitText: { color: "#6D808B", fontSize: 12, fontWeight: "800" },
  unitTextActive: { color: "#FFFFFF" },
});
