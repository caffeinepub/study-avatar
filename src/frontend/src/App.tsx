import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useCurrentUserProfile';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AuthGate from './components/auth/AuthGate';
import ProfileSetupDialog from './components/profile/ProfileSetupDialog';
import Header from './components/layout/Header';
import LandingSection from './pages/LandingSection';
import ChatPage from './pages/ChatPage';
import NotesPage from './pages/NotesPage';
import PlansPage from './pages/PlansPage';
import { useState, useEffect } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

type View = 'landing' | 'chat' | 'notes' | 'plans';

export default function App() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const [currentView, setCurrentView] = useState<View>('landing');
  const [isAndroid, setIsAndroid] = useState(false);

  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    // Detect if running inside Capacitor Android wrapper
    const checkPlatform = () => {
      const isCapacitor = !!(window as any).Capacitor;
      const isAndroidPlatform = isCapacitor && (window as any).Capacitor?.getPlatform?.() === 'android';
      setIsAndroid(isAndroidPlatform);
    };
    checkPlatform();
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="min-h-screen flex flex-col warm-gradient">
        <Header currentView={currentView} onNavigate={setCurrentView} />
        
        <main className="flex-1">
          {isAndroid && !isAuthenticated && (
            <div className="container mx-auto px-4 pt-4">
              <Alert className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
                <Info className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <AlertDescription className="text-amber-800 dark:text-amber-200">
                  <strong>Android App Notice:</strong> Internet Identity login will open in your default browser. 
                  After completing authentication, you may need to manually return to this app.
                </AlertDescription>
              </Alert>
            </div>
          )}

          {!isAuthenticated && currentView === 'landing' && <LandingSection onNavigate={setCurrentView} isAndroid={isAndroid} />}
          {!isAuthenticated && currentView === 'plans' && <PlansPage />}
          
          {isAuthenticated && (
            <AuthGate>
              {currentView === 'chat' && <ChatPage />}
              {currentView === 'notes' && <NotesPage />}
              {currentView === 'plans' && <PlansPage />}
              {currentView === 'landing' && <ChatPage />}
            </AuthGate>
          )}
        </main>

        <footer className="border-t border-border/50 bg-card/50 backdrop-blur-sm py-6 mt-auto">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Study Avatar. Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>

        {showProfileSetup && <ProfileSetupDialog />}
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
