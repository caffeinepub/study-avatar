import { useState } from 'react';
import { useAskAvatarQuestion } from '../hooks/useChatSession';
import { useGetActivePlanEntitlements } from '../hooks/useEntitlements';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Send, Loader2, AlertCircle } from 'lucide-react';
import AvatarHeader from '../components/chat/AvatarHeader';
import UpsellDialog from '../components/gating/UpsellDialog';
import AnalyticsPanel from './AnalyticsPanel';

interface Message {
  id: string;
  role: 'user' | 'avatar';
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [showUpsell, setShowUpsell] = useState(false);
  const [upsellMessage, setUpsellMessage] = useState('');
  
  const askQuestion = useAskAvatarQuestion();
  const { data: entitlements } = useGetActivePlanEntitlements();
  
  const hasInsano = entitlements?.includes('priority_support') || false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || askQuestion.isPending) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const answer = await askQuestion.mutateAsync(input.trim());
      const avatarMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'avatar',
        content: answer,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, avatarMessage]);
    } catch (error: any) {
      if (error.message?.includes('must have an active plan')) {
        setUpsellMessage('You need an active subscription to use the study avatar. Upgrade to start asking questions!');
        setShowUpsell(true);
      } else if (error.message?.includes('does not include')) {
        setUpsellMessage('Your current plan doesn\'t include study avatar access. Upgrade to unlock this feature!');
        setShowUpsell(true);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'avatar',
          content: `Sorry, I encountered an error: ${error.message}`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="h-[calc(100vh-12rem)] flex flex-col">
            <CardHeader className="border-b">
              <AvatarHeader isSpeaking={askQuestion.isPending} />
            </CardHeader>
            
            <CardContent className="flex-1 p-0 flex flex-col">
              <ScrollArea className="flex-1 p-6">
                {messages.length === 0 ? (
                  <div className="text-center py-12 space-y-4">
                    <img
                      src="/assets/generated/study-avatar-neutral.dim_512x512.png"
                      alt="Study Avatar"
                      className="w-32 h-32 mx-auto rounded-full shadow-warm"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        Hi! I'm your study avatar 👋
                      </h3>
                      <p className="text-muted-foreground mt-2">
                        Ask me anything about your study materials and I'll help you learn!
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          message.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {message.role === 'avatar' && (
                          <img
                            src="/assets/generated/study-avatar-neutral.dim_512x512.png"
                            alt="Avatar"
                            className="w-8 h-8 rounded-full flex-shrink-0"
                          />
                        )}
                        <div
                          className={`rounded-2xl px-4 py-3 max-w-[80%] ${
                            message.role === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted text-foreground'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        </div>
                      </div>
                    ))}
                    {askQuestion.isPending && (
                      <div className="flex gap-3 justify-start">
                        <img
                          src="/assets/generated/study-avatar-speaking.dim_512x512.png"
                          alt="Avatar"
                          className="w-8 h-8 rounded-full flex-shrink-0"
                        />
                        <div className="rounded-2xl px-4 py-3 bg-muted">
                          <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </ScrollArea>

              <div className="p-4 border-t">
                <form onSubmit={handleSubmit} className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question about your studies..."
                    disabled={askQuestion.isPending}
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    disabled={!input.trim() || askQuestion.isPending}
                    size="icon"
                  >
                    {askQuestion.isPending ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              The avatar learns from your study notes. Add more notes to get better answers!
            </AlertDescription>
          </Alert>

          {hasInsano && <AnalyticsPanel messagesCount={messages.length} />}
        </div>
      </div>

      <UpsellDialog
        open={showUpsell}
        onOpenChange={setShowUpsell}
        message={upsellMessage}
      />
    </div>
  );
}
