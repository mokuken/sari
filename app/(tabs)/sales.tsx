import { Ionicons } from "@expo/vector-icons";
import {
    FlatList,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Transaction {
  id: string;
  transactionId: string;
  time: string;
  date: string;
  items: string;
  totalEarned: number;
  status: "paid" | "credit" | "pending";
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    transactionId: "TRX-98241",
    time: "Today • 2:45 PM",
    date: "TODAY",
    items: "2x Kopiko Lucky Day, 1x SkyFlakes 10pk, 3x Egg Large...",
    totalEarned: 245.5,
    status: "paid",
  },
  {
    id: "2",
    transactionId: "TRX-98239",
    time: "Today • 11:20 AM",
    date: "TODAY",
    items: "5x Gardenia Loaf, 2x Silver Swan Soy Sauce 1L...",
    totalEarned: 682.0,
    status: "paid",
  },
  {
    id: "3",
    transactionId: "TRX-98238",
    time: "Yesterday • 6:15 PM",
    date: "YESTERDAY",
    items: "12x Red Horse 500ml, 2x Chicharon...",
    totalEarned: 1420.0,
    status: "credit",
  },
  {
    id: "4",
    transactionId: "TRX-98102",
    time: "Oct 24 • 8:30 AM",
    date: "OCTOBER 24, 2023",
    items: "1x Nescafe Stick, 2x Pandesai pack...",
    totalEarned: 45.0,
    status: "paid",
  },
];

export default function SalesScreen() {
  const insets = useSafeAreaInsets();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return { bg: "#a7f3d0", text: "#047857", icon: "check-circle" };
      case "credit":
        return { bg: "#fecaca", text: "#b91c1c", icon: "alert-circle" };
      case "pending":
        return { bg: "#fed7aa", text: "#9a3412", icon: "clock" };
      default:
        return { bg: "#e5e7eb", text: "#374151", icon: "help-circle" };
    }
  };

  const renderTransactionCard = ({ item }: { item: Transaction }) => {
    const statusColor = getStatusColor(item.status);

    return (
      <View style={styles.transactionCard}>
        <View style={styles.transactionHeader}>
          <View
            style={[
              styles.transactionIcon,
              { backgroundColor: statusColor.bg },
            ]}
          >
            <Ionicons name="receipt" size={24} color={statusColor.text} />
          </View>
          <View style={styles.transactionInfo}>
            <View style={styles.transactionIdRow}>
              <Text style={styles.transactionId}>{item.transactionId}</Text>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: statusColor.bg },
                ]}
              >
                <Text
                  style={[styles.statusBadgeText, { color: statusColor.text }]}
                >
                  {item.status.toUpperCase()}
                </Text>
              </View>
            </View>
            <Text style={styles.transactionTime}>{item.time}</Text>
          </View>
        </View>

        <Text style={styles.transactionItems}>{item.items}</Text>

        <View style={styles.transactionFooter}>
          <Text style={styles.totalEarnedLabel}>TOTAL EARNED</Text>
          <Text
            style={[
              styles.totalEarnedAmount,
              { color: item.status === "credit" ? "#b91c1c" : "#1b8555" },
            ]}
          >
            ₱{item.totalEarned.toFixed(2)}
          </Text>
        </View>
      </View>
    );
  };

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
            <Ionicons name="search" size={24} color="#4b5563" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="filter" size={24} color="#4b5563" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Overview Section */}
        <Text style={styles.overlineLabel}>OVERVIEW</Text>
        <Text style={styles.pageTitle}>Sales History</Text>

        {/* Metrics Grid */}
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>TODAY'S SALES</Text>
            <Text style={styles.metricValue}>₱1,240.00</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>TOTAL ORDERS</Text>
            <Text style={styles.metricValue}>128</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>AVG TICKET</Text>
            <Text style={styles.metricValue}>₱334.70</Text>
          </View>
          <View style={[styles.metricCard, styles.growthCard]}>
            <Text style={[styles.metricLabel, { color: "#047857" }]}>
              GROWTH
            </Text>
            <Text style={[styles.metricValue, { color: "#047857" }]}>
              +12.4%
            </Text>
          </View>
        </View>

        {/* Recent Transactions */}
        <Text style={styles.sectionTitle}>Recent Transactions</Text>

        <FlatList
          scrollEnabled={false}
          data={mockTransactions}
          renderItem={renderTransactionCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.transactionsList}
        />

        {/* Load Older Button */}
        <TouchableOpacity style={styles.loadMoreButton}>
          <Text style={styles.loadMoreText}>Load Older Transactions</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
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
  overlineLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6b7280",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 24,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 32,
  },
  metricCard: {
    flex: 1,
    minWidth: "48%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  growthCard: {
    backgroundColor: "#e6f7ec",
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9CA3AF",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  transactionsList: {
    gap: 12,
  },
  transactionCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  transactionHeader: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  transactionInfo: {
    flex: 1,
  },
  transactionIdRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  transactionId: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  statusBadge: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  transactionTime: {
    fontSize: 13,
    color: "#6b7280",
  },
  transactionItems: {
    fontSize: 13,
    color: "#6b7280",
    fontStyle: "italic",
    marginBottom: 16,
    lineHeight: 18,
  },
  transactionFooter: {
    paddingTop: 12,
    borderTopColor: "#f3f4f6",
    borderTopWidth: 1,
  },
  totalEarnedLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9CA3AF",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  totalEarnedAmount: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1b8555",
  },
  loadMoreButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    marginTop: 8,
  },
  loadMoreText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#6b7280",
  },
});
