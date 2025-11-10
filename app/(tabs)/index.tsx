import { Image } from "expo-image"
import { StyleSheet, View, TouchableOpacity, Linking } from "react-native"
import ParallaxScrollView from "@/components/parallax-scroll-view" // Declare the ParallaxScrollView import
import { ThemedText } from "@/components/themed-text"
import { ThemedView } from "@/components/themed-view"

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#FFFFFF", dark: "#0F1419" }}
      headerImage={<></>}
    >
      <ThemedView style={styles.container}>
        {/* Profile Header Section */}
        <View style={styles.profileHeader}>
          <Image source={require("@/assets/images/avatar.png")} style={styles.avatar} />

          <View style={styles.profileInfo}>
            <ThemedText type="title" style={styles.name}>
              Nguyễn Trường Giang
            </ThemedText>
            <ThemedText style={styles.title}>Front-end Developer</ThemedText>
            <ThemedText style={styles.description}>SYBAU - Stay Young Black And Unique</ThemedText>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <ThemedText style={styles.statNumber}>01+</ThemedText>
            <ThemedText style={styles.statLabel}>Years Exp.</ThemedText>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <ThemedText style={styles.statNumber}>5+</ThemedText>
            <ThemedText style={styles.statLabel}>Projects</ThemedText>
          </View>
        </View>

        {/* Skills Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Skills</ThemedText>
          <View style={styles.skillsGrid}>
            <View style={styles.skillTag}>
              <ThemedText style={styles.skillText}>React Native</ThemedText>
            </View>
            <View style={styles.skillTag}>
              <ThemedText style={styles.skillText}>TypeScript</ThemedText>
            </View>
            <View style={styles.skillTag}>
              <ThemedText style={styles.skillText}>UI/UX</ThemedText>
            </View>
            <View style={styles.skillTag}>
              <ThemedText style={styles.skillText}>Odoo</ThemedText>
            </View>
          </View>
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>Get in Touch</ThemedText>

          <TouchableOpacity style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <ThemedText style={styles.icon}>📱</ThemedText>
            </View>
            <View style={styles.contactDetails}>
              <ThemedText style={styles.contactLabel}>Phone</ThemedText>
              <ThemedText style={styles.contactValue}>0764623705</ThemedText>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactItem}>
            <View style={styles.contactIcon}>
              <ThemedText style={styles.icon}>✉️</ThemedText>
            </View>
            <View style={styles.contactDetails}>
              <ThemedText style={styles.contactLabel}>Email</ThemedText>
              <ThemedText style={styles.contactValue}>nguyengiang01122005@gmail.com</ThemedText>
            </View>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  )
}

const styles = StyleSheet.create({
  /* New modern styling for profile screen */
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },

  headerBackground: {
    height: 120,
    backgroundColor: "#1E90FF",
  },

  /* Profile Header */
  profileHeader: {
    alignItems: "center",
    marginBottom: 32,
    paddingHorizontal: 12,
  },
    
  profileInfo: {
    marginLeft: 12,
    flex: 1,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: "#1E90FF",
  },

  name: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
    textAlign: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E90FF",
    marginBottom: 8,
    textAlign: "center",
  },

  description: {
    fontSize: 14,
    color: "#fff",
    textAlign: "center",
    lineHeight: 20,
    maxWidth: 280,
  },

  /* Stats Section */
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 28,
  },

  stat: {
    alignItems: "center",
    flex: 1,
  },

  statNumber: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E90FF",
    marginBottom: 4,
  },

  statLabel: {
    fontSize: 12,
    color: "#999",
  },

  divider: {
    width: 1,
    height: 40,
    backgroundColor: "#DDD",
  },

  /* Sections */
  section: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
    color: "#fff",
  },

  /* Skills */
  skillsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  skillTag: {
    backgroundColor: "#E3F2FD",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1E90FF",
  },

  skillText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1E90FF",
  },

  /* Contact Items */
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F9F9F9",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  icon: {
    fontSize: 20,
  },

  contactDetails: {
    flex: 1,
  },

  contactLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 2,
  },

  contactValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F1F1F",
  },

  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
})
