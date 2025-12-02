// app/(tabs)/menu.jsx
import { SafeAreaView, StyleSheet, Text } from "react-native";

export default function MenuScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.text}>Menu / Profile coming soon…</Text>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F6FA",
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
});
