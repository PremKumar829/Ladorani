import {
  LetterContent,
  LoveCoupon,
  LoveReason,
  MemorySlide,
  OpenWhenNote,
  RomanticTrack,
} from '../types';

export const SPECIAL_TRACK: RomanticTrack = {
  id: 'track-sargam-special',
  title: 'For My Lado Rani',
  artist: 'Sargam',
  durationSec: 210,
  audioUrl: 'https://files.catbox.moe/qvlrvv.m4a',
};

export const DEFAULT_SLIDES: MemorySlide[] = [
  {
    id: 'slide-1',
    title: 'Meri Pyaari Lado Rani',
    caption: 'Tumhari ek muskurahat meri poori duniya roshan kar deti hai.',
    shayari: '“Tum muskura do toh lagta hai poora aasman khil utha.”',
    imageUrl: 'https://files.catbox.moe/0wpe3v.jpg',
  },
  {
    id: 'slide-2',
    title: 'Har Pal Tumhare Saath',
    caption: 'Chahe jitni bhi doori ho, mera dil hamesha tumhare paas rehta hai.',
    shayari: '“Waqt chahe jitna badal jaye, mera haath hamesha tumhare haath mein rahega.”',
    imageUrl: 'https://files.catbox.moe/mo4saq.jpg',
  },
  {
    id: 'slide-3',
    title: 'Meri Zindagi Ki Sargam',
    caption: 'Tumhara naam hi Sargam hai — mere har geet ki sabse pyaari dhun.',
    shayari: '“Naam tumhara Sargam hai, aur meri har dhadkan tumhara geet.”',
    imageUrl: 'https://files.catbox.moe/ayd7ik.jpg',
  },
  {
    id: 'slide-4',
    title: 'Sabse Haseen Lamhe',
    caption: 'Tumhari aankhon ki chamak aur tumhari baatein mere liye sabse khaas hain.',
    shayari: '“Bheed mein bhi sirf tumhari ek jhalak sab kuch sukoon se bhar deti hai.”',
    imageUrl: 'https://files.catbox.moe/ir5o9j.jpg',
  },
  {
    id: 'slide-5',
    title: 'Hamesha Khush Raho',
    caption: 'Duniya ki saari khushiyan aur mera saara pyaar hamesha tumhara hai.',
    shayari: '“Har janamdin par bas itni dua — tumhari hansi kabhi kam na ho.”',
    imageUrl: 'https://files.catbox.moe/1r7u2e.jpg',
  },
];

export const DEFAULT_LETTER: LetterContent = {
  salutation: 'Meri Pyaari Lado Rani,',
  paragraphs: [
    'Happy Birthday, Sargam! Aaj meri zindagi ki sabse khoobsurat kahani ka din hai. Tumhara naam hi Sargam hai, aur sach mein tumhare bina meri zindagi ki har dhun adhoori lagti hai.',
    'Tumhari ek muskurahat poore din ki thakan mita deti hai. Tumhare saath bitaaya har ek pal mere dil ke sabse kareeb hai — tumhari hasi, tumhari baatein, aur tumhara yun mera khayal rakhna mere liye duniya ka sabse bada tohfa hai.',
    'Meri bas yahi dua hai ki tum hamesha aise hi khilti raho, tumhare har khwab poore hon, aur har aane wale saal mein main yun hi tumhara haath thaam kar tumhe Lado Rani keh kar wish karta rahun.',
  ],
  closing: 'Hamesha sirf tumhara,',
  signature: 'With all my love',
};

export const LOVE_REASONS: LoveReason[] = [
  {
    id: 'reason-1',
    number: '01',
    frontTitle: 'Tumhari Muskurahat',
    backMessage:
      'Jab tum dil se hasti ho, lagta hai zindagi ki saari pareshaniyan ek pal mein gayab ho gayin.',
  },
  {
    id: 'reason-2',
    number: '02',
    frontTitle: 'Tumhara Pyaar Bhara Gussa',
    backMessage:
      'Tumhara chhoti-chhoti baaton par ruthna aur phir ek pyaari si baat par maan jana sabse cute hai.',
  },
  {
    id: 'reason-3',
    number: '03',
    frontTitle: 'Meri Care Karna',
    backMessage:
      'Bina kahe mere mood ko samajh lena aur hamesha mera saath dena — tum jaisa koi nahi.',
  },
  {
    id: 'reason-4',
    number: '04',
    frontTitle: 'Tumhari Aawaz',
    backMessage:
      'Din bhar ki thakan ke baad jab tumhari aawaz sunta hoon, poora sukoon mil jata hai.',
  },
  {
    id: 'reason-5',
    number: '05',
    frontTitle: 'Kyunki Tum Lado Rani Ho',
    backMessage:
      'Mere liye tum sirf meri girlfriend nahi, meri sabse achi dost aur meri poori duniya ho.',
  },
];

export const OPEN_WHEN_NOTES: OpenWhenNote[] = [
  {
    id: 'open-miss',
    prompt: 'Open when you miss me',
    message:
      'Aankhein band karo aur gehri saans lo, Lado Rani — chahe hum kitne bhi door hon, mera dil har second tumhare paas hi dhadakta hai. Bas ek call door hoon main.',
  },
  {
    id: 'open-sad',
    prompt: 'Open when you feel low',
    message:
      'Yaad rakhna tum akele bilkul nahi ho. Koi bhi tension ho, apna haath mere haath mein rakh do — hum saath milkar har mushkil aasan kar lenge, Sargam.',
  },
  {
    id: 'open-smile',
    prompt: 'Open when you need a smile',
    message:
      'Ek secret bataun? Jab bhi main tumhari photo dekhta hoon toh bina wajah muskurane lagta hoon. Ab tum bhi ek pyaari si smile de do!',
  },
];

export const LOVE_COUPONS: LoveCoupon[] = [
  {
    id: 'coupon-drive',
    title: 'Long Drive & Music',
    detail: 'Late evening drive with your favorite playlist and zero rush.',
  },
  {
    id: 'coupon-date',
    title: 'Chai & Dessert Date',
    detail: 'Unlimited chai, coffee, aur tumhari pasand ki har sweet treat.',
  },
  {
    id: 'coupon-wish',
    title: 'One Wish Anytime',
    detail: 'Bina kisi sawaal ke tumhari koi bhi ek wish turant poori hogi.',
  },
];
