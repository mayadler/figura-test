import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type Status = "loading" | "valid" | "already" | "invalid" | "success" | "error";

const Unsubscribe = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      return;
    }

    const validate = async () => {
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const anonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
        const res = await fetch(
          `${supabaseUrl}/functions/v1/handle-email-unsubscribe?token=${token}`,
          { headers: { apikey: anonKey } }
        );
        const data = await res.json();
        if (data.valid === false && data.reason === "already_unsubscribed") {
          setStatus("already");
        } else if (data.valid) {
          setStatus("valid");
        } else {
          setStatus("invalid");
        }
      } catch {
        setStatus("invalid");
      }
    };
    validate();
  }, [token]);

  const handleUnsubscribe = async () => {
    try {
      const { data, error } = await supabase.functions.invoke("handle-email-unsubscribe", {
        body: { token },
      });
      if (error) throw error;
      if (data?.success) {
        setStatus("success");
      } else if (data?.reason === "already_unsubscribed") {
        setStatus("already");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-md text-center space-y-6">
        {status === "loading" && (
          <p className="text-muted-foreground text-sm">Verifying...</p>
        )}
        {status === "valid" && (
          <>
            <h1 className="text-foreground text-xl">Unsubscribe</h1>
            <p className="text-muted-foreground text-sm">
              Click below to unsubscribe from future emails.
            </p>
            <Button onClick={handleUnsubscribe} className="rounded-full px-8">
              Confirm Unsubscribe
            </Button>
          </>
        )}
        {status === "success" && (
          <>
            <h1 className="text-foreground text-xl">Unsubscribed</h1>
            <p className="text-muted-foreground text-sm">
              You've been successfully unsubscribed. You won't receive any more emails from us.
            </p>
          </>
        )}
        {status === "already" && (
          <>
            <h1 className="text-foreground text-xl">Already Unsubscribed</h1>
            <p className="text-muted-foreground text-sm">
              You've already been unsubscribed from our emails.
            </p>
          </>
        )}
        {status === "invalid" && (
          <>
            <h1 className="text-foreground text-xl">Invalid Link</h1>
            <p className="text-muted-foreground text-sm">
              This unsubscribe link is invalid or has expired.
            </p>
          </>
        )}
        {status === "error" && (
          <>
            <h1 className="text-foreground text-xl">Something went wrong</h1>
            <p className="text-muted-foreground text-sm">
              Please try again later.
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default Unsubscribe;
