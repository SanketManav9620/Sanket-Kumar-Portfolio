import { ImageResponse } from "next/og";

// The card people see when the portfolio link is shared on LinkedIn,
// WhatsApp, Slack or X. Rendered once at build time.
export const alt = "Sanket Kumar, Full-Stack Developer: live projects, 9.05 CGPA, 400+ DSA problems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BEIGE = "#DCC9AE";
const BEIGE_DEEP = "#CFB998";
const INK = "#2B1E16";
const BROWN = "#4E3F33";
const CREAM = "#F5EBE0";
const BURGUNDY = "#B23A5B";
const BURGUNDY_DARK = "#4A0E17";

/** Fetch just the glyphs we need from Google Fonts; fall back to the default font offline. */
async function loadFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

const sticker = (rotate: number, background: string, color: string) =>
  ({
    display: "flex",
    alignItems: "center",
    padding: "10px 18px",
    background,
    color,
    border: "3px solid #000",
    boxShadow: "5px 5px 0 #000",
    transform: `rotate(${rotate}deg)`,
    fontSize: 22,
    letterSpacing: 1,
  }) as const;

export default async function OpenGraphImage() {
  const name = "SANKET KUMAR";
  const mono =
    "SOFTWARE DEVELOPER FULL-STACK • BACKEND • APPLIED AI 9.05 CGPA 400+ DSA LIVE PROJECTS ProResume AI OutSkill Mailer Reel Food NK Enterprises Open to SDE roles '27 ·>";

  const [poster, jetbrains] = await Promise.all([
    loadFont("Bowlby+One+SC", name),
    loadFont("JetBrains+Mono:wght@700", mono),
  ]);

  const fonts = [
    poster && { name: "Poster", data: poster, style: "normal" as const, weight: 400 as const },
    jetbrains && { name: "Mono", data: jetbrains, style: "normal" as const, weight: 700 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; style: "normal"; weight: 400 | 700 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: `linear-gradient(135deg, #E4D3BA 0%, ${BEIGE} 55%, ${BEIGE_DEEP} 100%)`,
          color: INK,
          fontFamily: "Mono",
          position: "relative",
        }}
      >
        {/* Top row: role tag + availability */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={sticker(-2, CREAM, INK)}>SOFTWARE DEVELOPER</div>
          <div style={{ ...sticker(2, BURGUNDY_DARK, "#F28EA9"), gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#F28EA9" }} />
            OPEN TO SDE ROLES &apos;27
          </div>
        </div>

        {/* Name */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Poster",
              fontSize: 124,
              lineHeight: 0.95,
              letterSpacing: 3,
              color: INK,
              textShadow: `5px 5px 0 ${BURGUNDY}`,
            }}
          >
            {name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 28,
              color: "#5C4636",
              letterSpacing: 2,
            }}
          >
            <span style={{ color: BURGUNDY, marginRight: 14 }}>{">>"}</span>
            FULL-STACK • BACKEND • APPLIED AI
          </div>
        </div>

        {/* Bottom: live projects strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 26px",
            background: BROWN,
            color: CREAM,
            borderRadius: 18,
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "#4ADE80",
                boxShadow: "0 0 10px #4ADE80",
              }}
            />
            <span style={{ color: "#B9F6C9" }}>LIVE PROJECTS</span>
            <span style={{ color: "#E8D5C4" }}>
              ProResume AI · OutSkill Mailer · Reel Food · NK Enterprises
            </span>
          </div>
        </div>

        {/* Stickers on the right */}
        <div
          style={{
            position: "absolute",
            top: 150,
            right: 80,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 26,
          }}
        >
          <div style={sticker(-6, CREAM, INK)}>9.05 CGPA</div>
          <div style={sticker(5, BURGUNDY, "#FFFFFF")}>400+ DSA</div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
