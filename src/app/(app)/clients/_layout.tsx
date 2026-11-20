import { Stack } from "expo-router";

import { palette } from "../../../theme/theme";

export default function ClientStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerTintColor: palette.navy,

        headerStyle: {
          backgroundColor: palette.surface,
        },

        contentStyle: {
          backgroundColor: palette.background,
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Clients",
        }}
      />

      <Stack.Screen
        name="[id]"
        options={{
          title: "Clients info",
        }}
      />

      <Stack.Screen
        name="[id]/add-sale"
        options={{
          title: "Add sales",
        }}
      />
    </Stack>
  );
}
