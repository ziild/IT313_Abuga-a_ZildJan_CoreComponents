import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  id: string;
  name: string;
  year: string;
  photoUrl: string;
  flagged: boolean;
  onToggleFlag: (id: string) => void;
};

export default function StudentCard({ id, name, year, photoUrl, flagged, onToggleFlag }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: photoUrl }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.year}>{year}</Text>
      </View>
      <Pressable
        onPress={() => onToggleFlag(id)}
        style={({ pressed }) => [styles.btn, flagged && styles.btnFlagged, pressed && styles.btnPressed]}
      >
        <Text style={[styles.btnText, flagged && styles.btnTextFlagged]}>
          {flagged ? "★ Flagged" : "★ Flag"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 12,
  },
  avatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  info: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: "#111827" },
  year: { fontSize: 13, color: "#6b7280", marginTop: 2 },
  btn: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#4b5563",
    backgroundColor: "#fff",
  },
  btnFlagged: { backgroundColor: "#c88a04", borderColor: "#c88a04" },
  btnPressed: { opacity: 0.65 },
  btnText: { fontSize: 13, fontWeight: "600", color: "#374151" },
  btnTextFlagged: { color: "#fff" },
});