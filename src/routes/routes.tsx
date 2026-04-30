import { lazy } from "react";

export const HomePage = lazy(() => import("../pages/Home"));
export const ExplorePage = lazy(() => import("../pages/Explore"));
export const ProfilePage = lazy(() => import("../pages/Profile"));
export const BookingPage = lazy(() => import("../pages/Booking"));
export const PlayersPage = lazy(() => import("../pages/Players"));
export const ClubPage = lazy(() => import("../pages/Club"));
export const PitchPage = lazy(() => import("../pages/Pitch"));
export const GamePage = lazy(() => import("../pages/Game"));
export const TeamsPage = lazy(() => import("../pages/Teams"));
export const TeamDetailsPage = lazy(() => import("../pages/team_detail"));
export const OrganizeMatch = lazy(() => import("../pages/Game/CreateGames"));
