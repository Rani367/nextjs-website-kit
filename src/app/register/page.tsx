import { RegisterForm } from '@/components/features/auth/RegisterForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader>
          <CardTitle>Create Account</CardTitle>
          <CardDescription>
            Register to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
          <p className="text-sm text-muted-foreground text-center mt-4">
            Already have an account?{' '}
            <Link href="/login" className="text-primary hover:underline">
              Login here
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
