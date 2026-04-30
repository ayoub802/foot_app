import Layout from "@/Layout";
import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import {
  BookingPage,
  ExplorePage,
  HomePage,
  ProfilePage,
  PlayersPage,
  ClubPage,
  TeamsPage,
  GamePage,
  TeamDetailsPage,
  OrganizeMatch,
} from "./routes";

const LoadingFallback = () => {
  return (
    <div className="h-screen w-full justify-center bg-bgLight dark:bg-primaryDark items-center flex">
      <div className="loader flex items-center justify-center gap-2.5">
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
        <div className="dot" />
      </div>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <Layout />
      </Suspense>
    ),
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/explore",
        element: <ExplorePage />,
      },
      {
        path: "/player-profile",
        element: <ProfilePage />,
      },
      {
        path: "/booking",
        element: <BookingPage />,
      },
      {
        path: "/players",
        element: <PlayersPage />,
      },
      {
        path: "/club",
        element: <ClubPage />,
      },
      {
        path: "/teams",
        element: <TeamsPage />,
      },
      {
        path: "/teams_detail",
        element: <TeamDetailsPage />,
      },
      {
        path: "/games",
        element: <GamePage />,
      },
      {
        path: "/organize_match",
        element: <OrganizeMatch />,
      },
    ],
  },
]);
