/**
 * ============================================================
 * AESHA'S BIRTHDAY SURPRISE — CENTRAL CONFIGURATION
 * ============================================================
 * Easily customize all photos, videos, audio, nicknames, captions,
 * and love letters in one place!
 * 
 * To add your real files:
 * 1. Put your photos into the `public/images/` folder
 * 2. Put your videos into the `public/videos/` folder
 * 3. Put your background music in `public/audio/` folder
 * ============================================================
 */

export const BIRTHDAY_DATA = {
  // Recipient details
  recipient: {
    name: "Aesha",
    nickname1: "Princess",
    nickname2: "Kiddo",
    nickname3: "Aeshu",
    tagline: "My Princess. My Kiddo. My Favorite Person.",
  },

  // Audio / Music Settings
  audio: {
    // Path to your romantic background music (place your mp3 file in public/audio/)
    musicSrc: "/audio/romantic-birthday-melody.mp3",
    title: "Romantic Birthday Melody",
    artist: "With Love For You",
    autoSynthesizeFallback: true, // Plays a sweet acoustic music-box melody if no mp3 is found yet
  },

  // Hero Section
  hero: {
    title: "Happy Birthday, My Aesha",
    subtitle: "My Princess. My Kiddo. My Favorite Person.",
    paragraph:
      "Another year of you being the most beautiful part of my world. I wish I could give you all the happiness you deserve, but today, I wanted to give you something made entirely out of my love for you.",
    photo: "/images/aesha-hero.jpg",
    photoCaption: "My beautiful Princess ✨",
  },

  // Section 4: Photo Gallery ("Our Little World")
  // 6 Memory photos with captions as requested
  memories: [
    {
      id: 1,
      src: "/images/memory-1.jpg",
      title: "My favorite smile",
      subtitle: "The way your eyes crinkle when you truly laugh",
      aspect: "portrait", // "portrait" | "landscape" | "square"
      date: "A special day",
      location: "With you",
    },
    {
      id: 2,
      src: "/images/memory-2.jpg",
      title: "One of my happiest days",
      subtitle: "Hours felt like minutes because I was with you",
      aspect: "square",
      date: "Golden hours",
      location: "Our happy place",
    },
    {
      id: 3,
      src: "/images/memory-3.jpg",
      title: "My favorite person",
      subtitle: "Every room gets brighter the second you walk in",
      aspect: "portrait",
      date: "Forever cherished",
      location: "Everywhere",
    },
    {
      id: 4,
      src: "/images/memory-4.jpg",
      title: "A memory I wish I could relive",
      subtitle: "Holding your hand and wishing time would freeze",
      aspect: "landscape",
      date: "Sweetest moment",
      location: "By your side",
    },
    {
      id: 5,
      src: "/images/memory-5.jpg",
      title: "My little world",
      subtitle: "In your eyes, I found everything I ever needed",
      aspect: "portrait",
      date: "Pure magic",
      location: "Just us",
    },
    {
      id: 6,
      src: "/images/memory-6.jpg",
      title: "The cutest expression",
      subtitle: "My adorable kiddo being naturally herself",
      aspect: "square",
      date: "Unforgettable",
      location: "Deep in my heart",
    },
  ],

  // Section 5: Special Birthday Wishes & Spreading Kindness
  specialWishes: {
    badge: "Wishes From Innocent Hearts",
    title: "Special Birthday Wishes",
    subtitle: "Little angels wishing the kindest princess a very happy birthday.",
    video: {
      videoSrc: "/videos/special-birthday-wish.mp4",
      thumbnailSrc: "/images/special-wishes-thumbnail.jpg",
      title: "Their Pure Smiles & Birthday Wishes",
      description: "Little kids sending all their love and warmest birthday wishes just for you, Aesha.",
      dedication: "Because someone as pure and kind as you deserves wishes that come straight from the purest hearts.",
      duration: "Special video",
    },
    foodDrive: {
      badge: "Shared In Your Honor",
      title: "Spreading Your Kindness",
      subtitle: "On your birthday, food packets were shared with these precious kids on behalf of my princess, Aesha.",
      quote: "The best way to celebrate the most beautiful heart I know is by feeding little tummies and creating innocent smiles in your name.",
      photos: [
        {
          id: 1,
          src: "/images/food-packet-1.jpg",
          title: "Warm meals & sweet smiles",
          subtitle: "Seeing their eyes light up with food packets shared in your honor",
        },
        {
          id: 2,
          src: "/images/food-packet-2.jpg",
          title: "Pure happiness & blessings",
          subtitle: "Every smile they gave was a prayer for your happiness and health",
        },
        {
          id: 3,
          src: "/images/food-packet-3.jpg",
          title: "Little hands, happy hearts",
          subtitle: "Touching lives and sharing love on the birthday of my favorite person",
        },
        {
          id: 4,
          src: "/images/food-packet-4.jpg",
          title: "Smiles gifted in your name",
          subtitle: "Celebrating you by bringing joy and food to these precious little souls",
        },
      ],
    },
  },

  // Section 6: Nicknames Dedicated Section
  nicknames: [
    {
      id: "princess",
      nickname: "Princess",
      emoji: "👑",
      badge: "Royalty of my heart",
      message:
        "Because you deserve to be treated like the most special girl in the world.",
      quote: "To the girl who rules my thoughts every waking second.",
      color: "from-amber-400 to-rose-400",
    },
    {
      id: "kiddo",
      nickname: "Kiddo",
      emoji: "🧸",
      badge: "My softest spot",
      message:
        "Because no matter how grown up you become, you'll always be my adorable little kiddo.",
      quote: "Your innocence, your cute pout, and your sweet innocence make you irreplaceable.",
      color: "from-pink-400 to-rose-400",
    },
    {
      id: "aeshu",
      nickname: "Aeshu",
      emoji: "❤️",
      badge: "My heartbeat",
      message:
        "Because even your name sounds like something my heart would choose.",
      quote: "A name whispered with all the affection in the universe.",
      color: "from-cherry-600 to-pink-500",
    },
  ],

  // Section 7: Love Letter
  letter: {
    salutation: "My dearest Aesha,",
    opening: "Happy birthday, my princess.",
    paragraphs: [
      "Many many happy returns of the day, Kiddo. On this special day of yours, I pray that every wish of yours comes true, and you get everything you desire.",
      "I wish you could see yourself through my eyes, even just for a moment. Maybe then you'd understand why your smile means so much to me and why even the smallest moments with you become my favorite memories.",
      "Princess, every moment spent with you is very special for me, you are very special for me Aeshu.",
      "I hope you always feel loved, appreciated, and special. And whenever life gets difficult, I hope you remember that you have someone who genuinely wants to see you happy and will be by your side in hard times.",
      "No matter how many birthdays come and go, I hope I always get to remind you how special you are.",
    ],
    closing: "Forever your biggest admirer ❤️",
    signature: "Yours, always.",
  },

  // Section 8: Birthday Cake & Wish
  cake: {
    wishTitle: "Make a Wish, Princess.",
    buttonText: "Blow Out the Candles 🎂",
    afterWishMessage: "I hope every little wish in your heart comes true.",
    hint: "Close your eyes, make the sweetest wish, and tap the candles or the button below...",
  },

  // Section 9: Final Surprise
  finalSurprise: {
    tagline: "One Last Thing, My Princess...",
    quote:
      "If I could choose one person to make a thousand more memories with, I'd choose you. Every single time.",
    birthdayWish: "Happy Birthday, Aesha ❤️",
    photo: "/images/us-together.jpg",
    photoCaption: "You & Me, Always",
    closingNote: "With all my love, for my Princess, Kiddo, and Aeshu.",
  },
};
