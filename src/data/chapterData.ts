import { Book } from './types';

// 66권 성경책의 장 수
export const bibleChapterCounts: Record<string, number> = {
  // 구약 (39권)
  '1': 50,   // 창세기
  '2': 40,   // 출애굽기
  '3': 27,   // 레위기
  '4': 36,   // 민수기
  '5': 34,   // 신명기
  '6': 24,   // 여호수아
  '7': 21,   // 사사기
  '8': 4,    // 룻기
  '9': 31,   // 사무엘상
  '10': 24,  // 사무엘하
  '11': 22,  // 열왕기상
  '12': 25,  // 열왕기하
  '13': 29,  // 역대상
  '14': 36,  // 역대하
  '15': 10,  // 에스라
  '16': 13,  // 느헤미야
  '17': 10,  // 에스더
  '18': 42,  // 욥기
  '19': 150, // 시편
  '20': 31,  // 잠언
  '21': 12,  // 전도서
  '22': 8,   // 아가
  '23': 66,  // 이사야
  '24': 52,  // 예레미야
  '25': 5,   // 예레미야애가
  '26': 48,  // 에스겔
  '27': 12,  // 다니엘
  '28': 14,  // 호세아
  '29': 3,   // 요엘
  '30': 9,   // 아모스
  '31': 1,   // 오바댜
  '32': 4,   // 요나
  '33': 7,   // 미가
  '34': 3,   // 나훔
  '35': 3,   // 하박국
  '36': 3,   // 스바냐
  '37': 2,   // 학개
  '38': 14,  // 스가랴
  '39': 4,   // 말라기

  // 신약 (27권)
  '40': 28,  // 마태복음
  '41': 16,  // 마가복음
  '42': 24,  // 누가복음
  '43': 21,  // 요한복음
  '44': 28,  // 사도행전
  '45': 16,  // 로마서
  '46': 16,  // 고린도전서
  '47': 13,  // 고린도후서
  '48': 6,   // 갈라디아서
  '49': 6,   // 에베소서
  '50': 4,   // 빌립보서
  '51': 4,   // 골로새서
  '52': 5,   // 데살로니가전서
  '53': 3,   // 데살로니가후서
  '54': 6,   // 디모데전서
  '55': 4,   // 디모데후서
  '56': 3,   // 디도서
  '57': 1,   // 빌레몬서
  '58': 13,  // 히브리서
  '59': 5,   // 야고보서
  '60': 5,   // 베드로전서
  '61': 3,   // 베드로후서
  '62': 5,   // 요한일서
  '63': 1,   // 요한이서
  '64': 1,   // 요한삼서
  '65': 1,   // 유다서
  '66': 22,  // 요한계시록
};

// 색상 밝기 조절 함수
function adjustColorBrightness(hexColor: string, index: number, total: number): string {
  // hex를 RGB로 변환
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);

  // 장 인덱스에 따라 밝기 변화 (-15% ~ +15%)
  const ratio = total > 1 ? (index / (total - 1)) - 0.5 : 0;
  const adjustment = ratio * 0.3; // -0.15 ~ +0.15

  const adjustChannel = (channel: number) => {
    const adjusted = channel + (255 - channel) * adjustment;
    return Math.max(0, Math.min(255, Math.round(adjusted)));
  };

  const newR = adjustChannel(r);
  const newG = adjustChannel(g);
  const newB = adjustChannel(b);

  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
}

// 장 아이템 생성 함수
export function generateChapterItems(book: Book): Book[] {
  const chapterCount = bibleChapterCounts[book.id] || 1;
  return Array.from({ length: chapterCount }, (_, i) => ({
    id: `${book.id}-chapter-${i + 1}`,
    title: `${i + 1}장`,
    coverColor: adjustColorBrightness(book.coverColor, i, chapterCount),
    imageUrl: `https://picsum.photos/seed/${book.id}-${i + 1}/800/600`,
  }));
}
