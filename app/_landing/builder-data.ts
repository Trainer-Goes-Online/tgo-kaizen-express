/** The builder's steps 1 to 3, shared by the on-page teaser and the builder. */

export const NOT_SURE = 'Not sure';

/* photo: placeholder label until img (a real photo) is supplied. */
export type Option = { name: string; body: string; photo?: string; img?: string; pos?: string };

export type PickStep = {
  key: 'calm' | 'move' | 'recover';
  tag: string;
  row: string;
  title: string;
  sub: string;
  options: Option[];
};

const unsure: Option = { name: NOT_SURE, body: "We'll help you pick on the call." };

export const PICK_STEPS: PickStep[] = [
  {
    key: 'calm',
    tag: 'STEP 1 OF 4 · CALM',
    row: 'Calm',
    title: 'Start with calm',
    sub: 'How do you want to start your morning?',
    options: [
      {
        name: 'Sound healing',
        body: 'Lie back, the bowls ring, your mind goes quiet.',
        photo: 'Photo: sound healing at Kaizen',
        img: '/art/opt-sound.webp',
      },
      {
        name: 'Breathwork',
        body: 'Slow, guided breathing. Nothing to get right.',
        photo: 'Photo: breathwork at Kaizen',
        img: '/art/opt-breath.webp',
        pos: '50% 0%',
      },
      unsure,
    ],
  },
  {
    key: 'move',
    tag: 'STEP 2 OF 4 · MOVE',
    row: 'Move',
    title: 'Move',
    sub: 'Any fitness level is fine.',
    options: [
      {
        name: 'Yoga',
        body: 'Long stretches for stiff legs and back.',
        photo: 'Photo: yoga at Kaizen',
        img: '/art/s3-move.webp',
        pos: '45% 50%',
      },
      {
        name: 'Pilates',
        body: 'Slow, controlled, you feel it in your core.',
        photo: 'Photo: Pilates at Kaizen',
        img: '/art/opt-pilates.webp',
        pos: '65% 50%',
      },
      unsure,
    ],
  },
  {
    key: 'recover',
    tag: 'STEP 3 OF 4 · RECOVER',
    row: 'Recover',
    title: 'Recover',
    sub: 'Pick one. Cold, warm, or easy.',
    options: [
      {
        name: 'Ice bath',
        body: 'One cold shock, then wide awake.',
        photo: 'Photo: ice bath at Kaizen',
        img: '/art/opt-icebath.webp',
        pos: '50% 35%',
      },
      {
        name: 'Sauna',
        body: 'Warm, heavy, slow.',
        photo: 'Photo: sauna at Kaizen',
        img: '/art/opt-sauna.webp',
        pos: '50% 15%',
      },
      {
        name: 'Compression boots',
        body: 'Legs squeezed, then light.',
        photo: 'Photo: compression boots at Kaizen',
        img: '/art/opt-boots.webp',
        pos: '45% 50%',
      },
      {
        name: 'Red light',
        body: 'Lie back under warm red light.',
        photo: 'Photo: red light at Kaizen',
        img: '/art/opt-redlight.webp',
        pos: '50% 62%',
      },
      unsure,
    ],
  },
];

export const DAY_TAG = 'STEP 4 OF 4 · YOUR DAY';
