'use client';
import { useAuth } from '@/context/AuthContext';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from '../ui/skeleton';

export function UserProfile() {
    const { user, loading } = useAuth();
    
    if (loading) {
      return (
        <div className="flex items-center space-x-4">
          <Skeleton className="h-12 w-12 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[150px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      )
    }

    if (!user) return null;

    const getInitials = (name: string | null | undefined) => {
      if (!name) return user.email?.[0].toUpperCase() ?? 'U';
      const names = name.split(' ');
      if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
      }
      return name[0].toUpperCase();
    }

    return (
        <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12">
                <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                <AvatarFallback className="text-lg">
                    {getInitials(user.displayName)}
                </AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold text-lg">{user.displayName ?? 'Welcome'}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
        </div>
    )
}
