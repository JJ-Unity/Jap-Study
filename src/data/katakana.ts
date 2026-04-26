export interface KatakanaChar {
  char: string;
  romaji: string;
  group: 'basic' | 'dakuon' | 'handakuon' | 'combination';
  subcategory: string;
}

export const KATAKANA_DATA: KatakanaChar[] = [
  // Basic - A Group
  { char: 'ア', romaji: 'a', group: 'basic', subcategory: 'a-o' },
  { char: 'イ', romaji: 'i', group: 'basic', subcategory: 'a-o' },
  { char: 'ウ', romaji: 'u', group: 'basic', subcategory: 'a-o' },
  { char: 'エ', romaji: 'e', group: 'basic', subcategory: 'a-o' },
  { char: 'オ', romaji: 'o', group: 'basic', subcategory: 'a-o' },
  // K Group
  { char: 'カ', romaji: 'ka', group: 'basic', subcategory: 'ka-ko' },
  { char: 'キ', romaji: 'ki', group: 'basic', subcategory: 'ka-ko' },
  { char: 'ク', romaji: 'ku', group: 'basic', subcategory: 'ka-ko' },
  { char: 'ケ', romaji: 'ke', group: 'basic', subcategory: 'ka-ko' },
  { char: 'コ', romaji: 'ko', group: 'basic', subcategory: 'ka-ko' },
  // S Group
  { char: 'サ', romaji: 'sa', group: 'basic', subcategory: 'sa-so' },
  { char: 'シ', romaji: 'shi', group: 'basic', subcategory: 'sa-so' },
  { char: 'ス', romaji: 'su', group: 'basic', subcategory: 'sa-so' },
  { char: 'セ', romaji: 'se', group: 'basic', subcategory: 'sa-so' },
  { char: 'ソ', romaji: 'so', group: 'basic', subcategory: 'sa-so' },
  // T Group
  { char: 'タ', romaji: 'ta', group: 'basic', subcategory: 'ta-to' },
  { char: 'チ', romaji: 'chi', group: 'basic', subcategory: 'ta-to' },
  { char: 'ツ', romaji: 'tsu', group: 'basic', subcategory: 'ta-to' },
  { char: 'テ', romaji: 'te', group: 'basic', subcategory: 'ta-to' },
  { char: 'ト', romaji: 'to', group: 'basic', subcategory: 'ta-to' },
  // N Group
  { char: 'ナ', romaji: 'na', group: 'basic', subcategory: 'na-no' },
  { char: 'ニ', romaji: 'ni', group: 'basic', subcategory: 'na-no' },
  { char: 'ヌ', romaji: 'nu', group: 'basic', subcategory: 'na-no' },
  { char: 'ネ', romaji: 'ne', group: 'basic', subcategory: 'na-no' },
  { char: 'ノ', romaji: 'no', group: 'basic', subcategory: 'na-no' },
  // H Group
  { char: 'ハ', romaji: 'ha', group: 'basic', subcategory: 'ha-ho' },
  { char: 'ヒ', romaji: 'hi', group: 'basic', subcategory: 'ha-ho' },
  { char: 'フ', romaji: 'fu', group: 'basic', subcategory: 'ha-ho' },
  { char: 'ヘ', romaji: 'he', group: 'basic', subcategory: 'ha-ho' },
  { char: 'ホ', romaji: 'ho', group: 'basic', subcategory: 'ha-ho' },
  // M Group
  { char: 'マ', romaji: 'ma', group: 'basic', subcategory: 'ma-mo' },
  { char: 'ミ', romaji: 'mi', group: 'basic', subcategory: 'ma-mo' },
  { char: 'ム', romaji: 'mu', group: 'basic', subcategory: 'ma-mo' },
  { char: 'メ', romaji: 'me', group: 'basic', subcategory: 'ma-mo' },
  { char: 'モ', romaji: 'mo', group: 'basic', subcategory: 'ma-mo' },
  // Y Group
  { char: 'ヤ', romaji: 'ya', group: 'basic', subcategory: 'ya-yo' },
  { char: 'ユ', romaji: 'yu', group: 'basic', subcategory: 'ya-yo' },
  { char: 'ヨ', romaji: 'yo', group: 'basic', subcategory: 'ya-yo' },
  // R Group
  { char: 'ラ', romaji: 'ra', group: 'basic', subcategory: 'ra-ro' },
  { char: 'リ', romaji: 'ri', group: 'basic', subcategory: 'ra-ro' },
  { char: 'ル', romaji: 'ru', group: 'basic', subcategory: 'ra-ro' },
  { char: 'レ', romaji: 're', group: 'basic', subcategory: 'ra-ro' },
  { char: 'ロ', romaji: 'ro', group: 'basic', subcategory: 'ra-ro' },
  // W / N
  { char: 'ワ', romaji: 'wa', group: 'basic', subcategory: 'wa-n' },
  { char: 'ヲ', romaji: 'wo', group: 'basic', subcategory: 'wa-n' },
  { char: 'ン', romaji: 'n', group: 'basic', subcategory: 'wa-n' },

  // Dakuon
  { char: 'ガ', romaji: 'ga', group: 'dakuon', subcategory: 'ga-go' },
  { char: 'ギ', romaji: 'gi', group: 'dakuon', subcategory: 'ga-go' },
  { char: 'グ', romaji: 'gu', group: 'dakuon', subcategory: 'ga-go' },
  { char: 'ゲ', romaji: 'ge', group: 'dakuon', subcategory: 'ga-go' },
  { char: 'ゴ', romaji: 'go', group: 'dakuon', subcategory: 'ga-go' },
  { char: 'ザ', romaji: 'za', group: 'dakuon', subcategory: 'za-zo' },
  { char: 'ジ', romaji: 'ji', group: 'dakuon', subcategory: 'za-zo' },
  { char: 'ズ', romaji: 'zu', group: 'dakuon', subcategory: 'za-zo' },
  { char: 'ゼ', romaji: 'ze', group: 'dakuon', subcategory: 'za-zo' },
  { char: 'ゾ', romaji: 'zo', group: 'dakuon', subcategory: 'za-zo' },
  { char: 'ダ', romaji: 'da', group: 'dakuon', subcategory: 'da-do' },
  { char: 'ヂ', romaji: 'ji', group: 'dakuon', subcategory: 'da-do' },
  { char: 'ヅ', romaji: 'zu', group: 'dakuon', subcategory: 'da-do' },
  { char: 'デ', romaji: 'de', group: 'dakuon', subcategory: 'da-do' },
  { char: 'ド', romaji: 'do', group: 'dakuon', subcategory: 'da-do' },
  { char: 'バ', romaji: 'ba', group: 'dakuon', subcategory: 'ba-bo' },
  { char: 'ビ', romaji: 'bi', group: 'dakuon', subcategory: 'ba-bo' },
  { char: 'ブ', romaji: 'bu', group: 'dakuon', subcategory: 'ba-bo' },
  { char: 'ベ', romaji: 'be', group: 'dakuon', subcategory: 'ba-bo' },
  { char: 'ボ', romaji: 'bo', group: 'dakuon', subcategory: 'ba-bo' },

  // Handakuon
  { char: 'パ', romaji: 'pa', group: 'handakuon', subcategory: 'pa-po' },
  { char: 'ピ', romaji: 'pi', group: 'handakuon', subcategory: 'pa-po' },
  { char: 'プ', romaji: 'pu', group: 'handakuon', subcategory: 'pa-po' },
  { char: 'ペ', romaji: 'pe', group: 'handakuon', subcategory: 'pa-po' },
  { char: 'ポ', romaji: 'po', group: 'handakuon', subcategory: 'pa-po' },

  // Combinations (Some common ones)
  { char: 'キャ', romaji: 'kya', group: 'combination', subcategory: 'kya-kyo' },
  { char: 'キュ', romaji: 'kyu', group: 'combination', subcategory: 'kya-kyo' },
  { char: 'キョ', romaji: 'kyo', group: 'combination', subcategory: 'kya-kyo' },
  { char: 'シャ', romaji: 'sha', group: 'combination', subcategory: 'sha-sho' },
  { char: 'シュ', romaji: 'shu', group: 'combination', subcategory: 'sha-sho' },
  { char: 'ショ', romaji: 'sho', group: 'combination', subcategory: 'sha-sho' },
  { char: 'チャ', romaji: 'cha', group: 'combination', subcategory: 'cha-cho' },
  { char: 'チュ', romaji: 'chu', group: 'combination', subcategory: 'cha-cho' },
  { char: 'チョ', romaji: 'cho', group: 'combination', subcategory: 'cha-cho' },
  { char: 'ニャ', romaji: 'nya', group: 'combination', subcategory: 'nya-nyo' },
  { char: 'ニュ', romaji: 'nyu', group: 'combination', subcategory: 'nya-nyo' },
  { char: 'ニョ', romaji: 'nyo', group: 'combination', subcategory: 'nya-nyo' },
  { char: 'ヒャ', romaji: 'hya', group: 'combination', subcategory: 'hya-hyo' },
  { char: 'ヒュ', romaji: 'hyu', group: 'combination', subcategory: 'hya-hyo' },
  { char: 'ヒョ', romaji: 'hyo', group: 'combination', subcategory: 'hya-hyo' },
  { char: 'ミャ', romaji: 'mya', group: 'combination', subcategory: 'mya-myo' },
  { char: 'ミュ', romaji: 'myu', group: 'combination', subcategory: 'mya-myo' },
  { char: 'ミョ', romaji: 'myo', group: 'combination', subcategory: 'mya-myo' },
  { char: 'リャ', romaji: 'rya', group: 'combination', subcategory: 'rya-ryo' },
  { char: 'リュ', romaji: 'ryu', group: 'combination', subcategory: 'rya-ryo' },
  { char: 'リョ', romaji: 'ryo', group: 'combination', subcategory: 'rya-ryo' },
];
