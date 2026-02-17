import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, BookOpen, Sparkles, ArrowRight, Download, Smartphone } from 'lucide-react';
import LoginButton from '../components/auth/LoginButton';

interface LandingSectionProps {
  onNavigate: (view: 'plans') => void;
  isAndroid?: boolean;
}

export default function LandingSection({ onNavigate, isAndroid = false }: LandingSectionProps) {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6 py-12">
        <div className="flex justify-center mb-6">
          <img
            src="/assets/generated/study-avatar-logo.dim_512x512.png"
            alt="Study Avatar"
            className="w-32 h-32 rounded-2xl shadow-warm"
          />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight">
          Your Intelligent Study Companion
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Meet your AI study avatar that learns from your notes and helps you master any subject
          with personalized Q&A sessions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <LoginButton />
          <Button variant="outline" onClick={() => onNavigate('plans')} className="gap-2">
            View Plans
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Android APK Download CTA - Only show on web, not in Android app */}
        {!isAndroid && (
          <div className="pt-8">
            <Card className="max-w-md mx-auto border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
              <CardHeader className="text-center pb-3">
                <div className="flex justify-center mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-lg">Get the Android App</CardTitle>
                <CardDescription>
                  Download and install Study Avatar on your Android device
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button asChild size="lg" className="gap-2 w-full">
                  <a href="/downloads/study-avatar-debug.apk" download>
                    <Download className="w-4 h-4" />
                    Download Android APK
                  </a>
                </Button>
                <p className="text-xs text-muted-foreground mt-3">
                  Debug build for testing • Minimum Android 5.1 (API 22)
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Message for users already on Android */}
        {isAndroid && (
          <div className="pt-8">
            <Card className="max-w-md mx-auto border-2 border-accent/20 bg-accent/5">
              <CardContent className="text-center py-6">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  You're already using the Android app! 🎉
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <Card className="border-2 hover:shadow-warm transition-shadow">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
              <MessageSquare className="w-6 h-6 text-primary" />
            </div>
            <CardTitle>AI Avatar Q&A</CardTitle>
            <CardDescription>
              Ask questions and get intelligent answers based on your study materials
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-2 hover:shadow-warm transition-shadow">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2">
              <BookOpen className="w-6 h-6 text-accent" />
            </div>
            <CardTitle>Smart Notes</CardTitle>
            <CardDescription>
              Organize your study notes and cards with tags for easy retrieval
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="border-2 hover:shadow-warm transition-shadow">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-2">
              <Sparkles className="w-6 h-6 text-secondary" />
            </div>
            <CardTitle>Tiered Plans</CardTitle>
            <CardDescription>
              Choose from Pro, Hack, or Insano plans to unlock more features
            </CardDescription>
          </CardHeader>
        </Card>
      </section>

      {/* Pricing Preview */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-3xl font-bold text-foreground">Simple, Transparent Pricing</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Start free and upgrade when you need more power. All plans include avatar Q&A and smart notes.
        </p>
        <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto pt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Pro</CardTitle>
              <div className="text-3xl font-bold text-primary">R$30<span className="text-base font-normal text-muted-foreground">/mês</span></div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Enhanced features for serious students</p>
            </CardContent>
          </Card>
          <Card className="border-primary border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Hack</CardTitle>
              <div className="text-3xl font-bold text-primary">R$40<span className="text-base font-normal text-muted-foreground">/mês</span></div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Advanced tools + collections</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Insano</CardTitle>
              <div className="text-3xl font-bold text-primary">R$140<span className="text-base font-normal text-muted-foreground">/mês</span></div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Maximum limits + analytics</p>
            </CardContent>
          </Card>
        </div>
        <Button onClick={() => onNavigate('plans')} size="lg" className="gap-2">
          See All Features
          <ArrowRight className="w-4 h-4" />
        </Button>
      </section>

      {/* CTA */}
      <section
        className="relative rounded-2xl overflow-hidden p-12 text-center"
        style={{
          backgroundImage: 'url(/assets/generated/study-bg-warm.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        <div className="relative space-y-4">
          <h2 className="text-3xl font-bold text-foreground">Ready to Transform Your Study Routine?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Join students who are learning smarter with their personal AI study avatar.
          </p>
          <LoginButton />
        </div>
      </section>
    </div>
  );
}
