import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserProfile } from '@/components/auth/UserProfile';


export default function Home() {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex flex-1 items-center justify-center p-4 md:p-8">
          <div className="w-full max-w-lg">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome to AuthFlow</CardTitle>
                <CardDescription>
                  You are successfully logged in. This is your dashboard.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <UserProfile />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
