"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import type { AnalyticsConfig } from "@/lib/cms";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (ev: string, data?: Record<string, unknown>) => void; page?: () => void };
  }
}

export default function AnalyticsScripts({
  config,
  cmsPublicUrl,
}: {
  config: AnalyticsConfig;
  cmsPublicUrl?: string;
}) {
  const pathname = usePathname();
  const cleanGtm = /^GTM-[A-Z0-9]+$/i.test(config.gtmId) ? config.gtmId : "";
  const cleanGa4 = /^G-[A-Z0-9]+$/i.test(config.ga4Id) ? config.ga4Id : "";
  const cleanMeta = /^[0-9]{8,24}$/.test(config.metaPixelId) ? config.metaPixelId : "";
  const cleanTiktok = /^[A-Z0-9]{8,32}$/i.test(config.tiktokPixelId) ? config.tiktokPixelId : "";
  const cleanClarity = /^[a-z0-9]{6,20}$/i.test(config.clarityId) ? config.clarityId : "";

  const endpoint = cmsPublicUrl ? `${cmsPublicUrl.replace(/\/$/, "")}/api/public/events` : "";

  // Catat pembukaan halaman ke analitik internal CMS & platform iklan
  useEffect(() => {
    if (!config.enabled) return;
    if (endpoint) {
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "page_view", path: pathname || "/" }),
        keepalive: true,
      }).catch(() => {});
    }
    window.gtag?.("event", "page_view", { page_path: pathname });
    window.fbq?.("track", "PageView");
    window.ttq?.page?.();
  }, [pathname, config.enabled, endpoint]);

  // Pelacak konversi SXO otomatis: klik tombol WhatsApp & pengiriman formulir
  useEffect(() => {
    if (!config.enabled) return;

    function sendInternal(type: string, label: string) {
      if (!endpoint) return;
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, path: window.location.pathname, label }),
        keepalive: true,
      }).catch(() => {});
    }

    function onClick(e: MouseEvent) {
      if (!config.trackWhatsAppClicks) return;
      const target = (e.target as HTMLElement | null)?.closest?.("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";
      if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        sendInternal("whatsapp_click", target.textContent?.trim().slice(0, 60) || "WhatsApp");
        window.dataLayer?.push({ event: "whatsapp_click", page_path: window.location.pathname });
        window.gtag?.("event", "generate_lead", { method: "whatsapp", page_path: window.location.pathname });
        window.fbq?.("track", "Contact", { content_name: "WhatsApp Besuki" });
        window.ttq?.track?.("Contact");
      }
    }

    function onSubmit(e: SubmitEvent) {
      if (!config.trackFormSubmits) return;
      const form = e.target as HTMLFormElement | null;
      if (!form || form.getAttribute("role") === "search") return;
      sendInternal("form_submit", window.location.pathname);
      window.dataLayer?.push({ event: "form_submit", page_path: window.location.pathname });
      window.gtag?.("event", "generate_lead", { method: "form", page_path: window.location.pathname });
      window.fbq?.("track", "Lead", { content_name: "Formulir Besuki" });
      window.ttq?.track?.("SubmitForm");
    }

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("submit", onSubmit, { capture: true });
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("submit", onSubmit, { capture: true });
    };
  }, [config.enabled, config.trackWhatsAppClicks, config.trackFormSubmits, endpoint]);

  if (!config.enabled) return null;

  return (
    <>
      {cleanGtm && (
        <>
          <Script id="besuki-gtm" strategy="afterInteractive">{`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${cleanGtm}');
          `}</Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${cleanGtm}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="gtm"
            />
          </noscript>
        </>
      )}

      {cleanGa4 && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${cleanGa4}`} strategy="afterInteractive" />
          <Script id="besuki-ga4" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${cleanGa4}', { send_page_view: false });
          `}</Script>
        </>
      )}

      {cleanMeta && (
        <Script id="besuki-meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${cleanMeta}');
          fbq('track', 'PageView');
        `}</Script>
      )}

      {cleanTiktok && (
        <Script id="besuki-tiktok-pixel" strategy="afterInteractive">{`
          !function (w, d, t) {
            w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
            ttq.load('${cleanTiktok}');
            ttq.page();
          }(window, document, 'ttq');
        `}</Script>
      )}

      {cleanClarity && (
        <Script id="besuki-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${cleanClarity}");
        `}</Script>
      )}
    </>
  );
}
