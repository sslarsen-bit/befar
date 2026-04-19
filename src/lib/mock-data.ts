/**
 * Mock data for Befar demo.
 * Replaces Supabase calls so the app works standalone.
 */

import type {
  Profile,
  ContractorProfile,
  Inspection,
  Room,
  InspectionPhoto,
  InspectionAnswer,
  QuestionTemplate,
  Quote,
  Message,
} from '@/types/database';

// ─── Profiles ────────────────────────────────────────────────

export const DEMO_CONTRACTOR_USER: Profile = {
  id: 'user-contractor-1',
  role: 'contractor',
  full_name: 'Torjus Underbekken',
  phone: '+47 912 34 567',
  email: 'torjus@underbekken-ror.no',
  avatar_url: null,
  created_at: '2026-03-01T10:00:00Z',
  updated_at: '2026-04-10T08:00:00Z',
};

export const DEMO_CUSTOMER_1: Profile = {
  id: 'user-customer-1',
  role: 'customer',
  full_name: 'Marte Haugen',
  phone: '+47 976 54 321',
  email: 'marte.haugen@gmail.com',
  avatar_url: null,
  created_at: '2026-04-10T14:20:00Z',
  updated_at: '2026-04-10T14:20:00Z',
};

export const DEMO_CUSTOMER_2: Profile = {
  id: 'user-customer-2',
  role: 'customer',
  full_name: 'Erik Johansen',
  phone: '+47 481 23 456',
  email: 'erik.johansen@outlook.com',
  avatar_url: null,
  created_at: '2026-04-12T09:15:00Z',
  updated_at: '2026-04-12T09:15:00Z',
};

export const DEMO_CUSTOMER_3: Profile = {
  id: 'user-customer-3',
  role: 'customer',
  full_name: 'Silje Kristiansen',
  phone: '+47 922 87 654',
  email: 'silje.k@hotmail.com',
  avatar_url: null,
  created_at: '2026-04-14T11:30:00Z',
  updated_at: '2026-04-14T11:30:00Z',
};

// ─── Contractor Profile ──────────────────────────────────────

export const DEMO_CONTRACTOR_PROFILE: ContractorProfile = {
  id: 'contractor-1',
  user_id: 'user-contractor-1',
  company_name: 'Underbekken Rør AS',
  org_number: '923456789',
  trades: ['rorlegger'],
  service_area: ['Oslo', 'Bærum', 'Asker', 'Nordre Follo'],
  bio: 'Rørlegger med 12 års erfaring. Spesialist på bad og VVS.',
  website: 'https://underbekken-ror.no',
  is_verified: true,
  created_at: '2026-03-01T10:00:00Z',
  updated_at: '2026-04-10T08:00:00Z',
};

// ─── Inspections ─────────────────────────────────────────────

export const DEMO_INSPECTIONS: Inspection[] = [
  {
    id: 'insp-1',
    customer_id: 'user-customer-1',
    contractor_id: 'contractor-1',
    job_type: 'bad',
    title: 'Totalrenovering bad, Torshov',
    description: 'Badet er fra 1998 og trenger totalrenovering. Ønsker nytt sluk, nye fliser, ny dusj og vask. Mulig at rørene også må byttes.',
    address_street: 'Sandakerveien 24B',
    address_city: 'Oslo',
    address_zip: '0473',
    status: 'analyzed',
    ai_summary: `**Oppsummering**
Kunden ønsker totalrenovering av et bad på 6,2 m² fra 1998. Badet har kobberrør, skrusikringer og mangler membran – typisk for denne årgangen. Det er behov for komplett riving, ny membran, nytt sluk, nye rør, fliser og innredning.

**Viktige funn**
• Kobberrør under vask – estimert 25+ år gamle, bør byttes til PEX
• Skrusikringer i sikringsskapet – el-anlegget bør oppgraderes til automatsikringer for å møte gjeldende krav (NEK 400)
• Ingen eksisterende membran – hele rommet må ha ny våtromsmembran etter TEK17
• Rundt sluk i gulv – standard plassering, kan gjenbrukes hvis tilstand er god

**Mulige komplikasjoner**
• Skjulte fuktskader bak fliser – vanlig i bad fra 90-tallet uten membran
• El-oppgradering kan kreve elektriker som tilleggsarbeid
• Dersom bærelag i gulv er skadet, kan det kreve ekstra grunnarbeid

**Anbefaling**
Fysisk befaring er ikke strengt nødvendig for tilbudsgivning, men det anbefales en kort befaring for å sjekke tilstand bak én flis og verifisere røropplegg i vegg.`,
    ai_price_estimate_low: 180000,
    ai_price_estimate_high: 280000,
    ai_needs_physical_inspection: false,
    ai_analysis_completed_at: '2026-04-10T15:00:00Z',
    submitted_at: '2026-04-10T14:45:00Z',
    created_at: '2026-04-10T14:20:00Z',
    updated_at: '2026-04-10T15:00:00Z',
  },
  {
    id: 'insp-2',
    customer_id: 'user-customer-2',
    contractor_id: 'contractor-1',
    job_type: 'bad',
    title: 'Oppussing gjestebad, Frogner',
    description: 'Lite gjestebad som trenger nye fliser og nytt toalett. Relativt nytt rør-opplegg fra 2015.',
    address_street: 'Bygdøy allé 47',
    address_city: 'Oslo',
    address_zip: '0265',
    status: 'quoted',
    ai_summary: `**Oppsummering**
Mindre gjestebad på 3,1 m² med relativt nytt røropplegg (2015). Kunden ønsker nye fliser og nytt toalett. Arbeidet er begrenset i omfang – rør og membran ser ut til å være i god stand.

**Viktige funn**
• Plastrør (PEX) under vask – nyere installasjon, god tilstand
• Automatsikringer – el-anlegget er oppdatert
• Eksisterende membran til stede – kun behov for å verifisere at den er intakt

**Anbefaling**
Fysisk befaring er ikke nødvendig. Tilbudet kan sendes basert på denne befaringen.`,
    ai_price_estimate_low: 65000,
    ai_price_estimate_high: 95000,
    ai_needs_physical_inspection: false,
    ai_analysis_completed_at: '2026-04-12T10:00:00Z',
    submitted_at: '2026-04-12T09:30:00Z',
    created_at: '2026-04-12T09:15:00Z',
    updated_at: '2026-04-13T11:00:00Z',
  },
  {
    id: 'insp-3',
    customer_id: 'user-customer-3',
    contractor_id: 'contractor-1',
    job_type: 'kjokken',
    title: 'Nytt kjøkken med rørarbeid, Majorstuen',
    description: 'Skal bytte kjøkken (Sigdal bestilt) og trenger rørlegger for å flytte vann- og avløpspunkter.',
    address_street: 'Kirkeveien 114',
    address_city: 'Oslo',
    address_zip: '0361',
    status: 'accepted',
    ai_summary: `**Oppsummering**
Kunden har bestilt nytt Sigdal-kjøkken og trenger rørleggerarbeid for å flytte vann- og avløpspunkter. Kjøkkenet er ca. 12 m². Oppdraget er kun rørleggerarbeid – montering av kjøkken gjøres av andre.

**Viktige funn**
• Vann- og avløpspunkter må flyttes ca. 1,5 meter langs veggen
• Eksisterende rør er kobber – vurder overgang til PEX
• Oppvaskmaskin trenger nytt vannuttak

**Anbefaling**
Kort befaring anbefales for å planlegge rørføring bak nytt kjøkken.`,
    ai_price_estimate_low: 25000,
    ai_price_estimate_high: 45000,
    ai_needs_physical_inspection: true,
    ai_analysis_completed_at: '2026-04-14T12:00:00Z',
    submitted_at: '2026-04-14T11:45:00Z',
    created_at: '2026-04-14T11:30:00Z',
    updated_at: '2026-04-15T09:00:00Z',
  },
  {
    id: 'insp-4',
    customer_id: 'user-customer-1',
    contractor_id: 'contractor-1',
    job_type: 'bad',
    title: 'Lekkasje under servant, Grünerløkka',
    description: 'Det drypper fra rørene under servanten. Tror det er fra en skjøt. Trenger noen til å fikse det raskt.',
    address_street: 'Markveien 56',
    address_city: 'Oslo',
    address_zip: '0550',
    status: 'analyzed',
    ai_summary: `**Oppsummering**
Kunden rapporterer lekkasje fra rørskjøt under servant. Basert på bildene ser det ut som en løs kobling på kobberrør. Sannsynligvis en enkel reparasjon.

**Viktige funn**
• Synlig drypping fra T-stykke under vask
• Kobberrør med kompresjonsfitting – kan strammes eller byttes
• Ingen synlige fuktskader på skap eller gulv ennå

**Anbefaling**
Enkel jobb som kan løses på 1-2 timer. Fysisk befaring ikke nødvendig.`,
    ai_price_estimate_low: 2500,
    ai_price_estimate_high: 5000,
    ai_needs_physical_inspection: false,
    ai_analysis_completed_at: '2026-04-16T08:30:00Z',
    submitted_at: '2026-04-16T08:15:00Z',
    created_at: '2026-04-16T08:00:00Z',
    updated_at: '2026-04-16T08:30:00Z',
  },
];

// ─── Rooms ───────────────────────────────────────────────────

export const DEMO_ROOMS: Room[] = [
  {
    id: 'room-1',
    inspection_id: 'insp-1',
    name: 'Bad',
    floor_plan_url: null,
    scan_data_url: null,
    width_cm: 220,
    length_cm: 282,
    height_cm: 240,
    area_sqm: 6.2,
    notes: 'Rektangulært rom med vindu mot bakgård.',
    created_at: '2026-04-10T14:25:00Z',
  },
  {
    id: 'room-2',
    inspection_id: 'insp-2',
    name: 'Gjestebad',
    floor_plan_url: null,
    scan_data_url: null,
    width_cm: 155,
    length_cm: 200,
    height_cm: 240,
    area_sqm: 3.1,
    notes: null,
    created_at: '2026-04-12T09:20:00Z',
  },
  {
    id: 'room-3',
    inspection_id: 'insp-3',
    name: 'Kjøkken',
    floor_plan_url: null,
    scan_data_url: null,
    width_cm: 300,
    length_cm: 400,
    height_cm: 260,
    area_sqm: 12.0,
    notes: 'L-formet kjøkken. Nytt opplegg langs den lengste veggen.',
    created_at: '2026-04-14T11:35:00Z',
  },
];

// ─── Photos ──────────────────────────────────────────────────

export const DEMO_PHOTOS: InspectionPhoto[] = [
  {
    id: 'photo-1',
    inspection_id: 'insp-1',
    room_id: 'room-1',
    category: 'oversikt',
    storage_path: 'inspection-photos/insp-1/oversikt-1.jpg',
    url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop',
    caption: 'Oversiktsbilde av badet',
    ai_description: 'Eldre bad med hvite keramiske fliser fra ca. 1998. Badekar til venstre, servant med speil til høyre. Synlig slitasje på fuger.',
    ai_findings: { condition: 'slitt', estimated_age: '25+ år', tile_type: 'keramisk' },
    sort_order: 1,
    created_at: '2026-04-10T14:30:00Z',
  },
  {
    id: 'photo-2',
    inspection_id: 'insp-1',
    room_id: 'room-1',
    category: 'ror_under_vask',
    storage_path: 'inspection-photos/insp-1/ror-1.jpg',
    url: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop',
    caption: 'Rør under vasken',
    ai_description: 'Kobberrør med kompresjonsfittings. Grønn patina indikerer alder på 20+ år. Ingen synlig lekkasje, men fittings bør byttes ved renovering.',
    ai_findings: { pipe_type: 'kobber', estimated_age: '20+ år', issues: ['patina', 'gamle fittings'] },
    sort_order: 2,
    created_at: '2026-04-10T14:31:00Z',
  },
  {
    id: 'photo-3',
    inspection_id: 'insp-1',
    room_id: 'room-1',
    category: 'sikringsskap',
    storage_path: 'inspection-photos/insp-1/sikring-1.jpg',
    url: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=400&fit=crop',
    caption: 'Sikringsskapet',
    ai_description: 'Eldre sikringsskap med skrusikringer. Må oppgraderes til automatsikringer for å møte gjeldende krav (NEK 400).',
    ai_findings: { type: 'skrusikringer', needs_upgrade: true, standard: 'NEK 400 ikke oppfylt' },
    sort_order: 3,
    created_at: '2026-04-10T14:32:00Z',
  },
  {
    id: 'photo-4',
    inspection_id: 'insp-1',
    room_id: 'room-1',
    category: 'sluk',
    storage_path: 'inspection-photos/insp-1/sluk-1.jpg',
    url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=400&fit=crop',
    caption: 'Sluket i gulvet',
    ai_description: 'Rundt sluk i gulvet, standard type. Ser ut til å fungere, men bør byttes ved totalrenovering for å sikre korrekt membrantilslutning.',
    ai_findings: { type: 'rundt sluk', condition: 'ok', recommendation: 'bytt ved renovering' },
    sort_order: 4,
    created_at: '2026-04-10T14:33:00Z',
  },
  {
    id: 'photo-5',
    inspection_id: 'insp-1',
    room_id: 'room-1',
    category: 'fliser',
    storage_path: 'inspection-photos/insp-1/fliser-1.jpg',
    url: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&h=400&fit=crop',
    caption: 'Gulvfliser',
    ai_description: 'Hvite keramiske gulvfliser, 15x15 cm. Slitte fuger med noe misfarging. Ingen synlige sprekker.',
    ai_findings: { type: 'keramisk', size: '15x15cm', condition: 'slitt', issues: ['misfarging i fuger'] },
    sort_order: 5,
    created_at: '2026-04-10T14:34:00Z',
  },
  {
    id: 'photo-6',
    inspection_id: 'insp-4',
    room_id: null,
    category: 'ror_under_vask',
    storage_path: 'inspection-photos/insp-4/ror-1.jpg',
    url: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop',
    caption: 'Her er lekkasjen',
    ai_description: 'Synlig drypping fra T-stykke på kobberrør under servant. Kompresjonsfitting ser ut til å være løs.',
    ai_findings: { pipe_type: 'kobber', issue: 'lekkasje ved T-stykke', severity: 'lav', fix: 'stram eller bytt fitting' },
    sort_order: 1,
    created_at: '2026-04-16T08:05:00Z',
  },
];

// ─── Question Templates ──────────────────────────────────────

export const DEMO_QUESTIONS: QuestionTemplate[] = [
  { id: 'q-1', job_type: 'bad', question_text: 'Er det gulvvarme i badet i dag?', input_type: 'yes_no_unknown', options: ['Ja', 'Nei', 'Vet ikke'], image_examples: null, sort_order: 1, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-2', job_type: 'bad', question_text: 'Hva slags fliser er det på gulvet?', input_type: 'single_choice', options: ['Keramiske fliser', 'Naturstein', 'Vinyl', 'Annet', 'Vet ikke'], image_examples: null, sort_order: 2, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-3', job_type: 'bad', question_text: 'Når ble badet sist totalrenovert?', input_type: 'single_choice', options: ['Aldri', '0–5 år siden', '5–15 år siden', '15+ år siden', 'Vet ikke'], image_examples: null, sort_order: 3, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-4', job_type: 'bad', question_text: 'Har badet membran (vanntetting)?', input_type: 'yes_no_unknown', options: ['Ja', 'Nei', 'Vet ikke'], image_examples: null, sort_order: 4, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-5', job_type: 'bad', question_text: 'Hva slags sluk har du?', input_type: 'single_choice', options: ['Rundt sluk i gulv', 'Langsgående renne', 'Vet ikke'], image_examples: null, sort_order: 5, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-6', job_type: 'bad', question_text: 'Hva slags rør ser du under vasken?', input_type: 'single_choice', options: ['Kobberrør', 'Plastrør', 'Blandede', 'Vet ikke'], image_examples: null, sort_order: 6, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-7', job_type: 'bad', question_text: 'Ønsker du badekar, dusj, eller begge?', input_type: 'single_choice', options: ['Kun dusj', 'Kun badekar', 'Begge', 'Usikker'], image_examples: null, sort_order: 7, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-8', job_type: 'bad', question_text: 'Har du valgt fliser/materialer, eller trenger du hjelp?', input_type: 'single_choice', options: ['Har valgt', 'Trenger hjelp', 'Har noen ideer'], image_examples: null, sort_order: 8, is_active: true, created_at: '2026-01-01T00:00:00Z' },
  { id: 'q-9', job_type: 'bad', question_text: 'Er det noe spesielt håndverkeren bør vite?', input_type: 'text', options: null, image_examples: null, sort_order: 9, is_active: true, created_at: '2026-01-01T00:00:00Z' },
];

// ─── Answers ─────────────────────────────────────────────────

export const DEMO_ANSWERS: InspectionAnswer[] = [
  { id: 'a-1', inspection_id: 'insp-1', question_id: 'q-1', answer_value: 'Nei', answer_json: null, created_at: '2026-04-10T14:35:00Z' },
  { id: 'a-2', inspection_id: 'insp-1', question_id: 'q-2', answer_value: 'Keramiske fliser', answer_json: null, created_at: '2026-04-10T14:35:30Z' },
  { id: 'a-3', inspection_id: 'insp-1', question_id: 'q-3', answer_value: '15+ år siden', answer_json: null, created_at: '2026-04-10T14:36:00Z' },
  { id: 'a-4', inspection_id: 'insp-1', question_id: 'q-4', answer_value: 'Vet ikke', answer_json: null, created_at: '2026-04-10T14:36:30Z' },
  { id: 'a-5', inspection_id: 'insp-1', question_id: 'q-5', answer_value: 'Rundt sluk i gulv', answer_json: null, created_at: '2026-04-10T14:37:00Z' },
  { id: 'a-6', inspection_id: 'insp-1', question_id: 'q-6', answer_value: 'Kobberrør', answer_json: null, created_at: '2026-04-10T14:37:30Z' },
  { id: 'a-7', inspection_id: 'insp-1', question_id: 'q-7', answer_value: 'Kun dusj', answer_json: null, created_at: '2026-04-10T14:38:00Z' },
  { id: 'a-8', inspection_id: 'insp-1', question_id: 'q-8', answer_value: 'Har noen ideer', answer_json: null, created_at: '2026-04-10T14:38:30Z' },
  { id: 'a-9', inspection_id: 'insp-1', question_id: 'q-9', answer_value: 'Naboen hadde fuktskader – litt bekymret for at det er det samme her.', answer_json: null, created_at: '2026-04-10T14:39:00Z' },
];

// ─── Quotes ──────────────────────────────────────────────────

export const DEMO_QUOTES: Quote[] = [
  {
    id: 'quote-1',
    inspection_id: 'insp-2',
    contractor_id: 'contractor-1',
    status: 'sent',
    title: 'Tilbud – Oppussing gjestebad',
    description: 'Komplett oppussing av gjestebad inkl. riving av eksisterende fliser, nye fliser på gulv og vegg, og montering av nytt toalett.',
    line_items: [
      { description: 'Riving og bortkjøring av avfall', amount: 8000 },
      { description: 'Nytt sluk og rørarbeid', amount: 12000 },
      { description: 'Membran (vegg og gulv)', amount: 15000 },
      { description: 'Flislegging gulv og vegg', amount: 25000 },
      { description: 'Montering toalett og servant', amount: 8000 },
      { description: 'Materialer (lim, fuge, membran)', amount: 7000 },
    ],
    total_amount: 75000,
    valid_until: '2026-04-30',
    public_url: null,
    sent_at: '2026-04-13T11:00:00Z',
    viewed_at: '2026-04-13T14:20:00Z',
    responded_at: null,
    customer_note: null,
    created_at: '2026-04-13T10:45:00Z',
    updated_at: '2026-04-13T14:20:00Z',
  },
  {
    id: 'quote-2',
    inspection_id: 'insp-3',
    contractor_id: 'contractor-1',
    status: 'accepted',
    title: 'Tilbud – Rørarbeid kjøkken, Majorstuen',
    description: 'Flytting av vann- og avløpspunkter for nytt Sigdal-kjøkken. Inkluderer nytt vannuttak for oppvaskmaskin.',
    line_items: [
      { description: 'Demontering eksisterende rør', amount: 4000 },
      { description: 'Nye vannrør (PEX) med tilkoblinger', amount: 12000 },
      { description: 'Nytt avløp med fall', amount: 8000 },
      { description: 'Vannuttak oppvaskmaskin', amount: 3500 },
      { description: 'Testing og tetthetsprøving', amount: 2500 },
      { description: 'Materialer', amount: 5000 },
    ],
    total_amount: 35000,
    valid_until: '2026-04-28',
    public_url: null,
    sent_at: '2026-04-14T16:00:00Z',
    viewed_at: '2026-04-14T18:30:00Z',
    responded_at: '2026-04-15T09:00:00Z',
    customer_note: 'Flott tilbud! Passer det å starte uke 18?',
    created_at: '2026-04-14T15:30:00Z',
    updated_at: '2026-04-15T09:00:00Z',
  },
];

// ─── Messages ────────────────────────────────────────────────

export const DEMO_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    inspection_id: 'insp-1',
    sender_id: 'user-customer-1',
    body: 'Hei! Takk for at du tok imot befaringen. Lurer på om det er mulig å starte i mai?',
    is_read: true,
    created_at: '2026-04-11T09:00:00Z',
  },
  {
    id: 'msg-2',
    inspection_id: 'insp-3',
    sender_id: 'user-customer-3',
    body: 'Flott tilbud! Passer det å starte uke 18? Kjøkkenet leveres da.',
    is_read: true,
    created_at: '2026-04-15T09:00:00Z',
  },
  {
    id: 'msg-3',
    inspection_id: 'insp-3',
    sender_id: 'user-contractor-1',
    body: 'Hei Silje! Uke 18 passer perfekt. Jeg kommer innom mandag morgen for en kjapp befaring og planlegging. Sender oppdatert tidsplan etterpå.',
    is_read: false,
    created_at: '2026-04-15T10:15:00Z',
  },
];

// ─── Helper functions ────────────────────────────────────────

export function getInspection(id: string) {
  return DEMO_INSPECTIONS.find((i) => i.id === id) ?? null;
}

export function getInspectionRooms(inspectionId: string) {
  return DEMO_ROOMS.filter((r) => r.inspection_id === inspectionId);
}

export function getInspectionPhotos(inspectionId: string) {
  return DEMO_PHOTOS.filter((p) => p.inspection_id === inspectionId);
}

export function getInspectionAnswers(inspectionId: string) {
  return DEMO_ANSWERS.filter((a) => a.inspection_id === inspectionId);
}

export function getInspectionQuotes(inspectionId: string) {
  return DEMO_QUOTES.filter((q) => q.inspection_id === inspectionId);
}

export function getCustomer(customerId: string) {
  const customers = [DEMO_CUSTOMER_1, DEMO_CUSTOMER_2, DEMO_CUSTOMER_3];
  return customers.find((c) => c.id === customerId) ?? null;
}

export function getQuestionsForJobType(jobType: string) {
  return DEMO_QUESTIONS.filter((q) => q.job_type === jobType);
}
