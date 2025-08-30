import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CircleDollarSign,
  Fingerprint,
  Rocket,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function LandingPage() {
  const features = [
    {
      icon: <Fingerprint className="h-8 w-8 text-primary" />,
      title: 'Passkey Wallets',
      description:
        'CDP Wallet for secure, account-abstraction wallets and optional gas sponsorship.',
      tech: 'CDP Wallet',
    },
    {
      icon: <CircleDollarSign className="h-8 w-8 text-primary" />,
      title: 'Fiat Onramp',
      description:
        'Buy USDC directly on Base into the escrow using Coinbase Onramp.',
      tech: 'Onramp',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Automated Rules',
      description:
        'A CDP x402 agent on Bazaar automates rule-based disbursements.',
      tech: 'x402 Agent',
    },
    {
      icon: <Rocket className="h-8 w-8 text-primary" />,
      title: 'Built on Base',
      description:
        'All contracts and operations are deployed on the Base L2 for speed and low cost.',
      tech: 'Base',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tighter">SmartAid UPI</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard">
            Launch App <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
          <Badge variant="outline" className="mb-4">
            Transparent Conditional Aid
          </Badge>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 font-headline">
            Revolutionizing Crisis Response
          </h2>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            SmartAid UPI delivers funds directly to those in need, triggered by
            real-world events. Transparent, fast, and secure, powered by
            Coinbase and Base.
          </p>
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Explore Campaigns <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </section>

        <section
          id="features"
          className="bg-secondary/50 py-16 md:py-24"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold font-headline">
                Powered by Cutting-Edge Tech
              </h3>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                We leverage the best of Coinbase's developer platform to ensure
                every donation is secure, transparent, and impactful.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                    <Badge variant="secondary" className="mt-4">
                      {feature.tech}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                    <Image
                        src="https://picsum.photos/800/600"
                        alt="Transparency Dashboard"
                        width={800}
                        height={600}
                        data-ai-hint="data visualization"
                        className="rounded-lg shadow-2xl"
                    />
                </div>
                <div className="md:w-1/2">
                    <h3 className="text-3xl md:text-4xl font-bold font-headline mb-4">Full Transparency, End-to-End</h3>
                    <p className="text-muted-foreground text-lg mb-6">
                        Follow every dollar from donation to disbursement. Our public dashboards, powered by The Graph, provide a real-time, immutable record of all transactions. Proofs and receipts are stored on IPFS for permanent verifiability.
                    </p>
                    <Button variant="outline" asChild>
                        <Link href="/transparency">
                            View Transparency Hub <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>

        <section className="bg-secondary/50 py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">
                  How We Use Coinbase
                </CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p>
                  We use <strong>CDP Wallet</strong> for passkey,
                  account-abstraction wallets and optional gas sponsorship;{' '}
                  <strong>Coinbase Onramp</strong> to buy USDC directly on{' '}
                  <strong>Base</strong> into the escrow;{' '}
                  <strong>Coinbase Commerce</strong> (optional) to accept
                  card/UPI with webhook-verified receipts;{' '}
                  <strong>Sign in with Coinbase</strong> (optional) for
                  identity-linked receipts; and a{' '}
                  <strong>CDP x402 agent</strong> published on{' '}
                  <strong>Bazaar</strong> to automate rule-based
                  disbursements. All contracts are deployed on{' '}
                  <strong>Base</strong>.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} SmartAid UPI. A Crisis Coders Project.</p>
      </footer>
    </div>
  );
}
