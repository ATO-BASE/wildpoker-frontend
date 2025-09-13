import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from "@/components/theme-provider";
import { Provider as TooltipProvider } from "@radix-ui/react-tooltip";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { AuthProvider } from "./contexts/AuthContext";
import { TournamentsProvider } from "./contexts/TournamentsContext";
import { Routes, Route } from "react-router-dom";
import SharedLayout from "./components/SharedLayout";
import Index from './pages';
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import NotFound from './pages/NotFound';
import DashboardPage from './pages/DashboardPage';
import TournamentsPage from './pages/tournaments/tournaments';
import ProfilePage from './pages/auth/ProfilePage';
import HandHistoryPage from './pages/HandHistoryPage';
import LearnPage from './pages/LearnPage';
import AboutPage from './pages/AboutPage';
import EmailVerificationPage from '@/pages/auth/EmailVerificationPage';
import GameStagePage from './pages/GameStagePage';
import GamePage from './pages/GamePage';
import TournamentRoomsPage from './pages/TournamentRoomsPage';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Sonner />
        <AuthProvider>
          <TournamentsProvider>
            <Routes>
              <Route element={<SharedLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/tournaments" element={<TournamentsPage />} />
                <Route path="/tournaments/:tournamentId/rooms" element={<TournamentRoomsPage />} />
                {/* <Route path="/tournaments/:tournamentId" element={<TournamentDetailPage />} /> */}
                <Route path="/gamestage/:tournamentId" element={<GameStagePage />} />
                <Route path="/game/:roomId" element={<GamePage />} />
                <Route path="/learn" element={<LearnPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/hand-history" element={<HandHistoryPage />} />
              </Route>

              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/email-verification" element={<EmailVerificationPage />} />


              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </TournamentsProvider>
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
)

export default App