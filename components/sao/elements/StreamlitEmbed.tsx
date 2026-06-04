import { MediaPlaceholder } from "./MediaPlaceholder";

// TODO: paste the deployed Streamlit URL to activate the live sandboxed embed.
const STREAMLIT_URL = "";

export function StreamlitEmbed() {
  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-black/15">
        {STREAMLIT_URL ? (
          <iframe
            src={STREAMLIT_URL}
            title="DriverAid live Streamlit demo"
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            allow="camera; microphone"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <MediaPlaceholder
            kind="embed"
            label="Embed DriverAid Streamlit App"
            hint="set STREAMLIT_URL in StreamlitEmbed.tsx"
            aspect="h-full"
            className="rounded-none border-0"
          />
        )}
      </div>
      <p className="mt-1.5 text-[11px] text-sao-ink2">
        Webcam demo runs client-side in a sandboxed iframe.
      </p>
    </div>
  );
}
