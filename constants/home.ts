// Copy for the home page. Icons are named here and drawn by <FeatureIcon>, so
// this file stays plain data with no markup in it.
export type FeatureIconName =
  | "screen"
  | "music"
  | "camera"
  | "captions"
  | "lock"
  | "scissors"
  | "zap"
  | "keyboard"
  | "wave"
  | "library"
  | "youtube";

export interface Feature {
  title: string;
  description: string;
  icon: FeatureIconName;
  // Wide cards span two columns in the bento grid on large screens.
  wide?: boolean;
}

export interface Step {
  title: string;
  description: string;
}

export interface Tool {
  name: string;
  tagline: string;
  href: string;
  cta: string;
  icon: FeatureIconName;
  points: readonly string[];
}

export interface Faq {
  question: string;
  answer: string;
}

export const HERO = {
  badge: "No account · No uploads · No install",
  titleStart: "Record your screen.",
  titleHighlight: "Keep every take.",
  titleEnd: "Keep it yours.",
  description:
    "Capture your screen, voice, webcam and computer sound as a sharp MP4 with live captions, and keep every take in a library only you can see. Everything happens right here in your browser.",
  trust: ["Free to use", "No watermark", "Nothing leaves your computer"],
} as const;



export const PRIVACY_POINTS: readonly { title: string; description: string }[] = [
  {
    title: "Processed in your browser",
    description: "Recording and encoding both run on your own computer's processor.",
  },
  {
    title: "Never uploaded",
    description: "There's no server receiving your files — they go straight from memory to your disk.",
  },
  {
    title: "Stored on your device only",
    description: "Your library lives in this browser's own storage. Delete a recording and it's gone for good.",
  },
];

export const FAQS: readonly Faq[] = [
  {
    question: "Is it really free, with no account?",
    answer:
      "Yes. There's nothing to sign up for and nothing to install — open the recorder and start.",
  },
  {
    question: "Are my recordings or files uploaded anywhere?",
    answer:
      "No. Everything runs inside this browser tab on your own computer. Recordings are kept in this browser's storage and on your disk when you download them — never on a server.",
  },
  {
    question: "How do I record music or sound from YouTube?",
    answer:
      "Keep “Record computer sound” on. When you press Start, choose the “Chrome Tab” list, pick the tab playing the sound and keep “Also share tab audio” on. On a Mac, sharing a whole screen or window usually carries no sound.",
  },
  {
    question: "Where are my recordings kept?",
    answer:
      "In your library, inside this browser's own storage on this computer. They stay there until you delete them — but clearing your browser's site data removes them too, so download anything important.",
  },
  {
    question: "Are recordings ready for YouTube and TikTok?",
    answer:
      "Yes. Recordings are H.264 MP4s that YouTube recommends, and each one gets a YouTube check plus a paste-ready description with chapters, tags, a thumbnail and captions. For TikTok, Reels and Shorts, record in the TikTok 9:16 layout. Download the MP4 and upload it on the platform as usual.",
  },
  {
    question: "Which browsers work?",
    answer:
      "Screen recording works best in up-to-date Chrome or Edge on a computer. Phones can record the camera.",
  },
  {
    question: "Why does my voice sound odd when music plays?",
    answer:
      "The microphone's voice mode removes echo and noise, which distorts music. Record music with “Record computer sound”, wear headphones, or switch the microphone to “Original sound”.",
  },
];
