export type GalleryCategory =
  | "All"
  | "International Visits"
  | "Conferences"
  | "Workshops & Seminars"
  | "Guest Lectures"
  | "University Events";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  location: string;
  category: Exclude<GalleryCategory, "All">;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "uk-1",
    src: "/images/gallery/f11.jpg",
    title: "Ulster University Faculty Exchange & MoU",
    caption:
      "Faculty Exchange programme and signing an MoU with Ulster University, Northern Ireland, United Kingdom.",
    date: "08–18 July 2022",
    location: "Northern Ireland, UK",
    category: "International Visits",
  },
  {
    id: "uk-2",
    src: "/images/gallery/f2.jpg",
    title: "Ulster University Collaboration Meeting",
    caption:
      "Academic exchange and institutional partnership discussions at Ulster University.",
    date: "08–18 July 2022",
    location: "Northern Ireland, UK",
    category: "International Visits",
  },
  {
    id: "uk-3",
    src: "/images/gallery/f3.jpg",
    title: "Ulster University MoU Signing",
    caption:
      "Formal Memorandum of Understanding signing ceremony between Annamalai University and Ulster University.",
    date: "08–18 July 2022",
    location: "Northern Ireland, UK",
    category: "International Visits",
  },
  {
    id: "sg-1",
    src: "/images/gallery/SINGAPORE_1.jpg",
    title: "ICGSP 2017 at NTU Singapore",
    caption:
      "International Conference on Graphics and Signal Processing at Nanyang Technological University, Singapore.",
    date: "23–28 June 2017",
    location: "NTU, Singapore",
    category: "Conferences",
  },
  {
    id: "sg-2",
    src: "/images/gallery/SINGAPORE_2.jpg",
    title: "Research Presentation at NTU Singapore",
    caption:
      "Presenting research at ICGSP 2017 organized by the International Association of Information Technology.",
    date: "23–28 June 2017",
    location: "NTU, Singapore",
    category: "Conferences",
  },
  {
    id: "sg-3",
    src: "/images/gallery/SINGAPORE_3.jpg",
    title: "Singapore Conference Delegates",
    caption:
      "Academic interaction during the International Conference on Graphics and Signal Processing in Singapore.",
    date: "23–28 June 2017",
    location: "NTU, Singapore",
    category: "International Visits",
  },
  {
    id: "id-1",
    src: "/images/gallery/INDONESIA_1.jpg",
    title: "ISESD 2016 at ITB Bandung",
    caption:
      "International Symposium on Electronics and Smart Devices at Institut Teknologi Bandung, Indonesia.",
    date: "28 Nov – 02 Dec 2016",
    location: "Bandung, Indonesia",
    category: "Conferences",
  },
  {
    id: "id-2",
    src: "/images/gallery/INDONESIA_2.jpg",
    title: "Session Chair at ISESD 2016",
    caption:
      "Chairing the Speech, Image, Audio/Acoustics, and Video Processing session at IEEE ISESD 2016.",
    date: "28 Nov – 02 Dec 2016",
    location: "Bandung, Indonesia",
    category: "Conferences",
  },
  {
    id: "id-3",
    src: "/images/gallery/Indonesia_3.jpg",
    title: "IEEE Indonesia Section Symposium",
    caption:
      "Symposium proceedings supported by Pusat Mikroelektronika ITB and IEEE Section Indonesia.",
    date: "28 Nov – 02 Dec 2016",
    location: "Bandung, Indonesia",
    category: "International Visits",
  },
  {
    id: "csi-1",
    src: "/images/gallery/M2.jpg",
    title: "CSI National Seminar on Image Processing & Data Mining",
    caption:
      "CSI Sponsored One-Day National Seminar on Research Issues in Image Processing and Data Mining.",
    date: "03 December 2014",
    location: "Puducherry, India",
    category: "Workshops & Seminars",
  },
  {
    id: "csi-2",
    src: "/images/gallery/M3.jpg",
    title: "Invited Address at CSI Seminar",
    caption:
      "Delivering an invited talk on research issues in image processing and data mining.",
    date: "03 December 2014",
    location: "Puducherry, India",
    category: "Workshops & Seminars",
  },
  {
    id: "csi-3",
    src: "/images/gallery/M1.jpg",
    title: "CSI National Seminar Dignitaries",
    caption:
      "Faculty and organizing committee during the CSI Sponsored National Seminar.",
    date: "03 December 2014",
    location: "Puducherry, India",
    category: "Workshops & Seminars",
  },
  {
    id: "rgce-1",
    src: "/images/gallery/R1.JPG",
    title: "Keynote Address — Wireless & Network Security",
    caption:
      "Keynote Address at the National Level Symposium on Wireless and Network Security, Rajiv Gandhi College of Engineering.",
    date: "03 September 2014",
    location: "Pondicherry, India",
    category: "Guest Lectures",
  },
  {
    id: "rgce-2",
    src: "/images/gallery/R2.jpg",
    title: "Session Chair at Rajiv Gandhi College",
    caption:
      "Chairing technical paper sessions at the National Level Symposium on Wireless and Network Security.",
    date: "03 September 2014",
    location: "Pondicherry, India",
    category: "Guest Lectures",
  },
  {
    id: "rgce-3",
    src: "/images/gallery/R3.jpg",
    title: "Symposium Felicitation in Pondicherry",
    caption:
      "Inaugural felicitation during the National Level Symposium on Wireless and Network Security.",
    date: "03 September 2014",
    location: "Pondicherry, India",
    category: "Guest Lectures",
  },
  {
    id: "thai-1",
    src: "/images/gallery/Thai_1.jpg",
    title: "International Conference in Thailand",
    caption:
      "International Conference on Emerging Trends in Engineering and Technology, organized by IIE, Thailand.",
    date: "06–10 December 2013",
    location: "Phuket, Thailand",
    category: "Conferences",
  },
  {
    id: "thai-2",
    src: "/images/gallery/Thai_2.jpg",
    title: "Technical Presentation in Phuket",
    caption:
      "Presenting statistical color image retrieval research at the International Conference in Thailand.",
    date: "06–10 December 2013",
    location: "Phuket, Thailand",
    category: "Conferences",
  },
  {
    id: "thai-3",
    src: "/images/gallery/Thai_3.jpg",
    title: "International Conference Delegates in Thailand",
    caption:
      "International academic exchange during IIE Engineering & Technology Conference.",
    date: "06–10 December 2013",
    location: "Phuket, Thailand",
    category: "International Visits",
  },
  {
    id: "dt-1",
    src: "/images/gallery/d1.jpg",
    title: "VETTRI NICHAYAM Career Guidance Talk",
    caption:
      "Public lecture on Further Studies and Job Opportunities in Computer Science & IT organized by Daily Thanthi.",
    date: "03 May 2013",
    location: "Kallakurichi, India",
    category: "Guest Lectures",
  },
  {
    id: "dt-2",
    src: "/images/gallery/d2.jpg",
    title: "Addressing Students at Kallakurichi",
    caption:
      "Guiding school graduates on emerging opportunities in Computer Science and Information Technology.",
    date: "03 May 2013",
    location: "Kallakurichi, India",
    category: "Guest Lectures",
  },
  {
    id: "dt-3",
    src: "/images/gallery/d3.jpg",
    title: "Daily Thanthi Educational Outreach",
    caption:
      "Audience and panel during the VETTRI NICHAYAM career counselling programme.",
    date: "03 May 2013",
    location: "Kallakurichi, India",
    category: "Guest Lectures",
  },
  {
    id: "au10-1",
    src: "/images/gallery/1_SEETHA1.jpg",
    title: "National Seminar on Empirical Research Methods",
    caption:
      "National Seminar on Empirical Research Methods on Pattern Analysis conducted at Annamalai University.",
    date: "08–09 April 2010",
    location: "Annamalai University",
    category: "University Events",
  },
  {
    id: "au10-2",
    src: "/images/gallery/2_SEETHA20.jpg",
    title: "Pattern Analysis Seminar Session",
    caption:
      "Technical session during the National Seminar on Empirical Research Methods on Pattern Analysis.",
    date: "08–09 April 2010",
    location: "Annamalai University",
    category: "University Events",
  },
  {
    id: "au10-3",
    src: "/images/gallery/3_SEETHA17.jpg",
    title: "Annamalai University Seminar Participants",
    caption:
      "Faculty and research scholars at the National Seminar on Pattern Analysis.",
    date: "08–09 April 2010",
    location: "Annamalai University",
    category: "University Events",
  },
  {
    id: "my-1",
    src: "/images/gallery/1_Malaysia.jpg",
    title: "IEEE ICSIPA 2009 in Malaysia",
    caption:
      "International Conference on Signal and Image Processing Applications, IEEE Signal Processing Society, Malaysia Section.",
    date: "17–23 November 2009",
    location: "Kuala Lumpur, Malaysia",
    category: "Conferences",
  },
  {
    id: "my-2",
    src: "/images/gallery/2_Malaysia.jpg",
    title: "Stochastic Texture Analysis Presentation",
    caption:
      "Presenting Texture Analysis Based on a Family of Stochastic Models at IEEE ICSIPA 2009.",
    date: "17–23 November 2009",
    location: "Kuala Lumpur, Malaysia",
    category: "Conferences",
  },
  {
    id: "my-3",
    src: "/images/gallery/3_Malaysia.jpg",
    title: "Malaysia IEEE Conference Visit",
    caption:
      "International visit and academic networking at Kuala Lumpur, Malaysia.",
    date: "17–23 November 2009",
    location: "Kuala Lumpur, Malaysia",
    category: "International Visits",
  },
  {
    id: "dm-1",
    src: "/images/gallery/DM1.jpg",
    title: "National Workshop on Data Mining (2008)",
    caption:
      "National Workshop on Data Mining and Its Applications conducted at Annamalai University.",
    date: "21–22 March 2008",
    location: "Annamalai University",
    category: "Workshops & Seminars",
  },
  {
    id: "dm-2",
    src: "/images/gallery/DM2.jpg",
    title: "Data Mining Workshop Inauguration",
    caption:
      "Inaugural session of the National Workshop on Data Mining and Its Applications.",
    date: "21–22 March 2008",
    location: "Annamalai University",
    category: "Workshops & Seminars",
  },
  {
    id: "dm-3",
    src: "/images/gallery/DM3.jpg",
    title: "Workshop Delegates at Annamalai University",
    caption:
      "Participants and resource persons at the 2008 National Workshop on Data Mining.",
    date: "21–22 March 2008",
    location: "Annamalai University",
    category: "University Events",
  },
];
