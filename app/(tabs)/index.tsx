import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: Math.max(
            insets.top,
            Platform.OS === "android" ? StatusBar.currentHeight || 24 : 0,
          ),
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="storefront" size={24} color="#1b8555" />
          <Text style={styles.headerTitle}>Sari</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications" size={24} color="#4b5563" />
          </TouchableOpacity>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👩</Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Text style={styles.heroOverline}>
            PANGKALAHATANG-IDEYA NG TINDAHAN
          </Text>
          <Text style={styles.heroTitle}>Daily Bloom</Text>
          <Text style={styles.heroSubtitle}>
            Ang iyong tindahan ay masigla ngayon. Narito ang lagay ng iyong
            negosyo.
          </Text>
          <TouchableOpacity style={styles.heroButton}>
            <Ionicons name="add-circle-outline" size={20} color="#fff" />
            <Text style={styles.heroButtonText}>Bagong Transaksyon</Text>
          </TouchableOpacity>
        </View>

        {/* Stat Cards */}
        <View style={styles.statCard}>
          <View style={styles.statCardHeader}>
            <View style={styles.iconCircle}>
              <Ionicons name="cash" size={24} color="#1b8555" />
            </View>
            <View style={styles.badgeSuccess}>
              <Text style={styles.badgeSuccessText}>+12% vs kahapon</Text>
            </View>
          </View>
          <Text style={styles.statLabel}>Benta Ngayon</Text>
          <Text style={styles.statValue}>₱1,482.50</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statCardHeader}>
            <View style={styles.iconCircle}>
              <Ionicons name="cube" size={24} color="#1b8555" />
            </View>
            <View style={styles.overlappingAvatars}>
              <View
                style={[
                  styles.miniAvatar,
                  { zIndex: 3, backgroundColor: "#fcd34d" },
                ]}
              >
                <Text style={{ fontSize: 10 }}>📦</Text>
              </View>
              <View
                style={[
                  styles.miniAvatar,
                  { zIndex: 2, marginLeft: -8, backgroundColor: "#f9a8d4" },
                ]}
              >
                <Text style={{ fontSize: 10 }}>🍎</Text>
              </View>
              <View style={[styles.miniBadge, { zIndex: 1, marginLeft: -8 }]}>
                <Text style={styles.miniBadgeText}>+4</Text>
              </View>
            </View>
          </View>
          <Text style={styles.statLabel}>Kabuuang Produkto</Text>
          <Text style={styles.statValue}>342</Text>
        </View>

        {/* Alerts Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Alerto sa Paubos na Stock</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>Tingnan Lahat</Text>
          </TouchableOpacity>
        </View>

        {/* Alert Items */}
        <View style={styles.alertItem}>
          <View
            style={[
              styles.alertImagePlaceholder,
              { backgroundColor: "#1e3a8a" },
            ]}
          />
          <View style={styles.alertContent}>
            <View style={styles.alertRow}>
              <Text style={styles.alertItemTitle}>Mineral Water 500ml</Text>
              <View style={styles.badgeCritical}>
                <Text style={styles.badgeCriticalText}>KRITIKAL</Text>
              </View>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: "15%", backgroundColor: "#ef4444" },
                ]}
              />
            </View>
            <Text style={styles.alertItemSubtitle}>
              4 yunit na lang sa salansan
            </Text>
          </View>
        </View>

        <View style={styles.alertItem}>
          <View
            style={[
              styles.alertImagePlaceholder,
              { backgroundColor: "#78350f" },
            ]}
          />
          <View style={styles.alertContent}>
            <View style={styles.alertRow}>
              <Text style={styles.alertItemTitle}>Farm Fresh Eggs (Dozen)</Text>
              <View style={styles.badgeWarning}>
                <Text style={styles.badgeWarningText}>PAUBOS NA</Text>
              </View>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: "35%", backgroundColor: "#1b8555" },
                ]}
              />
            </View>
            <Text style={styles.alertItemSubtitle}>
              8 yunit na lang - mag-restock na
            </Text>
          </View>
        </View>

        <View style={styles.alertItem}>
          <View
            style={[
              styles.alertImagePlaceholder,
              { backgroundColor: "#451a03" },
            ]}
          />
          <View style={styles.alertContent}>
            <View style={styles.alertRow}>
              <Text style={styles.alertItemTitle}>Premium Ground Coffee</Text>
              <View style={styles.badgeWarningLight}>
                <Text style={styles.badgeWarningLightText}>ALERTO</Text>
              </View>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: "45%", backgroundColor: "#1b8555" },
                ]}
              />
            </View>
            <Text style={styles.alertItemSubtitle}>12 yunit na natitira</Text>
          </View>
        </View>

        {/* Recent Activity Section */}
        <View style={styles.activityContainer}>
          <Text style={styles.sectionTitle}>Kamakailang Aktibidad</Text>

          <View style={styles.activityItem}>
            <View style={styles.activityIconCircle}>
              <Ionicons name="receipt-outline" size={20} color="#1b8555" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Transaksyon #8291</Text>
              <Text style={styles.activityTime}>2 minuto ang nakalipas</Text>
            </View>
            <Text style={styles.activityAmount}>+₱24.00</Text>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityIconCircle}>
              <Ionicons name="sync" size={20} color="#1b8555" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Na-update ang Imbentaryo</Text>
              <Text style={styles.activityTime}>15 minuto ang nakalipas</Text>
            </View>
            <View style={styles.badgeSuccess}>
              <Text style={styles.badgeSuccessText}>SYSTEM</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="barcode-scan" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7f9",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderBottomColor: "#f3f4f6",
    borderBottomWidth: 1,
    zIndex: 100,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconButton: {
    padding: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#fed7aa",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarText: {
    fontSize: 16,
  },
  heroBanner: {
    backgroundColor: "#e6f7ec",
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
  },
  heroOverline: {
    fontSize: 10,
    fontWeight: "700",
    color: "#1b8555",
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#064e3b",
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 15,
    color: "#4b5563",
    lineHeight: 22,
    marginBottom: 24,
  },
  heroButton: {
    backgroundColor: "#276749",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 100,
    gap: 8,
  },
  heroButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  statCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#a7f3d0",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeSuccess: {
    backgroundColor: "#d1fae5",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 100,
  },
  badgeSuccessText: {
    color: "#047857",
    fontSize: 12,
    fontWeight: "600",
  },
  statLabel: {
    fontSize: 15,
    color: "#4b5563",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111827",
  },
  overlappingAvatars: {
    flexDirection: "row",
    alignItems: "center",
  },
  miniAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  miniBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "#a7f3d0",
    alignItems: "center",
    justifyContent: "center",
  },
  miniBadgeText: {
    color: "#047857",
    fontSize: 11,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1b8555",
  },
  alertItem: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  alertImagePlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 16,
  },
  alertContent: {
    flex: 1,
  },
  alertRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  alertItemTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
    marginRight: 8,
  },
  badgeCritical: {
    backgroundColor: "#fee2e2",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  badgeCriticalText: {
    color: "#b91c1c",
    fontSize: 10,
    fontWeight: "700",
  },
  badgeWarning: {
    backgroundColor: "#d1fae5",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  badgeWarningText: {
    color: "#047857",
    fontSize: 10,
    fontWeight: "700",
  },
  badgeWarningLight: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  badgeWarningLightText: {
    color: "#374151",
    fontSize: 10,
    fontWeight: "700",
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#f3f4f6",
    borderRadius: 3,
    marginBottom: 6,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  alertItemSubtitle: {
    fontSize: 13,
    color: "#6b7280",
  },
  activityContainer: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    marginTop: 12,
    marginBottom: 20,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  activityIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 13,
    color: "#6b7280",
  },
  activityAmount: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#276749",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
});
