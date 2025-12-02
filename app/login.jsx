// app/login.jsx
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const COLORS = {
    yellow: "#FFC64F",
    teal: "#519CAB",
    dark: "#20373B",
    bg: "#F4F6FA",
};

export default function LoginScreen() {
    const router = useRouter();
    const params = useLocalSearchParams(); // لو حاب تعرض التفاصيل

    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        // هنا تحط منطق اللوجين الحقيقي لاحقاً
        // حالياً بس نرجع للـ seats أو home
        router.replace("/(tabs)/home");
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.title}>Login</Text>

                {/* مثال لو حاب تعرض ملخص الحجز فوق الفورم */}
                {params.from && (
                    <View style={styles.summaryBox}>
                        <Text style={styles.summaryText}>
                            {params.from} → {params.to}
                        </Text>
                        <Text style={styles.summaryText}>
                            {params.date} • {params.time}
                        </Text>
                        <Text style={styles.summaryText}>
                            Seats: {params.seats || "-"}
                        </Text>
                        <Text style={styles.summaryText}>Price: {params.price}</Text>
                    </View>
                )}

                <TextInput
                    style={styles.input}
                    placeholder="Phone number"
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity style={styles.button} onPress={handleLogin}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push("/register")}>
                    <Text style={styles.linkText}>
                        Don&apos;t have an account?{" "}
                        <Text style={styles.linkStrong}>Register</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 20,
        elevation: 4,
    },
    title: {
        fontSize: 22,
        fontWeight: "800",
        color: COLORS.dark,
        textAlign: "center",
        marginBottom: 16,
    },
    summaryBox: {
        backgroundColor: "#F3F4F6",
        borderRadius: 10,
        padding: 10,
        marginBottom: 16,
    },
    summaryText: {
        fontSize: 12,
        color: "#4B5563",
    },
    input: {
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 14,
        marginBottom: 12,
    },
    button: {
        backgroundColor: COLORS.teal,
        borderRadius: 999,
        paddingVertical: 12,
        alignItems: "center",
        marginTop: 4,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
    linkText: {
        textAlign: "center",
        marginTop: 14,
        fontSize: 13,
        color: "#4B5563",
    },
    linkStrong: {
        color: COLORS.yellow,
        fontWeight: "700",
    },
});
