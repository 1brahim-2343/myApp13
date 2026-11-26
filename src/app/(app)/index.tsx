import { BarChart } from "@/components/BarChart";
import { PieChart } from "@/components/PieChart";
import { StatCard } from "@/components/StatCard";
import { useAuth } from "@/context/AuthContext";
import { getDashboardStats } from "@/database/saleRepository";
import { palette } from "@/theme/theme";
import { DashboardStats } from "@/types/models";
import { money } from "@/utils/format";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { Button, Text } from "react-native-paper";

export default function DashboardPage() {
  const { signOut } = useAuth();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setLoading(true);
      getDashboardStats()
        .then((data) => {
          if (active) {
            setStats(data);
          }
        })
        .catch((error) => {
          console.error(error);
          if (active) {
            Alert.alert("ERROR", "Failed to load stats");
          }
        })
        .finally(() => {
          if (active) {
            setLoading(false);
          }
        });
      return () => {
        active = false;
      };
    }, []),
  );

  const logout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error(error);
      Alert.alert("ERROR", "Could not log out");
    }
  };

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.heading}>
          <Text variant="headlineMedium" style={styles.title}>
            Bizman CRM
          </Text>
          <Text variant="headlineMedium" style={styles.subtitle}>
            Business in a glance
          </Text>
        </View>
        <Button icon="logout" mode="text" compact onPress={logout}>
          Exit
        </Button>
      </View>

      {loading ? (
        <ActivityIndicator size="large" style={styles.spinner} />
      ) : (
        <>
          <View>
            <StatCard
              label="Customers"
              value={String(stats?.clientCount ?? 0)}
            />
            <StatCard
              label="Sales"
              value={String(stats?.saleCount ?? 0)}
              accent={palette.success}
            />
            <StatCard
              label="Revenue"
              value={money(stats?.revenue ?? 0)}
              accent="#F1AA34"
            />
          </View>

          {/* <BarChart title="Last 6 months" points={stats?.monthlySales ?? []} /> */}
          <PieChart title="Last 6 months" points={stats?.monthlySales ?? []} />

          <Button
            icon="account-plus"
            mode="contained"
            style={styles.action}
            onPress={() => router.push("/clients")}
          >
            Clients
          </Button>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.background,
  },

  content: {
    padding: 18,
    paddingTop: 48,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
  },

  heading: {
    flex: 1,
  },

  title: {
    color: palette.navy,
    fontWeight: "800",
  },

  subtitle: {
    color: palette.muted,
    marginTop: 3,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  spinner: {
    marginTop: 60,
  },

  action: {
    marginTop: 20,
    borderRadius: 12,
  },
});
