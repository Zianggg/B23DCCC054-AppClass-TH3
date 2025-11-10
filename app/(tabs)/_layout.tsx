import { HapticTab } from '@/components/haptic-tab';
import { Ionicons } from '@expo/vector-icons'; // Thêm import này
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Danh thiếp cá nhân',
          tabBarIcon: ({ color }) => <Ionicons name="mail" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Tính điểm trung bình',
          tabBarIcon: ({ color }) => <Ionicons name="calculator" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="color-change"
        options={{
          title: 'Đổi màu nền',
          tabBarIcon: ({ color }) => <Ionicons name="color-palette" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="task_list"
        options={{
          title: 'Danh sách công việc',
          tabBarIcon: ({ color }) => <Ionicons name="checkmark-done-circle" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}