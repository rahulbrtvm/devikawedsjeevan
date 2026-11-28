export interface FamilyMember {
  relation: string;
  relationMl: string;
  name: string;
  nameMl: string;
  notes?: string;
  notesMl?: string;
}

export interface PersonProfile {
  name: string;
  nameMl: string;
  title?: string;
  role: 'Bride' | 'Groom';
  roleMl: 'വധു' | 'വരൻ';
  photoUrl: string;
  bio?: string;
  bioMl?: string;
  parents: {
    father: string;
    fatherMl: string;
    fatherDetails?: string;
    mother: string;
    motherMl: string;
    motherDetails?: string;
  };
  residence: {
    houseName: string;
    houseNameMl: string;
    place: string;
    placeMl: string;
    post: string;
    postMl: string;
    district: string;
    districtMl: string;
    phones: string[];
  };
}

export interface WeddingEvent {
  id: string;
  title: string;
  titleMl: string;
  dateStr: string;
  dateStrMl: string;
  dayOfWeek: string;
  dayOfWeekMl: string;
  timeStr: string;
  timeStrMl: string;
  muhurthamTime?: string;
  muhurthamTimeMl?: string;
  venueName: string;
  venueNameMl: string;
  venueAddress: string;
  venueAddressMl: string;
  googleMapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description?: string;
  descriptionMl?: string;
  iconName: string;
}

export interface TimelineItem {
  time: string;
  timeMl: string;
  title: string;
  titleMl: string;
  description: string;
  descriptionMl: string;
  tag?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  captionMl: string;
  category: 'all' | 'ceremony' | 'portraits' | 'moments';
}

export interface RsvpEntry {
  id: string;
  guestName: string;
  guestCount: number;
  attending: 'yes' | 'no';
  phone?: string;
  wishes: string;
  submittedAt: string;
}
