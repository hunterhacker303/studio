import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, HardHat, UserCog } from 'lucide-react';
import { WasteWiseLogo } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="mb-8 text-center">
        <WasteWiseLogo className="h-24 w-24 mx-auto mb-4 text-primary" />
        <h1 className="text-4xl font-bold font-headline text-primary">
          Welcome to WasteWise
        </h1>
        <p className="text-muted-foreground mt-2">
          Your partner in building a cleaner, greener city.
        </p>
      </div>

      <Card className="w-full max-w-md shadow-lg border-none bg-transparent">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-headline">Select Your Role to Continue</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Button asChild size="lg" className="w-full justify-start h-16 text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/citizen">
              <Users className="mr-4 h-6 w-6" /> Citizen
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full justify-start h-16 text-lg">
            <Link href="/worker">
              <HardHat className="mr-4 h-6 w-6" /> Worker
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full justify-start h-16 text-lg">
            <Link href="/admin">
              <UserCog className="mr-4 h-6 w-6" /> Admin
            </Link>
          </Button>
        </CardContent>
      </Card>
      <p className="text-center text-muted-foreground text-sm mt-8">
      Our mission is to keep cities clean, reduce environmental impact, and promote sustainable living through technology and community participation.
      </p>
    </div>
  );
}
