import tvInterview from "../Assets/images/tv-interview.jpg";
import syncPortrait from "../Assets/images/sync26-portrait.jpg";
import exeedinStage from "../Assets/images/exeedin-stage.jpg";
import exeedinFriends from "../Assets/images/exeedin-friends.jpg";

// Add new appearances here. `layout`:
//   "tv"         photo left, copy right, optional Arabic headline
//   "mosaic"     copy left, photos right (two photos split 2/5 + 3/5)
//   "stack"      two stacked 16:9 photos left, copy right
export const APPEARANCES = [
  {
    id: "souriya-tv",
    layout: "tv",
    badge: "TV interview",
    // TODO: replace [AIR DATE] with the date the interview aired.
    meta: "Al-Souriya TV · Sabah Al-Souriya · [AIR DATE]",
    headlineAr: "الذكاء الاصطناعي يعيد تشكيل صناعة المحتوى المرئي",
    title: "AI is reshaping visual content creation",
    paragraphs: [
      "A live morning-show conversation on how generative AI is changing the way images and video are made, and what it means for creators and businesses in Syria.",
    ],
    // TODO: add the interview video URL. Until then the button scrolls to #media.
    cta: { label: "Watch the interview", href: "#media" },
    images: [
      {
        src: tvInterview,
        alt: "Yassin being interviewed on the Sabah Al-Souriya morning show",
        position: "38% 30%",
      },
    ],
  },
  {
    id: "sync26",
    layout: "mosaic",
    badge: "Conference",
    meta: "SYNC26 · Damascus",
    title: "SYNC26: Bridging Silicon Valley & Syria",
    paragraphs: [
      "SYNC26 is more than a tech event. It brings Syria's engineers, founders, academics and tech enthusiasts together in one place.",
      "For me, the real value of events like this is not only the talks, useful as they are. It is the networking: meeting new people, reconnecting with friends in a room full of people who share your field, and seeing what is happening in the market, which companies are building and where future collaboration could start.",
    ],
    quote:
      "If you spend the whole event sitting in talks, you have missed most of its value. The secret is in the side conversations that open new doors.",
    thanks:
      "Thanks to my friend Mahmoud Kokeh, who joins me at every event, to everyone I met, and to the organizers.",
    images: [
      { src: syncPortrait, alt: "Yassin wearing his SYNC26 badge at the conference", position: "50% 25%" },
    ],
  },
  {
    id: "exeedin-2026",
    layout: "stack",
    badge: "Conference",
    meta: "exeedin 2026 · Damascus",
    title: "exeedin LinkedIn Growth Conference",
    paragraphs: [
      "I've been on LinkedIn for more than five years, and I've watched the platform take a real leap in Syria recently. Not long ago there were no events bringing professionals and young people together like this, and I never imagined a whole conference about LinkedIn happening here.",
      "Events like this don't only show people why a personal brand matters and how to use the platform more smartly. They create a real space to meet each other and build the network we were missing.",
    ],
    quote:
      "Speakers we only knew from LinkedIn, in the same room in Damascus, at a level of professionalism I didn't expect to see here yet.",
    thanks: "Thanks to the exeedin.com team, Mohamad Jandali, and every speaker and organizer.",
    images: [
      {
        src: exeedinStage,
        alt: "A speaker on stage at the exeedin LinkedIn growth conference in Damascus",
        position: "50% 60%",
      },
      { src: exeedinFriends, alt: "Yassin with friends in the audience at the exeedin conference", position: "50% 35%" },
    ],
  },
];
