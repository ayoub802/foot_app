import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { HugeiconsIcon } from "@hugeicons/react-native";
import {
  HomeIcon,
  FootballIcon,
  FootballPitchIcon,
  UserGroup03Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";

// Screens
import HomeScreen from "../screens/Home/homePage";
import GameScreen from "../screens/Games/gamePage";
import TeamScreen from "../screens/Teams/teamPage";
import ExploreScreen from "../screens/Explore/explorePage";
import ProfileScreen from "../screens/Profile/proflePage";
import MatchDetailScreen from "../screens/MatchDetails";

const Tab = createBottomTabNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#fff"
          },
          tabBarIcon: ({ color, size }) => {
            let Icon;

            switch (route.name) {
              case "Home":
                Icon = HomeIcon;
                break;
              case "Games":
                Icon = FootballIcon;
                break;
              case "Teams":
                Icon = UserGroup03Icon;
                break;
              case "Explore":
                Icon = FootballPitchIcon;
                break;
              case "Profile":
                Icon = UserCircleIcon;
                break;
              default:
                Icon = HomeIcon;
            }

            return (
              <HugeiconsIcon icon={Icon} size={size} color={color} strokeWidth={1.5} />
            );
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Games" component={GameScreen} />
        <Tab.Screen name="Explore" component={MatchDetailScreen} />
        <Tab.Screen name="Teams" component={TeamScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
        {/* <Tab.Screen name="MatchDe" component={ProfileScreen} /> */}
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
