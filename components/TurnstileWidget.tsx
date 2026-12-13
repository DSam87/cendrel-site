"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Ref } from "react";

interface TurnstileApi {
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  getResponse: (id: string) => string | undefined;
  isExpired: (id: string) => boolean;
  reset: (id: string) => void;
  remove: (id: string) => void;
}

interface TurnstileRenderOptions {
  sitekey: string;
  action: "contact";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  "timeout-callback": () => void;
  "unsupported-callback": () => void;
  "response-field": false;
  "refresh-expired": "auto";
  retry: "never";
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface TurnstileHandle {
  getToken: () => string | undefined;
  reset: () => void;
}

interface TurnstileWidgetProps {
  siteKey: string;
  action: "contact";
  onReadyChange: (ready: boolean) => void;
  handleRef: Ref<TurnstileHandle>;
}

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const LOAD_ERROR = "The security check could not load.";
let scriptLoad: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
  if (scriptLoad) return scriptLoad;
  if (window.turnstile) return Promise.resolve(window.turnstile);

  scriptLoad = new Promise<TurnstileApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_URL}"]`);
    const script = existing ?? document.createElement("script");

    const finish = (api?: TurnstileApi) => {
      window.clearTimeout(timeout);
      script.removeEventListener("load", onLoad);
      script.removeEventListener("error", onError);
      if (api) {
        resolve(api);
        return;
      }
      script.remove();
      reject(new Error(LOAD_ERROR));
    };
    const onLoad = () => finish(window.turnstile);
    const onError = () => finish();
    const timeout = window.setTimeout(onError, 15_000);

    script.addEventListener("load", onLoad);
    script.addEventListener("error", onError);
    if (!existing) {
      script.async = true;
      script.src = SCRIPT_URL;
      document.head.appendChild(script);
    }
  }).catch((error: unknown) => {
    scriptLoad = undefined;
    throw error;
  });

  return scriptLoad;
}

export function TurnstileWidget({
  siteKey,
  action,
  onReadyChange,
  handleRef,
}: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widget = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const completed = useRef(false);
  const [issue, setIssue] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const setReady = useCallback((ready: boolean) => {
    completed.current = ready;
    onReadyChange(ready);
  }, [onReadyChange]);

  useImperativeHandle(handleRef, () => ({
    getToken: () => {
      const current = widget.current;
      if (!current || !completed.current) return;
      try {
        if (!current.api.isExpired(current.id)) {
          const token = current.api.getResponse(current.id);
          if (token) return token;
        }
      } catch {
        setIssue("The security check could not be read.");
      }
      setReady(false);
    },
    reset: () => {
      setReady(false);
      const current = widget.current;
      if (!current) return;
      try {
        setIssue(null);
        current.api.reset(current.id);
      } catch {
        setIssue("The security check could not restart.");
      }
    },
  }), [setReady]);

  useEffect(() => {
    let active = true;
    const showIssue = (message: string) => {
      if (!active) return;
      setReady(false);
      setIssue(message);
    };

    void loadTurnstile().then((api) => {
      const container = containerRef.current;
      if (!active || !container) return;
      setReady(false);
      const id = api.render(container, {
        sitekey: siteKey,
        action,
        "response-field": false,
        "refresh-expired": "auto",
        retry: "never",
        callback: (token) => {
          if (!active) return;
          setIssue(null);
          setReady(Boolean(token));
        },
        "expired-callback": () => {
          if (active) setReady(false);
        },
        "error-callback": () => {
          showIssue("The security check failed.");
        },
        "timeout-callback": () => showIssue("The security check timed out."),
        "unsupported-callback": () => showIssue("This browser could not run the security check."),
      });
      if (!id) throw new Error(LOAD_ERROR);
      widget.current = { api, id };
    }).catch(() => showIssue(LOAD_ERROR));

    return () => {
      active = false;
      completed.current = false;
      const current = widget.current;
      widget.current = null;
      if (current) current.api.remove(current.id);
    };
  }, [action, attempt, setReady, siteKey]);

  return (
    <>
      <div className="mx-auto flex justify-center" ref={containerRef} />
      {issue && (
        <div className="text-center text-sm">
          <p role="alert" className="text-red-400">{issue}</p>
          <button
            type="button"
            className="link-underline mt-2 font-semibold text-off-white"
            onClick={() => {
              setIssue(null);
              setAttempt((current) => current + 1);
            }}
          >
            Retry security check
          </button>
        </div>
      )}
    </>
  );
}
