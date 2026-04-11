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

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  maxStock: number;
  image: string;
  stockStatus: "normal" | "low" | "critical";
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Coke 500ml",
    sku: "0021-CK",
    price: 35.0,
    stock: 42,
    maxStock: 50,
    image: "🥤",
    stockStatus: "normal",
  },
  {
    id: "2",
    name: "Kopiko Blanca",
    sku: "0492-KP",
    price: 12.0,
    stock: 5,
    maxStock: 50,
    image: "☕",
    stockStatus: "low",
  },
  {
    id: "3",
    name: "SkyFlakes 10pk",
    sku: "0881-SF",
    price: 55.0,
    stock: 88,
    maxStock: 100,
    image: "🍘",
    stockStatus: "normal",
  },
  {
    id: "4",
    name: "Ariel Sunrise 70g",
    sku: "1102-AR",
    price: 15.0,
    stock: 24,
    maxStock: 60,
    image: "🧴",
    stockStatus: "normal",
  },
];

export default function ProductsScreen() {
  const insets = useSafeAreaInsets();

  const getStockPercentage = (stock: number, maxStock: number) => {
    return (stock / maxStock) * 100;
  };

  const getStockColor = (status: string) => {
    switch (status) {
      case "critical":
        return "#ef4444";
      case "low":
        return "#f87171";
      default:
        return "#1b8555";
    }
  };

  const getCardBackground = (status: string) => {
    switch (status) {
      case "low":
        return "#fce4ec";
      case "critical":
        return "#ffebee";
      default:
        return "#fff";
    }
  };

  const renderProductCard = ({ item }: { item: Product }) => {
    const stockPercentage = getStockPercentage(item.stock, item.maxStock);
    const statusColor = getStockColor(item.stockStatus);
    const backgroundColor = getCardBackground(item.stockStatus);

    return (
      <View style={[styles.productCard, { backgroundColor }]}>
        <View style={styles.productImage}>
          <Text style={styles.productImageEmoji}>{item.image}</Text>
        </View>

        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productSku}>SKU: {item.sku}</Text>

          <Text style={styles.productPrice}>₱{item.price.toFixed(2)}</Text>

          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${stockPercentage}%`, backgroundColor: statusColor },
              ]}
            />
          </View>

          <Text style={[styles.stockStatus, { color: statusColor }]}>
            {item.stock} IN STOCK {item.stockStatus === "low" ? "(LOW)" : ""}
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
            <Ionicons name="notifications" size={24} color="#4b5563" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <Text style={styles.heroOverline}>INVENTORY CONTROL</Text>
          <Text style={styles.heroTitle}>Active Products</Text>
          <Text style={styles.heroSubtitle}>
            Managing {mockProducts.length} distinct stock items today
          </Text>
        </View>

        {/* Products List */}
        <FlatList
          scrollEnabled={false}
          data={mockProducts}
          renderItem={renderProductCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.productsList}
        />

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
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
  heroBanner: {
    backgroundColor: "#e6f7ec",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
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
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    color: "#4b5563",
    lineHeight: 22,
  },
  productsList: {
    gap: 12,
  },
  productCard: {
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    gap: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 20,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  productImageEmoji: {
    fontSize: 60,
  },
  productInfo: {
    flex: 1,
    justifyContent: "space-between",
  },
  productName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },
  productSku: {
    fontSize: 13,
    color: "#9CA3AF",
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1b8555",
    marginBottom: 8,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  stockStatus: {
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1b8555",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
});
