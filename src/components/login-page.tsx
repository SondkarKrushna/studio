'use client';

import { useAuth, useUser } from '@/firebase';
import { initiateEmailSignIn } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { Button } from './ui/button';
import Spinner from './ui/spinner';
import { Logo } from './icons/logo';
import { signInWithPopup, GoogleAuthProvider, GithubAuthProvider } from 'firebase/auth';

function GoogleIcon() {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
        <path d="M20.94 11c-.04-.69-.1-1.39-.1-2.1C20.8 4.9 16.82 1 12 1S3.2 4.9 3.2 8.9c0 .71.06 1.41.1 2.1H12v1.8H7.16c.36 2.33 2.32 4.1 4.84 4.1 2.09 0 3.86-1.34 4.5-3.19h-2.9v-1.8h7.2c.08.5.12 1 .12 1.51 0 3.82-2.18 6.9-5.46 6.9-3.61 0-6.57-2.92-6.57-6.5S8.39 5.4 12 5.4s6.57 2.92 6.57 6.5c0 .36-.02.72-.05 1.1H12v-1.8h8.94z" fill="currentColor"/>
      </svg>
    )
}

function GithubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" fill="currentColor"/>
    </svg>
  )
}


export default function LoginPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/home');
    }
  }, [user, router]);

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Error signing in with Google', error);
    }
  };

  const handleGitHubSignIn = async () => {
    const provider = new GithubAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Error signing in with GitHub', error);
    }
  }

  if (isUserLoading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <main className="flex h-screen w-full flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-xl border bg-card p-8 text-center shadow-lg">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Logo className="h-12 w-12 text-primary" />
        </div>
        <h1 className="font-headline text-3xl font-bold">Welcome to EmotiLearn</h1>
        <p className="mt-2 text-muted-foreground">
          Your personal AI-powered learning companion.
        </p>
        <div className="mt-8 flex flex-col gap-4">
            <Button
            onClick={handleGoogleSignIn}
            disabled={isUserLoading}
            className="w-full"
            size="lg"
            >
            {isUserLoading ? (
                <Spinner />
            ) : (
                <>
                <GoogleIcon />
                Sign in with Google
                </>
            )}
            </Button>
            <Button
            onClick={handleGitHubSignIn}
            disabled={isUserLoading}
            className="w-full"
            size="lg"
            variant="secondary"
            >
            {isUserLoading ? (
                <Spinner />
            ) : (
                <>
                <GithubIcon />
                Sign in with GitHub
                </>
            )}
            </Button>
        </div>
      </div>
    </main>
  );
}
