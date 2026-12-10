// The Maestro programme. Each lesson is one chapter; add a chapter here and it
// appears on the landing page. See aidd/roadmap.md for what is planned.

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  /** A tempo marking, as on a recital programme. */
  tempo: string;
  status: 'open' | 'planned';
  summary: string;
  href?: string;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'doc-not',
    numeral: 'I',
    title: 'Đọc nốt',
    tempo: 'Allegretto',
    status: 'open',
    summary:
      'Nhìn nốt trên khuông, bấm tên nốt hoặc vị trí dòng và khe. Khóa sol, khóa fa, dòng kẻ phụ; dải nốt chỉnh theo trang sách bạn đang học.',
    href: '/doc-not',
  },
  {
    id: 'tiet-tau',
    numeral: 'II',
    title: 'Tiết tấu',
    tempo: 'Andante',
    status: 'planned',
    summary: 'Đọc và gõ nhịp: nốt tròn, trắng, đen, móc đơn và dấu lặng.',
  },
  {
    id: 'hai-khuong',
    numeral: 'III',
    title: 'Đọc hai khuông',
    tempo: 'Andantino',
    status: 'planned',
    summary: 'Khóa sol và khóa fa cùng lúc, như khi chơi bằng hai tay.',
  },
  {
    id: 'quang-hop-am',
    numeral: 'IV',
    title: 'Quãng và hợp âm',
    tempo: 'Moderato',
    status: 'planned',
    summary: 'Nhận ra khoảng cách giữa hai nốt, rồi tới các hợp âm ba.',
  },
  {
    id: 'dan-that',
    numeral: 'V',
    title: 'Chơi cùng đàn thật',
    tempo: 'Con brio',
    status: 'planned',
    summary: 'Nối đàn qua MIDI hoặc micro để trả lời bằng chính phím đàn.',
  },
];
