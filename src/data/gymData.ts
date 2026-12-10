export interface MembershipPlan {
  id: 'basic' | 'pro' | 'elite';
  name: string;
  modalPlanName: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  badge?: string;
  features: string[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface GymClassItem {
  id: string;
  title: string;
  modalPlanName: string;
  meta: string;
  description: string;
  ctaLabel: string;
  imageUrl: string;
  imageAlt: string;
  scheduleSlots: string[];
}

export interface TrainerItem {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  metric: string;
  quote: string;
  name: string;
  tenure: string;
  avatarUrl: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAjM5UiSt1UAb2ND1w5STUUuJL9jO55zihY7dJwB_viSCfyMhcIH8OyX1WZ_kORB-rq8NPcqORluoy5ZR7s6m0VYf2qlF1lZIYwyRecwtBEY6wOoJUTVw8vhG5WuszkgW3YudzTpQ6sC_nE_HPVHgiJWwyrmpJQAipkouzP85xENzmPZhIEf2gvoRzsufRYyNyxypN7yVB23QD2ZnG4-hS5nQCqMp-4sogSrk5l5WgcR7E';

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    modalPlanName: 'Basic Membership',
    description: 'Essential open-gym access for independent lifters.',
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      '24/7 strength floor & cardio access',
      'Locker rooms, showers & towel service',
      '1 complimentary onboarding assessment',
      'Mobile app workout tracking',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    modalPlanName: 'Pro Membership',
    description: 'Unlimited classes plus full strength & conditioning floor.',
    monthlyPrice: 89,
    annualPrice: 71,
    featured: true,
    badge: 'Most Popular',
    features: [
      'Everything in Basic',
      'Unlimited Strength, HIIT & Functional classes',
      'Monthly InBody composition & strength scan',
      '2 guest passes every month',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    modalPlanName: 'Elite Membership',
    description: '1-on-1 coaching, recovery suite, and custom programming.',
    monthlyPrice: 159,
    annualPrice: 127,
    features: [
      'Everything in Pro',
      '4 private 1-on-1 coaching sessions / month',
      'Custom macro & periodized training plan',
      'Unlimited sauna & cold plunge recovery',
    ],
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'trainers',
    icon: 'military_tech',
    title: 'Expert Trainers',
    description:
      'CSCS-certified strength coaches and former competitive athletes guiding your form and progression.',
  },
  {
    id: 'equipment',
    icon: 'fitness_center',
    title: 'Modern Equipment',
    description:
      'Calibrated Eleiko plates, competition benches, 40-yard conditioning turf, and plate-loaded machines.',
  },
  {
    id: 'memberships',
    icon: 'event_available',
    title: 'Flexible Memberships',
    description:
      'Month-to-month plans with zero lock-in contracts, pause options for travel, and 24/7 keycard entry.',
  },
  {
    id: 'programs',
    icon: 'monitoring',
    title: 'Results-Driven Programs',
    description:
      '12-week periodized training blocks paired with monthly body composition and lift-velocity tracking.',
  },
];

export const GYM_CLASSES: GymClassItem[] = [
  {
    id: 'strength',
    title: 'Strength',
    modalPlanName: 'Strength Class',
    meta: '60 MIN · MAX LOAD',
    description:
      'Progressive barbell cycles centered on squat, bench press, deadlift, and strict overhead strength.',
    ctaLabel: 'Book Session',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDHJ6i4XAW_qKLtbrXfyJYzBhqjTPELmQUX6sY2b9-Lr1CCTgXxvZJx0MdqVBLylgqyYUQSCTrUz_NF34z2dtXCUfkwCvhdF9txbFphAiaj8f5b_Ghesa9zTR5B9W-cIGPVpb4DZYJatQfmkXgYiKyo1vwz3qlYpBHz9JDPY8U0zB1h4nMjK9WyISj2BFTUE2fJQYeW7o0-u1w_-uGTrqZBkOnopErt_aXq7IBs66xwcMOLShgTwh4C',
    imageAlt: 'Athlete performing heavy barbell squat in power rack',
    scheduleSlots: ['Mon 6:00 AM · Marcus V.', 'Wed 5:30 PM · Marcus V.', 'Sat 9:00 AM · Devon B.'],
  },
  {
    id: 'hiit',
    title: 'HIIT',
    modalPlanName: 'HIIT Class',
    meta: '45 MIN · HIGH OUTPUT',
    description:
      'Metabolic conditioning intervals pairing sled drives, ski ergs, assault bikes, and kettlebell sprints.',
    ctaLabel: 'Book Session',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrApBnQ-1mtSNHiCYBHzpenC9vOekDu7d6Ts-jVHV-9zvtOWuqDGGwSzjkeWNJEYfdbV9k9oditoTRGmBQtCxrerp6d6hlqlIUMHfEsgyq2NQeTMX0gihyMHpt6t79C7jpgVsHSVfKDWKWyubnXxvs9E5F9lUbjvRCh9d3DvTcBuNOMsE6hv0Ol8IOvZ0_fFGq7mwQfNGcIIcOmkz_du3koU1w_kNYAQD3E_Wq_hGnGHtdIl1Q',
    imageAlt: 'Athlete pushing weighted prowler sled on dark turf',
    scheduleSlots: ['Tue 6:30 AM · Elena R.', 'Thu 6:00 PM · Elena R.', 'Sun 10:00 AM · Elena R.'],
  },
  {
    id: 'functional',
    title: 'Functional',
    modalPlanName: 'Functional Class',
    meta: '50 MIN · ATHLETIC',
    description:
      'Multi-planar movement, loaded carries, core stability, and explosive power for resilient athleticism.',
    ctaLabel: 'Book Session',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBA3uW09NFwk--SyLtTrpHBgbipx11bacbjZBuWC1t71hQCZfp3IBSO5xTFJ2pzmKiuf7AYRw0vT8r3kUIBcB-OWLUu1s6uokISWKH4ZWrjx4MJ_K-uNnGRcOCdFEipfMLZQnZQcUE9sjQmz6H13nFTh3gBlQFNaTV8h4nkr4Jl8F6-z6FHihiGegwe8FL7o3gIsVOHWiEIvO5foC20MKwpnCwpxowiR3m3Q9UJ589Mcui1UMRqaiLx_uI',
    imageAlt: 'Kettlebells and battle ropes in dark functional training bay',
    scheduleSlots: ['Mon 12:00 PM · Devon B.', 'Thu 7:00 AM · Devon B.', 'Sat 10:30 AM · Elena R.'],
  },
  {
    id: 'personal',
    title: 'Personal Training',
    modalPlanName: 'Personal Training',
    meta: '60 MIN · 1-ON-1',
    description:
      'Dedicated coaching tailored to your biomechanics, injury history, and exact strength milestones.',
    ctaLabel: 'Book Consult',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBdw6-72Ha35GNSIFLLbJnLBOFAHckrnkz660GezKOOSe7dY5TcL7FUn1p1VqGw4qzP-PY5GjxAp5NT6yclO1MMCHHFpndkz63HqUaD1UR_grLhZNbRPD4CpcvyzeazaoWPv23_w5bbztQGvbmSxPo4RVoYOYIkQHv1f3WPVdv1tUm4I--3dMa-uBJLi7yPBCOrma-HrkvlsmHhuGRARWuxC_vMea97bNzMOJzSrEtoNrbwM-ViwuHI',
    imageAlt: 'Strength coach spotting athlete on incline dumbbell press',
    scheduleSlots: ['Mon–Fri · Flexible 1-on-1', 'Sat–Sun · Morning Assessment'],
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: 'marcus',
    name: 'Marcus Vance',
    specialty: 'Powerlifting & Hypertrophy',
    bio: 'Former national powerlifting medalist with 11 years coaching raw barbell strength and competition prep.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2o4jwqTrU0Uf0ok5UMm7LORbXhcniUSaj9UxQDhMZx5jB-X5zHLhrLaF0YcxjAFDanGNZ4ZVPKUb0yTkVLEg2jBhSyT35ZDD-UnhwXLu1_AAUavJ3J57iMguKoRDeod1RqGxfsEFOOFYJqHOL4eBw_2Ao5wwD_ZdKSMcPmFGsyxLOBBTgTgB9CMoFmF51to3edqUAuO7C-mA2apq5-7lTQKVFX23ae_ZRtFcXcr_SzqsiE3IrjNo0',
    imageAlt: 'Marcus Vance, Head Strength Coach',
  },
  {
    id: 'elena',
    name: 'Elena Rostova',
    specialty: 'HIIT & Metabolic Conditioning',
    bio: 'NCAA Division I track alumna specializing in high-output interval engines and fat-loss body recomposition.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrATeZRJur0J3lh_7lzoO87rjKCL35Zmbcl9-5g6jLhhXjM_WTvYRP-VNIPXu53p79SaJpZeW3_5r1ovIj6emvvUZiiOKIcWLRc-6NOZqzsk_P01iULgq-mL2k0YnpxgHwQ92B7Gmau8NEjDCNeymBJfHxKNdbhPl0qOBRQ2sXMOPRlAiMQ9lXKemxtgkoS57jhHOM-BW0Wjk1D6yvfSrJDSbDvDLlr8IWOIwME21OwmrgBosWuk5Q',
    imageAlt: 'Elena Rostova, Conditioning Lead',
  },
  {
    id: 'devon',
    name: 'Devon Brooks',
    specialty: 'Olympic Lifting & Mobility',
    bio: 'USA Weightlifting Level 2 coach focused on explosive barbell mechanics, joint resilience, and athletic longevity.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCdo-4xutfnTHWY6RVKFjWfZLyFnGSYKi1qWSggMoqJ9mmCiXL1KSckZgQk0z31Loc6VTRl5FgYdczupWvm_cUsekJ4WxdytJZAH5VEH9K-AIRNeBDmZx_OidCLUyXWPEADl5IBD1M-hrMf9MQWpJaC1iu8LYlJprFyIbw4MQMC6G46xT_eqYIeTEpQrGHcERNj5v-xmuFckS-1iX09YrlhD35Bdcsc9OktWo5o2mtt9WZ8l7tMXA',
    imageAlt: 'Devon Brooks, Olympic Lifting & Mobility Coach',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sarah',
    metric: '+95 LB DEADLIFT IN 16 WEEKS',
    quote:
      '“The coaching here changed how I train. Having a structured 12-week block and real barbell feedback took my deadlift from 185 to 280 lbs without a single tweak.”',
    name: 'Sarah Jenkins',
    tenure: 'Pro Member · 14 months',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBcTaphEvyH_HJCecgTpIjM9wvFOpHvA9IBLCrFQzp7_cUGcWN2LaaFSxuTY344Ym3qdQQe6RqnYxMBHed1MRUAX9qRWaGd3CqWMjMP-ykA_XP_0kLG1-z_inK-9FGoke2x2TnybW5ci5LG8wKpU1YG4lXsdKHss2EWyPD8bvzdcIjY54PTAS8H3Tv4ATW4Ucn_MP-vOU9TetLwsOFTAr7BdZ0sHSPRuwUu3XZaQPR5vpLLnjnm',
  },
  {
    id: 'david',
    metric: '-18 LB FAT LOSS · +6 LB MUSCLE',
    quote:
      '“Zero crowds waiting for racks, 24/7 access before my 6 AM shifts, and HIIT sessions that actually push you. Best investment I have made in my health.”',
    name: 'David Chen',
    tenure: 'Elite Member · 9 months',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAZ03qncKEJMXJAAABBluFkPMycsgHKOahN0MjIs5JkLE3IZgpB5RWXVzoYb9EnUOe4sS7-2QVYGtxyNuZrrQbf8FAeCaOx1KRMYsSc1SQznuFm5CtbLbQx12JuQ3ywO8iioQg76GnKCVIPI2Ge2cAQevGKiGg6JIVrgYPAZs52ldVuXpTUtYX9HWQWVPx5Q068PkHR-W7rIl_0FeIOTZ8fn5EMDjvh18fQdaTFLxf_idZbBEs',
  },
  {
    id: 'maya',
    metric: 'FIRST UNASSISTED PULL-UPS',
    quote:
      '“I walked in intimidated by free weights. Six months later I hit five strict pull-ups and genuinely look forward to every morning session.”',
    name: 'Maya Patel',
    tenure: 'Pro Member · 6 months',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCYp8Fo9WWhKdOjOWceD7_Xqj3aO7v3gdgJLlyF-k_lvNFD1gkIS4K7ORfuh7K_7PaocHiCdjzPJlJhVkUVqMgSmg-V60q94vBB4mtd-dnB311oYmbzLJ41FcF27i-wFgJGMvlvNDEIbOagU0oEdqoFW11xqAjMGou1U53_MKixSVd5lRIv3KOyNRgDQHAqMPXDgE2ml84hek3It-ZuNAzb6K6O_iHODnZYFdiZfNEXvCzuYpE',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'experience',
    question: 'Do I need prior barbell experience before joining?',
    answer:
      'No. Every membership includes a 1-on-1 onboarding movement assessment where a CSCS coach dials in your squat, hinge, and press mechanics before you join group classes or train solo.',
  },
  {
    id: 'contracts',
    question: 'Are there long-term contracts or cancellation fees?',
    answer:
      'Never. Monthly plans run month-to-month with zero initiation fees, and you can pause for travel or cancel anytime directly from your member account before your next billing cycle.',
  },
  {
    id: 'trial',
    question: 'What does the 7-Day Free Trial include?',
    answer:
      'You get full 24/7 keycard access to the strength floor, conditioning turf, locker rooms, and one coach-led Strength, HIIT, or Functional small-group session during your trial week.',
  },
  {
    id: 'crowds',
    question: 'Do members wait for power racks during peak hours?',
    answer:
      'We cap total club capacity and maintain 18 competition power racks with calibrated plates, plus cap all group classes at 14 athletes, so you never lose momentum waiting for a platform.',
  },
];

