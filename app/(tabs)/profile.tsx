import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Disclaimer } from "@/components/mvp-ui";
import { ScreenContainer } from "@/components/screen-container";

const profileImage = require("@/assets/branding/profile-default.png");

export default function ProfileScreen() {
  return (
    <ScreenContainer>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>مساحتك الشخصية</Text>
        <Text style={styles.title}>حسابي</Text>
        <View style={styles.profileCard}>
          <View style={styles.profileCopy}><Text style={styles.profileName}>المهندس الطموح</Text><Text style={styles.profileRole}>طالب هندسة معمارية · السعودية</Text><View style={styles.level}><MaterialIcons name="verified" size={14} color="#E5A500" /><Text style={styles.levelText}>عضو مؤسس في النسخة التجريبية</Text></View></View>
          <Image accessibilityLabel="الصورة الافتراضية للحساب" source={profileImage} style={styles.avatar} />
        </View>

        <View style={styles.progressCard}><View style={styles.progressTop}><Text style={styles.progressValue}>35%</Text><Text style={styles.progressTitle}>أكمل ملفك الشخصي</Text></View><View style={styles.progressTrack}><View style={styles.progressFill} /></View><Text style={styles.progressHint}>أضف تخصصك وبرنامجك المفضل لتحصل على اقتراحات أدق.</Text></View>

        <Text style={styles.sectionTitle}>نشاطك</Text>
        <View style={styles.activityRow}><Activity value="6" label="موارد محفوظة" icon="bookmark" /><Activity value="12" label="عملية حسابية" icon="calculate" /><Activity value="3" label="مشاريع" icon="folder" /></View>

        <Text style={styles.sectionTitle}>الإعدادات</Text>
        <MenuRow icon="person-outline" title="بيانات الحساب" caption="التخصص، البلد، والبرامج" />
        <MenuRow icon="notifications-none" title="الإشعارات" caption="تذكيرات وتحديثات المكتبة" />
        <MenuRow icon="shield" title="الخصوصية" caption="إدارة البيانات والموافقات" />
        <MenuRow icon="help-outline" title="المساعدة" caption="الأسئلة الشائعة والتواصل" />
        <Disclaimer />
      </ScrollView>
    </ScreenContainer>
  );
}

function Activity({ value, label, icon }: { value: string; label: string; icon: React.ComponentProps<typeof MaterialIcons>["name"] }) {
  return <View style={styles.activity}><MaterialIcons name={icon} size={19} color="#E5A500" /><Text style={styles.activityValue}>{value}</Text><Text style={styles.activityLabel}>{label}</Text></View>;
}

function MenuRow({ icon, title, caption }: { icon: React.ComponentProps<typeof MaterialIcons>["name"]; title: string; caption: string }) {
  return <Pressable accessibilityRole="button" onPress={() => undefined} style={({ pressed }) => [styles.menuRow, pressed && styles.pressed]}><MaterialIcons name="chevron-left" size={20} color="#A1AFB8" /><View style={styles.menuCopy}><Text style={styles.menuTitle}>{title}</Text><Text style={styles.menuCaption}>{caption}</Text></View><View style={styles.menuIcon}><MaterialIcons name={icon} size={19} color="#456B8D" /></View></Pressable>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingBottom: 36 },
  eyebrow: { color: "#E89900", fontSize: 12, fontWeight: "800", textAlign: "right", marginTop: 3, marginBottom: 4 },
  title: { color: "#18344E", fontSize: 27, fontWeight: "900", textAlign: "right", marginBottom: 19 },
  profileCard: { backgroundColor: "#18344E", borderRadius: 22, padding: 18, flexDirection: "row-reverse", alignItems: "center", gap: 14 },
  avatar: { width: 74, height: 74, borderRadius: 24 },
  profileCopy: { flex: 1, alignItems: "flex-end" },
  profileName: { color: "#FFFFFF", fontSize: 18, fontWeight: "900", textAlign: "right" },
  profileRole: { color: "#C6D6DF", fontSize: 11, textAlign: "right", marginTop: 5 },
  level: { flexDirection: "row-reverse", alignItems: "center", gap: 5, marginTop: 11 },
  levelText: { color: "#FFD21F", fontSize: 10, fontWeight: "700" },
  progressCard: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 15, marginTop: 12, borderWidth: 1, borderColor: "#E6ECEF" },
  progressTop: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  progressTitle: { color: "#18344E", fontSize: 13, fontWeight: "800" },
  progressValue: { color: "#E5A500", fontSize: 14, fontWeight: "900" },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: "#EEF2F4", overflow: "hidden", marginTop: 11 },
  progressFill: { width: "35%", height: "100%", borderRadius: 4, backgroundColor: "#FFD21F" },
  progressHint: { color: "#82919B", fontSize: 11, lineHeight: 17, textAlign: "right", marginTop: 8 },
  sectionTitle: { color: "#18344E", fontSize: 17, fontWeight: "900", textAlign: "right", marginTop: 24, marginBottom: 11 },
  activityRow: { flexDirection: "row-reverse", backgroundColor: "#FFFFFF", borderRadius: 17, borderWidth: 1, borderColor: "#E6ECEF", paddingVertical: 14 },
  activity: { flex: 1, alignItems: "center", borderLeftWidth: 1, borderLeftColor: "#EDF1F3" },
  activityValue: { color: "#18344E", fontSize: 20, fontWeight: "900", marginTop: 5 },
  activityLabel: { color: "#82919B", fontSize: 10, marginTop: 2 },
  menuRow: { backgroundColor: "#FFFFFF", borderRadius: 15, minHeight: 65, paddingHorizontal: 13, marginBottom: 8, flexDirection: "row", alignItems: "center", gap: 11, borderWidth: 1, borderColor: "#E6ECEF" },
  menuIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: "#EEF5F7", alignItems: "center", justifyContent: "center" },
  menuCopy: { flex: 1, alignItems: "flex-end" },
  menuTitle: { color: "#18344E", fontSize: 13, fontWeight: "800", textAlign: "right" },
  menuCaption: { color: "#82919B", fontSize: 10, marginTop: 4, textAlign: "right" },
  pressed: { opacity: 0.75 },
});
