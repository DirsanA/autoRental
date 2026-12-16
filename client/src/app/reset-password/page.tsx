"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function ResetPasswordFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="mt-4 text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}

function ResetPasswordRedirectContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const url = token
      ? `/auth/reset-password?token=${encodeURIComponent(token)}`
      : "/auth/reset-password";
    router.replace(url);
  }, [router, searchParams]);

  return <ResetPasswordFallback />;
}

export default function ResetPasswordRedirect() {
  return (
    <Suspense fallback={<ResetPasswordFallback />}>
      <ResetPasswordRedirectContent />
    </Suspense>
  );
}
