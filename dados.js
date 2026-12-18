// Álbuns em ORDEM CRONOLÓGICA de lançamento
const ALBUNS = [
  {"nome": "Yours Truly",  capa: "imagens/ariana grande yours truly album cover.jpg" },        // 2013
  {"nome": "My Everything (Deluxe)", capa: "imagens/Album Cover _ Ariana Grande - My Everything (Deluxe).jpg" },     // 2014
  {"nome": "Dangerous Woman", capa: "imagens/Ariana Grande - Dangerous Woman.jpg" },    // 2016
  {"nome": "Sweetener", capa: "imagens/Album Cover _ Ariana Grande - Sweetener.jpg" },         // 2018
  {"nome": "thank u, next", capa: "imagens/tun.jpg" },      // 2019
  {"nome": "Positions (Deluxe)", capa: "imagens/positions album cover.jpg" },         // 2020
  {"nome": "eternal sunshine", capa: "imagens/eternyyy.jpg" },   // 2024
  {"nome": "eternal sunshine deluxe: brigher days ahead", capa: "imagens/Ariana Grande Eternal Sunshine Deluxe - Capa do Álbum.jpg" }, // 2025
  {"nome": "petal", capa: "imagens/Ariana Grande Petal.jpg" }  //2026

];

const MUSICAS = [
  // Yours Truly (2013)
  { nome: "Honeymoon Avenue",             album: "Yours Truly",     faixa: 1,  duracao: 339, feat: "" },
  { nome: "Baby I",              album: "Yours Truly",     faixa: 2,  duracao: 197, feat: "" },
  { nome: "Right There",         album: "Yours Truly",     faixa: 3,  duracao: 247, feat: "Big Sean" },
  { nome: "Tattoed Heart",         album: "Yours Truly",     faixa: 4,  duracao: 194, feat: "" },
  { nome: "Lovin' It",         album: "Yours Truly",     faixa: 5,  duracao: 180, feat: "" },
  { nome: "Piano",         album: "Yours Truly",     faixa: 6,  duracao: 234, feat: "" },
  { nome: "Daydreamin'",         album: "Yours Truly",     faixa: 7,  duracao: 211, feat: "" },
  { nome: "The Way",         album: "Yours Truly",     faixa: 8,  duracao: 227, feat: "Mac Miller" },
  { nome: "You'll Never Know",         album: "Yours Truly",     faixa: 9,  duracao: 214, feat: "" },
  { nome: "Almost Is Never Enough",         album: "Yours Truly",     faixa: 10,  duracao: 327, feat: "Nathan Sykes" },
  { nome: "Popular Song",         album: "Yours Truly",     faixa: 11,  duracao: 200, feat: "MIKA" },
  { nome: "Better Left Unsaid",         album: "Yours Truly",     faixa: 12,  duracao:211 , feat: "" },


  // My Everything (2014)
  { nome: "Intro",             album: "My Everything (Deluxe)",   faixa: 1,  duracao: 79, feat: "" },
  { nome: "Problem",             album: "My Everything (Deluxe)",   faixa: 2,  duracao: 193, feat: "Iggy Azalea" },
  { nome: "One Last Time",       album: "My Everything (Deluxe)",   faixa: 3,  duracao: 197, feat: "" },
  { nome: "Why Try",             album: "My Everything (Deluxe)",   faixa: 4,  duracao: 211, feat: "" },
  { nome: "Break Free",          album: "My Everything (Deluxe)",   faixa: 5,  duracao: 193, feat: "Zedd" },
  { nome: "Best Mistake",             album: "My Everything (Deluxe)",   faixa: 6,  duracao: 233, feat: "Big Sean" },
  { nome: "Be My Baby",             album: "My Everything (Deluxe)",   faixa: 7,  duracao: 227, feat: "Cashmere Cat" },
  { nome: "Break Your Heart Right Back",             album: "My Everything (Deluxe)",   faixa: 8,  duracao: 253, feat: "Childish Gambino" },
  { nome: "Love Me Harder",      album: "My Everything (Deluxe)",   faixa: 10, duracao: 236, feat: "The Weeknd" },
  { nome: "Just a Little Bit Of Your Heart",             album: "My Everything (Deluxe)",   faixa: 11,  duracao: 232, feat: "" },
  { nome: "Hands On Me",             album: "My Everything (Deluxe)",   faixa: 12,  duracao: 192, feat: "A$AP Rocky" },
  { nome: "My Everything",             album: "My Everything (Deluxe)",   faixa: 13,  duracao: 168, feat: "" },
  { nome: "Bang Bang",             album: "My Everything (Deluxe)",   faixa: 14,  duracao: 199, feat: "Jessie J, Nicki Minaj" },
  { nome: "Only 1",             album: "My Everything (Deluxe)",   faixa: 15,  duracao: 193, feat: "" },
  { nome: "You Don't Know Me",             album: "My Everything (Deluxe)",   faixa: 16,  duracao: 233, feat: "" },

  // Dangerous Woman (2016)
  { nome: "Moonlight",     album: "Dangerous Woman", faixa: 1,  duracao: 202, feat: "" },
  { nome: "Dangerous Woman",     album: "Dangerous Woman", faixa: 2,  duracao: 235, feat: "" },
  { nome: "Be Alright",     album: "Dangerous Woman", faixa: 3,  duracao: 179, feat: "" },
  { nome: "Into You",            album: "Dangerous Woman", faixa: 4,  duracao: 244, feat: "" },
  { nome: "Side To Side",         album: "Dangerous Woman", faixa: 5,  duracao: 226, feat: "Nicki Minaj" },
  { nome: "Let Me Love You",     album: "Dangerous Woman", faixa: 6,  duracao: 223, feat: "Lil Wayne" },
  { nome: "Greedy",              album: "Dangerous Woman", faixa: 7,  duracao: 214, feat: "" },
  { nome: "Leave Me Lonely",     album: "Dangerous Woman", faixa: 8,  duracao: 229, feat: "Macy Gray" },
  { nome: "Everyday",            album: "Dangerous Woman", faixa: 9,  duracao: 194, feat: "Future" },
  { nome: "Sometimes",     album: "Dangerous Woman", faixa: 10,  duracao: 226, feat: "" },
  { nome: "I Don't Care",     album: "Dangerous Woman", faixa: 11,  duracao: 178, feat: "" },
  { nome: "Bad Decisions",     album: "Dangerous Woman", faixa: 12,  duracao: 226, feat: "" },
  { nome: "Touch It",     album: "Dangerous Woman", faixa: 13,  duracao: 260, feat: "" },
  { nome: "Knew Better/Forever Boy",     album: "Dangerous Woman", faixa: 14,  duracao: 299, feat: "" },
  { nome: "Thinking Bout You",     album: "Dangerous Woman", faixa: 15,  duracao: 200, feat: "" },
  { nome: "Step On Up",     album: "Dangerous Woman", faixa: 16,  duracao: 180, feat: "" },
  { nome: "Jason's Song (Gave It Away)",     album: "Dangerous Woman", faixa: 17,  duracao: 264, feat: "" },

  // Sweetener (2018)
  { nome: "raindrops (an angel cried)",      album: "Sweetener",       faixa: 1,  duracao: 37, feat: "" },
  { nome: "blazed",      album: "Sweetener",       faixa: 2,  duracao: 196, feat: "Pharrell Williams" },
  { nome: "the light is coming",      album: "Sweetener",       faixa: 3,  duracao: 228, feat: "Nicki Minaj" },
  { nome: "R.E.M",      album: "Sweetener",       faixa: 4,  duracao: 245, feat: "" },
  { nome: "God is a woman",      album: "Sweetener",       faixa: 5,  duracao: 197, feat: "" },
  { nome: "sweetener",      album: "Sweetener",       faixa: 6,  duracao: 208, feat: "" },
  { nome: "successful",      album: "Sweetener",       faixa: 7,  duracao: 227, feat: "" },
  { nome: "everytime",      album: "Sweetener",       faixa: 8,  duracao: 172, feat: "" },
  { nome: "breathin",      album: "Sweetener",       faixa: 9,  duracao: 198, feat: "" },
  { nome: "no tears left to cry", album: "Sweetener",      faixa: 10, duracao: 205, feat: "" },
  { nome: "borderline",      album: "Sweetener",       faixa: 11,  duracao: 177, feat: "Missy Elliott" },
  { nome: "better off",      album: "Sweetener",       faixa: 12,  duracao: 171, feat: "" },
  { nome: "goodnight n go",      album: "Sweetener",       faixa: 13,  duracao: 189, feat: "" },
  { nome: "pete davidson",      album: "Sweetener",       faixa: 14,  duracao: 73, feat: "" },
  { nome: "get well soon",      album: "Sweetener",       faixa: 15,  duracao: 322, feat: "" },

  // Thank U, Next (2019)
  { nome: "imagine",            album: "thank u, next",   faixa: 1, duracao: 212, feat: "" },
  { nome: "needy",            album: "thank u, next",   faixa: 2, duracao: 171, feat: "" },
  { nome: "NASA",            album: "thank u, next",   faixa: 3, duracao: 182, feat: "" },
  { nome: "bloodline",            album: "thank u, next",   faixa: 4, duracao: 216, feat: "" },
  { nome: "fake smile",            album: "thank u, next",   faixa: 5, duracao: 208, feat: "" },
  { nome: "bad idea",            album: "thank u, next",   faixa: 6,  duracao: 267, feat: "" },
  { nome: "make up",            album: "thank u, next",   faixa: 7, duracao: 140, feat: "" },
  { nome: "ghostin",            album: "thank u, next",   faixa: 8, duracao: 271, feat: "" },
  { nome: "in my head",            album: "thank u, next",   faixa: 9, duracao: 222, feat: "" },
  { nome: "7 rings",            album: "thank u, next",   faixa: 10, duracao: 178, feat: "" },
  { nome: "thank u, next",       album: "thank u, next",   faixa: 11, duracao: 207, feat: "" },
  { nome: "break up with your girlfriend, i'm bored",            album: "thank u, next",   faixa: 12, duracao: 190, feat: "" },

  // Positions (2020)
  { nome: "shut up",               album: "Positions (Deluxe)",       faixa: 1,  duracao: 157, feat: "" },
  { nome: "34+35",               album: "Positions (Deluxe)",       faixa: 2,  duracao: 193, feat: "" },
  { nome: "motive",              album: "Positions (Deluxe)",       faixa: 3,  duracao: 172, feat: "Doja Cat" },
  { nome: "just like magic",     album: "Positions (Deluxe)",       faixa: 4,  duracao: 149, feat: "" },
  { nome: "off the table",       album: "Positions (Deluxe)",       faixa: 5,  duracao: 239, feat: "The Weeknd" },
  { nome: "six thirty",          album: "Positions (Deluxe)",       faixa: 6,  duracao: 183, feat: "" },
  { nome: "safety net",          album: "Positions (Deluxe)",       faixa: 7,  duracao: 208, feat: "Ty Dolla $ign" },
  { nome: "my hair",             album: "Positions (Deluxe)",       faixa: 8,  duracao: 158, feat: "" },
  { nome: "nasty",               album: "Positions (Deluxe)",       faixa: 9,  duracao: 200, feat: "" },
  { nome: "west side",           album: "Positions (Deluxe)",       faixa: 10, duracao: 132, feat: "" },
  { nome: "love language",       album: "Positions (Deluxe)",       faixa: 11,  duracao: 179, feat: "" },
  { nome: "positions",           album: "Positions (Deluxe)",       faixa: 12, duracao: 172, feat: "" },
  { nome: "obvious",               album: "Positions (Deluxe)",       faixa: 13,  duracao: 146, feat: "" },
  { nome: "pov",               album: "Positions (Deluxe)",       faixa: 14,  duracao: 193, feat: "" },
  { nome: "someone like u - interlude",               album: "Positions (Deluxe)",       faixa: 15,  duracao: 76, feat: "" },
  { nome: "test drive",               album: "Positions (Deluxe)",       faixa: 16,  duracao: 122, feat: "" },
  { nome: "34+35 Remix",               album: "Positions (Deluxe)",       faixa: 17,  duracao: 182, feat: "Doja Cat, Megan Thee Stallion" },
  { nome: "worst behavior",               album: "Positions (Deluxe)",       faixa: 18,  duracao: 124, feat: "" },
  { nome: "main thing",               album: "Positions (Deluxe)",       faixa: 19,  duracao: 129, feat: "" },








  // Eternal Sunshine (2024)
  { nome: "intro (end of the world)",                 album: "eternal sunshine", faixa: 1, duracao: 92, feat: "" },
  { nome: "bye",                 album: "eternal sunshine", faixa: 2, duracao: 164, feat: "" },
  { nome: "don't wanna break up again",                 album: "eternal sunshine", faixa: 3, duracao: 174, feat: "" },
  { nome: "Saturn Returns Interlude", album: "eternal sunshine", faixa: 4, duracao: 42, feat: "" },
  { nome: "eternal sunshine",    album: "eternal sunshine", faixa: 5, duracao: 210, feat: "" },
  { nome: "supernatural",                 album: "eternal sunshine", faixa: 6, duracao: 163, feat: "" },
  { nome: "true story",                 album: "eternal sunshine", faixa: 7, duracao: 163, feat: "" },
  { nome: "the boy is mine",                 album: "eternal sunshine", faixa: 8, duracao: 173, feat: "" },
  { nome: "yes, and?",                 album: "eternal sunshine", faixa: 9, duracao: 214, feat: "" },
  { nome: "we can't be friends (wait for your love)",                 album: "eternal sunshine", faixa: 10, duracao: 228, feat: "" },
  { nome: "i wish i hated you",                 album: "eternal sunshine", faixa: 11, duracao: 153, feat: "" },
  { nome: "imperfect for you",                 album: "eternal sunshine", faixa: 12, duracao: 182, feat: "" },
  { nome: "ordinary things",     album: "eternal sunshine", faixa: 13, duracao: 163, feat: "Nonna" },







  // Eternal Sunshine deluxe(2025)
  { nome: "intro (end of the world)-extended",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 14, duracao: 161, feat: "" },
  { nome: "twilight zone",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 15, duracao: 198, feat: "" },
  { nome: "warm",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 16, duracao: 201, feat: "" },
  { nome: "dandelion",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 17, duracao: 204, feat: "" },
  { nome: "past life",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 18, duracao: 215, feat: "" },
  { nome: "Hampstead",                 album: "eternal sunshine deluxe: brigher days ahead", faixa: 19, duracao: 216, feat: "" },






  //petal(2026)
  { nome: "kiss me",                 album: "petal", faixa: 1, duracao: 219, feat: "" },
  { nome: "hate that i made you love me",                 album: "petal", faixa: 2, duracao: 197, feat: "" },
  { nome: "petal",                 album: "petal", faixa: 3, duracao: 184, feat: "" },
  { nome: "stay",                 album: "petal", faixa: 4, duracao: 148, feat: "" },
  { nome: "oh well",                 album: "petal", faixa: 5, duracao: 196, feat: "" },
  { nome: "big feelings",                 album: "petal", faixa: 6, duracao: 193, feat: "" },
  { nome: "freak",                 album: "petal", faixa: 7, duracao: 199, feat: "" },
  { nome: "warning signs (interlude)",                 album: "petal", faixa: 8, duracao: 97, feat: "" },
  { nome: "like i do",                 album: "petal", faixa: 9, duracao: 167, feat: "" },
  { nome: "never get over me",                 album: "petal", faixa: 10, duracao: 228, feat: "" },
  { nome: "bad thing (bunny hop)",                 album: "petal", faixa: 11, duracao: 208, feat: "" },
  { nome: "nowere, nobody",                 album: "petal", faixa: 12, duracao: 172, feat: "" },









];