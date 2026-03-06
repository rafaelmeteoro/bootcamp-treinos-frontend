"use client";

import { authClient } from "@/app/_lib/auth-client";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "./google-icon";

export const LoginButton = () => {
  const handleLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      console.error(error);
    }
  };

  return (
    <Button
      onClick={handleLogin}
      className="w-full rounded-full bg-background text-foreground hover:bg-background/90 h-12 gap-3 text-base font-semibold shadow-sm"
    >
      <GoogleIcon />
      Fazer login com Google
    </Button>
  );
};
