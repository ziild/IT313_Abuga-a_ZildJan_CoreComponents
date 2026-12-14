import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import StudentCard from "./StudentCard";

const INITIAL_STUDENTS = [
  { id: "s1", name: "Ana Cruz", year: "3rd Year", photoUrl: "https://i.pravatar.cc/100?img=1", flagged: false },
  { id: "s2", name: "Bea Santos", year: "2nd Year", photoUrl: "https://i.pravatar.cc/100?img=2", flagged: false },
  { id: "s3", name: "Cid Ramos", year: "4th Year", photoUrl: "https://i.pravatar.cc/100?img=3", flagged: false },
  { id: "s4", name: "Dex Alonzo", year: "1st Year", photoUrl: "https://i.pravatar.cc/100?img=4", flagged: false },
  { id: "s5", name: "Eli Tan", year: "3rd Year", photoUrl: "https://i.pravatar.cc/100?img=5", flagged: false },
];

export default function StudentDirectory() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [query, setQuery] = useState("");

  const toggleFlag = (id: string) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, flagged: !s.flagged } : s))
    );
  };

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Directory</Text>
        <Text style={styles.subtitle}>{students.length} students this term</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search students..."
        value={query}
        onChangeText={setQuery}
      />

      <ScrollView contentContainerStyle={styles.list}>
        {filtered.map((s) => (
          <StudentCard key={s.id} {...s} onToggleFlag={toggleFlag} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: { backgroundColor: "#1b184b", paddingTop: 52, paddingBottom: 18, paddingHorizontal: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#fff" },
  subtitle: { fontSize: 13, color: "#c7d2fe", marginTop: 4 },
  search: {
    margin: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#eef0f6",
    borderRadius: 10,
    fontSize: 15,
  },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
});