"use client";

import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function AccountPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-14rem)]">
            <p>Redirecting to login...</p>
        </div>
    );
  }

  return (
    <div className="container py-12 px-4 md:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-6 mb-8">
            <Avatar className="h-24 w-24">
                <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <h1 className="text-4xl font-bold font-headline">{user.name}</h1>
                <p className="text-lg text-muted-foreground">{user.email}</p>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Account Details</CardTitle>
                <CardDescription>Manage your account settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                    <Button variant="outline" disabled>Change Email</Button>
                </div>
                <Separator/>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-medium">Password</p>
                        <p className="text-sm text-muted-foreground">********</p>
                    </div>
                    <Button variant="outline" disabled>Change Password</Button>
                </div>
                 <Separator/>
                 <div className="flex justify-between items-center pt-4">
                    <p className="text-sm text-destructive">Log out of your account</p>
                    <Button variant="destructive" onClick={logout}>Log Out</Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
