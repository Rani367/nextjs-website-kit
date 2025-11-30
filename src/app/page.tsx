import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold tracking-tight">
            Next.js Website Kit
          </h1>
          <p className="text-xl text-muted-foreground">
            A scalable starter kit with authentication, database abstraction, and comprehensive tooling
          </p>

          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/login">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">Admin Panel</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <Card>
              <CardHeader>
                <CardTitle>Authentication</CardTitle>
                <CardDescription>
                  JWT-based auth with secure session management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>User registration & login</li>
                  <li>HTTP-only cookies</li>
                  <li>Password hashing with bcrypt</li>
                  <li>Admin panel access</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Database</CardTitle>
                <CardDescription>
                  PostgreSQL with automatic environment detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Vercel Postgres support</li>
                  <li>Local development with pg</li>
                  <li>Migration system</li>
                  <li>Connection pooling</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Developer Tools</CardTitle>
                <CardDescription>
                  Comprehensive tooling and validation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>Vitest testing framework</li>
                  <li>Pre-deploy validation</li>
                  <li>TypeScript strict mode</li>
                  <li>ESLint configuration</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 p-6 bg-muted rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Quick Start</h2>
            <div className="text-left max-w-2xl mx-auto space-y-2 font-mono text-sm">
              <p className="text-muted-foreground"># Install dependencies</p>
              <p>pnpm install</p>
              <p className="text-muted-foreground mt-4"># Start development server</p>
              <p>pnpm run dev</p>
              <p className="text-muted-foreground mt-4"># Run tests</p>
              <p>pnpm test</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
