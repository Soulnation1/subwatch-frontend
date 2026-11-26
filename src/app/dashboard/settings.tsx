import ScreenHeader from "@/components/ui/screen-header";
import { colors } from "@/styles/colors";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const handleThemeSelector = () => {
  router.push("/dashboard/theme-appearance");
};


export default function Settings() {
  return (
    <View>
      <ScreenHeader title="Settings" />
      <Text style={styles.subtitle}>Make SubWatch yours.</Text>
      <View style={styles.themeSection}>
        <Text style={styles.sectionTitle}>Appearance</Text>
 <Pressable
   onPress={handleThemeSelector}
   style={({ pressed }) => [
     styles.themeselector,
     pressed && styles.themeselectorPressed,
   ]}
 >
  <View style={styles.themeOptions}>
        <View style={styles.themeOptionMain}>

       <View> <Text style={styles.themeOptionTitle}>
        Theme & appearance
       </Text>
       <Text style={styles.themeOptionDescription}>
        Emerald.Colors and size
       </Text></View>

       <View>
        <Text style={styles.themeOptionIcon}>
          <Ionicons name="chevron-forward" size={14} color={colors.textMuted} />
        </Text>
       </View>
       </View>

      </View>

 </Pressable>

      </View>
    </View>
  );
}







const styles = StyleSheet.create({
  subtitle: {
    fontSize: 14,
    marginTop: 4,
    color: colors.textMuted,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    marginBottom: 8,
  },
  themeSection: {
    marginTop: 16,
  },
  themeOptionMain: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  themeOptions: {
   
    justifyContent: "space-between",
    marginVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    padding: 14,
    paddingTop:22,
    paddingBottom:22
  },
  themeOptionTitle: {
    fontWeight: "bold",
   
  },
  themeOptionDescription: {
    color: colors.textMuted,
    fontSize: 12,
    paddingTop:8,
  },
  themeOptionIcon: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  themeselector: {
    marginVertical: 8,
  },
  themeselectorPressed: {
    opacity: 0.7,
    color: colors.primary,
  },
});
