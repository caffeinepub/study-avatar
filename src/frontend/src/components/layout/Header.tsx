import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../../hooks/useCurrentUserProfile';
import { useGetCallerSubscriptionStatus } from '../../hooks/useSubscription';
import LoginButton from '../auth/LoginButton';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, BookOpen, CreditCard, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

type View = 'landing' | 'chat' | 'notes' | 'plans';

interface HeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

export default function Header({ currentView, onNavigate }: HeaderProps) {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: subscription } = useGetCallerSubscriptionStatus();
  const { theme, setTheme } = useTheme();
  const isAuthenticated = !!identity;

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate(isAuthenticated ? 'chat' : 'landing')}
              className="flex items-center gap-3 group"
            >
              <img
                src="/assets/generated/study-avatar-logo.dim_512x512.png"
                alt="Study Avatar"
                className="w-10 h-10 rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
              />
              <span className="text-xl font-bold text-foreground hidden sm:inline">
                Study Avatar
              </span>
            </button>

            {isAuthenticated && (
              <nav className="hidden md:flex items-center gap-2">
                <Button
                  variant={currentView === 'chat' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onNavigate('chat')}
                  className="gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </Button>
                <Button
                  variant={currentView === 'notes' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onNavigate('notes')}
                  className="gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  Notes
                </Button>
                <Button
                  variant={currentView === 'plans' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => onNavigate('plans')}
                  className="gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Plans
                </Button>
              </nav>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated && userProfile && (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  {userProfile.name}
                </span>
                {subscription?.isActive && (
                  <Badge variant="secondary" className="text-xs">
                    {subscription.plan}
                  </Badge>
                )}
                {!subscription?.isActive && (
                  <Badge variant="outline" className="text-xs">
                    Free
                  </Badge>
                )}
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            <LoginButton />
          </div>
        </div>

        {isAuthenticated && (
          <nav className="flex md:hidden items-center gap-2 mt-3 pt-3 border-t border-border/50">
            <Button
              variant={currentView === 'chat' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('chat')}
              className="gap-2 flex-1"
            >
              <MessageSquare className="w-4 h-4" />
              Chat
            </Button>
            <Button
              variant={currentView === 'notes' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('notes')}
              className="gap-2 flex-1"
            >
              <BookOpen className="w-4 h-4" />
              Notes
            </Button>
            <Button
              variant={currentView === 'plans' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onNavigate('plans')}
              className="gap-2 flex-1"
            >
              <CreditCard className="w-4 h-4" />
              Plans
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
