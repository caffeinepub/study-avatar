import { useGetAvailablePlans, useGetCallerSubscriptionStatus } from '../hooks/useSubscription';
import { useStartSubscription, useCancelSubscription } from '../hooks/useSubscriptionActions';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Check, Loader2, AlertCircle, Crown } from 'lucide-react';
import { toast } from 'sonner';

const PLAN_FEATURES = {
  Free: [
    '5 avatar questions per day',
    'Up to 10 study notes',
    'Basic note organization',
  ],
  Pro: [
    '50 avatar questions per day',
    'Up to 100 study notes',
    'Advanced note organization',
    'Priority avatar responses',
  ],
  Hack: [
    '200 avatar questions per day',
    'Up to 500 study notes',
    'Note collections',
    'Advanced search & filters',
    'Priority support',
  ],
  Insano: [
    'Unlimited avatar questions',
    'Unlimited study notes',
    'All Hack features',
    'Study analytics dashboard',
    'Premium support',
    'Early access to new features',
  ],
};

const PLAN_BADGES: Record<string, string> = {
  Pro: '/assets/generated/plan-badge-pro.dim_256x256.png',
  Hack: '/assets/generated/plan-badge-hack.dim_256x256.png',
  Insano: '/assets/generated/plan-badge-insano.dim_256x256.png',
};

export default function PlansPage() {
  const { identity } = useInternetIdentity();
  const { data: plans, isLoading: plansLoading } = useGetAvailablePlans();
  const { data: subscription } = useGetCallerSubscriptionStatus();
  const startSubscription = useStartSubscription();
  const cancelSubscription = useCancelSubscription();

  const isAuthenticated = !!identity;
  const currentPlan = subscription?.isActive ? subscription.plan : 'Free';

  const handleSubscribe = async (planName: string) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to subscribe');
      return;
    }

    try {
      await startSubscription.mutateAsync(planName);
      toast.success(`Successfully subscribed to ${planName}!`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to subscribe');
    }
  };

  const handleCancel = async () => {
    try {
      await cancelSubscription.mutateAsync();
      toast.success('Subscription canceled successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel subscription');
    }
  };

  if (plansLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="text-center space-y-4 mb-12">
        <div className="flex justify-center mb-4">
          <img
            src="/assets/generated/study-avatar-logo.dim_512x512.png"
            alt="Study Avatar"
            className="w-20 h-20 rounded-xl shadow-warm"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          Choose Your Study Plan
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Unlock more features and supercharge your learning with our flexible subscription plans
        </p>
        {subscription?.isActive && (
          <Badge variant="secondary" className="text-sm">
            Current Plan: {currentPlan}
          </Badge>
        )}
      </div>

      {!isAuthenticated && (
        <Alert className="mb-8 max-w-2xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Sign in to subscribe to a plan and unlock all features
          </AlertDescription>
        </Alert>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Free Plan */}
        <Card className={currentPlan === 'Free' ? 'border-primary border-2' : ''}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">Free</CardTitle>
                <div className="text-3xl font-bold text-foreground mt-2">
                  R$0<span className="text-base font-normal text-muted-foreground">/mês</span>
                </div>
              </div>
              {currentPlan === 'Free' && (
                <Badge variant="secondary">Current</Badge>
              )}
            </div>
            <CardDescription>Perfect for getting started</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {PLAN_FEATURES.Free.map((feature) => (
                <li key={feature} className="flex gap-2 text-sm">
                  <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Paid Plans */}
        {plans?.map((plan) => {
          const isCurrentPlan = currentPlan === plan.name;
          const features = PLAN_FEATURES[plan.name as keyof typeof PLAN_FEATURES] || [];
          const priceInReais = Number(plan.monthlyPrice) / 100;

          return (
            <Card
              key={plan.name}
              className={`${isCurrentPlan ? 'border-primary border-2' : ''} ${
                plan.name === 'Hack' ? 'relative overflow-hidden' : ''
              }`}
            >
              {plan.name === 'Hack' && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                  POPULAR
                </div>
              )}
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      {plan.name === 'Insano' && <Crown className="w-5 h-5 text-primary" />}
                    </div>
                    <div className="text-3xl font-bold text-primary mt-2">
                      R${priceInReais}
                      <span className="text-base font-normal text-muted-foreground">/mês</span>
                    </div>
                  </div>
                  {PLAN_BADGES[plan.name] && (
                    <img
                      src={PLAN_BADGES[plan.name]}
                      alt={plan.name}
                      className="w-12 h-12"
                    />
                  )}
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm">
                      <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {isAuthenticated && (
                  <>
                    {isCurrentPlan ? (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={handleCancel}
                        disabled={cancelSubscription.isPending}
                      >
                        {cancelSubscription.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Canceling...
                          </>
                        ) : (
                          'Cancel Plan'
                        )}
                      </Button>
                    ) : (
                      <Button
                        className="w-full"
                        onClick={() => handleSubscribe(plan.name)}
                        disabled={startSubscription.isPending}
                      >
                        {startSubscription.isPending ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Subscribing...
                          </>
                        ) : (
                          'Subscribe'
                        )}
                      </Button>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="text-center text-sm text-muted-foreground space-y-2">
        <p>All plans can be canceled anytime. No hidden fees.</p>
        <p>Prices are in Brazilian Reais (BRL).</p>
      </div>
    </div>
  );
}
