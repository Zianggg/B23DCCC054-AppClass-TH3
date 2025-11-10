"use client"

import { useState } from "react"
import { StyleSheet, TextInput, TouchableOpacity } from "react-native"

import ParallaxScrollView from "@/components/parallax-scroll-view"
import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"
import { IconSymbol } from "@/components/ui/icon-symbol"
import { Fonts } from "@/constants/theme"

export default function TabTwoScreen() {
  const [toan, setToan] = useState("")
  const [ly, setLy] = useState("")
  const [hoa, setHoa] = useState("")
  const [average, setAverage] = useState<number | null>(null)

  const calculateAverage = () => {
    const t = Number.parseFloat(toan)
    const l = Number.parseFloat(ly)
    const h = Number.parseFloat(hoa)

    if (!isNaN(t) && !isNaN(l) && !isNaN(h)) {
      const avg = (t + l + h) / 3
      setAverage(Math.round(avg * 100) / 100)
    }
  }

  const resetScores = () => {
    setToan("")
    setLy("")
    setHoa("")
    setAverage(null)
  }

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}
        >
          Tính Điểm Trung Bình
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.inputSection}>
        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Toán</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm toán"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
            value={toan}
            onChangeText={setToan}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Lý</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm lý"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
            value={ly}
            onChangeText={setLy}
          />
        </ThemedView>

        <ThemedView style={styles.inputGroup}>
          <ThemedText style={styles.label}>Hóa</ThemedText>
          <TextInput
            style={styles.input}
            placeholder="Nhập điểm hóa"
            placeholderTextColor="#999"
            keyboardType="decimal-pad"
            value={hoa}
            onChangeText={setHoa}
          />
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.buttonContainer}>
        <TouchableOpacity style={styles.calculateButton} onPress={calculateAverage}>
          <ThemedText style={styles.buttonText}>Tính Trung Bình</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.resetButton} onPress={resetScores}>
          <ThemedText style={styles.buttonText}>Xóa</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {average !== null && (
        <ThemedView style={styles.resultContainer}>
          <ThemedText style={styles.resultLabel}>Điểm Trung Bình</ThemedText>
          <ThemedText style={styles.resultValue}>{average.toFixed(2)}</ThemedText>
        </ThemedView>
      )}
    </ParallaxScrollView>
  )
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  inputSection: {
    gap: 16,
    marginBottom: 24,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#0066CC",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: "#fff",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: "#0066CC",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  resetButton: {
    flex: 1,
    backgroundColor: "#999",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  resultContainer: {
    backgroundColor: "#E6F2FF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    gap: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#0066CC",
  },
  resultLabel: {
    fontSize: 14,
    color: "#666",
  },
  resultValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0066CC",
  },
  resultStatus: {
    fontSize: 16,
    marginTop: 4,
  },
})
