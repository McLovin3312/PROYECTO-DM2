import { View, Text, StyleSheet } from "react-native";
import { useFonts, DancingScript_700Bold } from "@expo-google-fonts/dancing-script";

type Props = {
  title: string;
};

export default function Header({ title }: Props) {

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({

  header: {
    backgroundColor: "#1e6ba1",
    paddingVertical: 22,
    alignItems: "center",
    elevation: 4,
  },

  headerText: {
    fontSize: 34,
    color: "white",
    fontFamily: "DancingScript_700Bold",
  },

});