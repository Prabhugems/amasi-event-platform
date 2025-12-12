import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Card, StatsCard } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Calendar,
  Users,
  Award,
  Truck,
  ChevronRight,
  CheckCircle2,
  FileText,
  QrCode,
  Mail,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary-50/30 dark:to-primary-950/20">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo />
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/address"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Address Form
            </Link>
            <Link
              href="/certificate/verify"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Verify Certificate
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="premium" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Background decorations */}
        <div className="absolute inset-0 bg-mesh opacity-50" />
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge variant="soft-primary" className="mb-6 animate-fade-in">
              <span className="mr-1">✨</span> Trusted by 17,000+ Members
            </Badge>
            
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl animate-slide-in-bottom">
              <span className="text-gradient">AMASI</span> Event
              <br />
              Management Platform
            </h1>
            
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl animate-slide-in-bottom delay-100">
              Streamlined management for medical skill courses, convocations, 
              certificates, and dispatch. Everything you need in one platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-in-bottom delay-200">
              <Link href="/address/convocation-2026">
                <Button variant="premium" size="xl" rightIcon={<ChevronRight className="h-5 w-5" />}>
                  Submit Address for Certificate
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" size="xl">
                  Go to Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Members"
              value="17,000+"
              description="Active AMASI members"
              icon={<Users className="h-5 w-5" />}
              variant="primary"
            />
            <StatsCard
              title="Skill Courses"
              value="120+"
              description="FMAS, MMAS, DiPMAS courses"
              icon={<Calendar className="h-5 w-5" />}
              variant="success"
            />
            <StatsCard
              title="Certificates Issued"
              value="8,500+"
              description="Since 2018"
              icon={<Award className="h-5 w-5" />}
              variant="warning"
            />
            <StatsCard
              title="Dispatches"
              value="6,200+"
              description="Certificates delivered"
              icon={<Truck className="h-5 w-5" />}
              variant="default"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <Badge variant="outline" className="mb-4">
              Features
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive tools for managing the entire event lifecycle
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                variant="premium"
                className="group animate-slide-in-bottom"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-primary/10 p-3 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Quick Actions
            </h2>
            <p className="text-muted-foreground">
              Common tasks for members and administrators
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            <Link href="/address/convocation-2026" className="group">
              <Card variant="interactive" padding="lg">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-primary/10 p-4 text-primary">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Address Collection
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Submit your address for certificate dispatch
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            </Link>

            <Link href="/certificate/verify" className="group">
              <Card variant="interactive" padding="lg">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-success-100 p-4 text-success-600 dark:bg-success-500/20 dark:text-success-400">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Verify Certificate
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Verify the authenticity of a certificate
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            </Link>

            <Link href="/dashboard" className="group">
              <Card variant="interactive" padding="lg">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-warning-100 p-4 text-warning-600 dark:bg-warning-500/20 dark:text-warning-400">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      Admin Dashboard
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Manage events, participants & dispatch
                    </p>
                  </div>
                  <ChevronRight className="h-5 w-5 ml-auto text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Logo variant="icon" />
              <div>
                <p className="font-semibold">AMASI Event Platform</p>
                <p className="text-sm text-muted-foreground">
                  Association of Minimal Access Surgeons of India
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="mailto:support@amasi.org" className="hover:text-foreground transition-colors flex items-center gap-1">
                <Mail className="h-4 w-4" />
                Support
              </Link>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} AMASI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: 'Event Management',
    description: 'Create and manage skill courses, conferences, and convocations with ease.',
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    title: 'Participant Tracking',
    description: 'Import, search, and manage thousands of participants effortlessly.',
    icon: <Users className="h-5 w-5" />,
  },
  {
    title: 'Address Collection',
    description: 'Collect verified addresses for certificate dispatch with smart forms.',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: 'Certificate Generation',
    description: 'Generate professional certificates with QR verification codes.',
    icon: <Award className="h-5 w-5" />,
  },
  {
    title: 'Dispatch Management',
    description: 'Track shipments, manage returns, and send automated notifications.',
    icon: <Truck className="h-5 w-5" />,
  },
  {
    title: 'Check-in Kiosk',
    description: 'Fast QR-based check-in with automatic badge printing.',
    icon: <QrCode className="h-5 w-5" />,
  },
];
