import coupleHero from '../assets/images/couple_royal_portrait_1797053874659.jpg';
import coupleClosing from '../assets/images/couple_closing_arch_1797053874928.jpg';
import nikahScene from '../assets/images/nikah_ceremony_scene_1797053875756.jpg';
import receptionScene from '../assets/images/reception_ballroom_scene_1797053878988.jpg';
import palaceBackdrop from '../assets/images/mughal_palace_backdrop_1797053876105.jpg';
import venueMapArt from '../assets/images/dhaka_venue_map_art_1797053877594.jpg';

export interface WeddingEventDetails {
  title: string;
  bengaliTitle: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}

export interface WeddingData {
  brideName: string;
  groomName: string;
  tagline: string;
  invitationMessage: string;
  nikah: WeddingEventDetails;
  reception: WeddingEventDetails;
  venueLine1: string;
  venueLine2: string;
  venueCity: string;
  mapsUrl: string;
}

export const DEFAULT_WEDDING_DATA: WeddingData = {
  brideName: 'Atika Binte Ali Akber',
  groomName: 'Md Nadim Uddin',
  tagline: 'Two Hearts, One Beautiful Journey',
  invitationMessage:
    'With immense joy and gratitude to Almighty Allah, we cordially invite you to celebrate the wedding ceremony of Atika and Nadim. Your presence and blessings will make our special day even more memorable.',
  nikah: {
    title: 'Nikah Ceremony',
    bengaliTitle: 'শুভ নিকাহ অনুষ্ঠান',
    date: '18 February 2027',
    time: '6:00 PM',
    venue: 'The Grand Ballroom, Radisson Blu Dhaka Water Garden',
    description:
      'A sacred union blessed with prayers, white jasmine garlands, and warm lantern light as two families come together in grace.',
  },
  reception: {
    title: 'Wedding Reception',
    bengaliTitle: 'বিবাহোত্তর সংবর্ধনা',
    date: '19 February 2027',
    time: '7:00 PM',
    venue: 'The Grand Ballroom, Radisson Blu Dhaka Water Garden',
    description:
      'An evening of royal hospitality, crimson roses, gilded chandeliers, and joyous celebration beneath the Dhaka night sky.',
  },
  venueLine1: 'The Grand Ballroom',
  venueLine2: 'Radisson Blu Dhaka Water Garden',
  venueCity: 'Dhaka, Bangladesh',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Dhaka+Water+Garden+Dhaka+Bangladesh',
};

export const GENERATED_IMAGES = {
  coupleHero,
  coupleClosing,
  nikahScene,
  receptionScene,
  palaceBackdrop,
  venueMapArt,
} as const;
