export interface KanjiExample {
  jp: string;
  romaji: string;
  en: string;
}

export interface KanjiItem {
  char: string;
  meaning: string;
  onyomi: string;
  kunyomi: string;
  category: string;
  examples?: KanjiExample[];
}

export const KANJI_DATA: KanjiItem[] = [
  // Numbers
  { 
    char: '一', 
    meaning: 'one', 
    onyomi: 'ichi', 
    kunyomi: 'hito', 
    category: 'Numbers',
    examples: [
      { jp: '一月一日', romaji: 'ichigatsu tsuitachi', en: 'January 1st' },
      { jp: '一人', romaji: 'hitori', en: 'one person' }
    ]
  },
  { 
    char: '二', 
    meaning: 'two', 
    onyomi: 'ni', 
    kunyomi: 'futa', 
    category: 'Numbers',
    examples: [
      { jp: '二月二日', romaji: 'nigatsu futsuka', en: 'February 2nd' },
      { jp: '二つ', romaji: 'futatsu', en: 'two (general objects)' }
    ]
  },
  { 
    char: '三', 
    meaning: 'three', 
    onyomi: 'san', 
    kunyomi: 'mi', 
    category: 'Numbers',
    examples: [
      { jp: '三時', romaji: 'san-ji', en: '3 o\'clock' },
      { jp: '三日', romaji: 'mikka', en: '3rd day of the month' }
    ]
  },
  { 
    char: '四', 
    meaning: 'four', 
    onyomi: 'shi', 
    kunyomi: 'yon', 
    category: 'Numbers',
    examples: [
      { jp: '四月', romaji: 'shigatsu', en: 'April' },
      { jp: '四つ', romaji: 'yotsu', en: 'four (general objects)' }
    ]
  },
  { 
    char: '五', 
    meaning: 'five', 
    onyomi: 'go', 
    kunyomi: 'itsu', 
    category: 'Numbers',
    examples: [
      { jp: '五月', romaji: 'gogatsu', en: 'May' },
      { jp: '五日', romaji: 'itsuka', en: '5th day of the month' }
    ]
  },
  { 
    char: '六', 
    meaning: 'six', 
    onyomi: 'roku', 
    kunyomi: 'mu', 
    category: 'Numbers',
    examples: [
      { jp: '六月', romaji: 'rokugatsu', en: 'June' },
      { jp: '六日', romaji: 'muika', en: '6th day of the month' },
      { jp: '六つ', romaji: 'mutsu', en: 'six (general objects)' }
    ]
  },
  { 
    char: '七', 
    meaning: 'seven', 
    onyomi: 'shichi', 
    kunyomi: 'nana', 
    category: 'Numbers',
    examples: [
      { jp: '七月', romaji: 'shichigatsu', en: 'July' },
      { jp: '七日', romaji: 'nanoka', en: '7th day of the month' },
      { jp: '七つ', romaji: 'nanatsu', en: 'seven (general objects)' }
    ]
  },
  { 
    char: '八', 
    meaning: 'eight', 
    onyomi: 'hachi', 
    kunyomi: 'ya', 
    category: 'Numbers',
    examples: [
      { jp: '八月', romaji: 'hachigatsu', en: 'August' },
      { jp: '八日', romaji: 'yōka', en: '8th day of the month' },
      { jp: '八つ', romaji: 'yatsu', en: 'eight (general objects)' }
    ]
  },
  { 
    char: '九', 
    meaning: 'nine', 
    onyomi: 'kyū', 
    kunyomi: 'kokono', 
    category: 'Numbers',
    examples: [
      { jp: '九月', romaji: 'kugatsu', en: 'September' },
      { jp: '九日', romaji: 'kokonoka', en: '9th day of the month' },
      { jp: '九州', romaji: 'kyūshū', en: 'Kyushu' }
    ]
  },
  { 
    char: '十', 
    meaning: 'ten', 
    onyomi: 'jū', 
    kunyomi: 'tō', 
    category: 'Numbers',
    examples: [
      { jp: '十月', romaji: 'jūgatsu', en: 'October' },
      { jp: '十日', romaji: 'tōka', en: '10th day of the month' },
      { jp: '十分', romaji: 'juppun', en: 'ten minutes' }
    ]
  },
  { 
    char: '百', 
    meaning: 'hundred', 
    onyomi: 'hyaku', 
    kunyomi: 'momo', 
    category: 'Numbers',
    examples: [
      { jp: '百円', romaji: 'hyaku-en', en: '100 yen' },
      { jp: '三百', romaji: 'sanbyaku', en: '300' },
      { jp: '八百屋', romaji: 'yaoya', en: 'greengrocer/vegetable shop' }
    ]
  },
  { 
    char: '千', 
    meaning: 'thousand', 
    onyomi: 'sen', 
    kunyomi: 'chi', 
    category: 'Numbers',
    examples: [
      { jp: '千円', romaji: 'sen-en', en: '1000 yen' },
      { jp: '千葉', romaji: 'chiba', en: 'Chiba' },
      { jp: '三千', romaji: 'san-zen', en: '3000' }
    ]
  },
  { 
    char: '万', 
    meaning: 'ten thousand', 
    onyomi: 'man', 
    kunyomi: 'yorozu', 
    category: 'Numbers',
    examples: [
      { jp: '一万円', romaji: 'ichiman-en', en: '10,000 yen' },
      { jp: '万一', romaji: 'man\'ichi', en: 'just in case' },
      { jp: '万国', romaji: 'bankoku', en: 'all countries' }
    ]
  },

  // Counters
  { 
    char: '本', 
    meaning: 'book/origin/counter for cylindrical objects', 
    onyomi: 'hon', 
    kunyomi: 'moto', 
    category: 'Counters',
    examples: [
      { jp: '日本', romaji: 'nihon', en: 'Japan' },
      { jp: '三本', romaji: 'sanbon', en: 'three (cylindrical objects)' }
    ]
  },
  { 
    char: '人', 
    meaning: 'person', 
    onyomi: 'jin, nin', 
    kunyomi: 'hito', 
    category: 'Counters',
    examples: [
      { jp: '日本人', romaji: 'nihonjin', en: 'Japanese person' },
      { jp: '三名', romaji: 'sanmei', en: 'three people (polite)' }
    ]
  },
  { 
    char: '回', 
    meaning: 'times/round', 
    onyomi: 'kai', 
    kunyomi: 'mawa', 
    category: 'Counters',
    examples: [
      { jp: '何回', romaji: 'nankai', en: 'how many times' },
      { jp: '今回', romaji: 'konkai', en: 'this time' }
    ]
  },
  { 
    char: '才', 
    meaning: 'age/ability', 
    onyomi: 'sai', 
    kunyomi: '', 
    category: 'Counters',
    examples: [
      { jp: '十才', romaji: 'jissai', en: 'ten years old' },
      { jp: '天才', romaji: 'tensai', en: 'genius' }
    ]
  },
  { 
    char: '円', 
    meaning: 'yen/circle', 
    onyomi: 'en', 
    kunyomi: 'maru', 
    category: 'Counters',
    examples: [
      { jp: '五百円', romaji: 'gohyaku-en', en: '500 yen' },
      { jp: '円い', romaji: 'marui', en: 'round' }
    ]
  },
  { 
    char: '番', 
    meaning: 'number/turn', 
    onyomi: 'ban', 
    kunyomi: '', 
    category: 'Counters',
    examples: [
      { jp: '一番', romaji: 'ichiban', en: 'number one / best' },
      { jp: '交番', romaji: 'kōban', en: 'police box' }
    ]
  },

  // Seasons/Time
  { 
    char: '春', 
    meaning: 'spring', 
    onyomi: 'shun', 
    kunyomi: 'haru', 
    category: 'Seasons/Time',
    examples: [
      { jp: '青春', romaji: 'seishun', en: 'youth' },
      { jp: '春休み', romaji: 'haruyasumi', en: 'spring break' }
    ]
  },
  { 
    char: '夏', 
    meaning: 'summer', 
    onyomi: 'ka', 
    kunyomi: 'natsu', 
    category: 'Seasons/Time',
    examples: [
      { jp: '夏休み', romaji: 'natsuyasumi', en: 'summer vacation' },
      { jp: '初夏', romaji: 'shoka', en: 'early summer' }
    ]
  },
  { 
    char: '秋', 
    meaning: 'autumn', 
    onyomi: 'shū', 
    kunyomi: 'aki', 
    category: 'Seasons/Time',
    examples: [
      { jp: '秋分', romaji: 'shūbun', en: 'autumnal equinox' },
      { jp: '晩秋', romaji: 'banshū', en: 'late autumn' }
    ]
  },
  { 
    char: '冬', 
    meaning: 'winter', 
    onyomi: 'tō', 
    kunyomi: 'fuyu', 
    category: 'Seasons/Time',
    examples: [
      { jp: '冬休み', romaji: 'fuyuyasumi', en: 'winter break' },
      { jp: '真冬', romaji: 'mafuyu', en: 'midwinter' }
    ]
  },
  { 
    char: '日', 
    meaning: 'day/sun', 
    onyomi: 'nichi', 
    kunyomi: 'hi', 
    category: 'Seasons/Time',
    examples: [
      { jp: '日本', romaji: 'nihon', en: 'Japan' },
      { jp: '一日', romaji: 'ichinichi', en: 'one day' },
      { jp: '毎日', romaji: 'mainichi', en: 'every day' }
    ]
  },
  { 
    char: '月', 
    meaning: 'month/moon', 
    onyomi: 'getsu', 
    kunyomi: 'tsuki', 
    category: 'Seasons/Time',
    examples: [
      { jp: '今月', romaji: 'kongetsu', en: 'this month' },
      { jp: '三日月', romaji: 'mikazuki', en: 'crescent moon' }
    ]
  },
  { 
    char: '火', 
    meaning: 'fire/Tuesday', 
    onyomi: 'ka', 
    kunyomi: 'hi', 
    category: 'Seasons/Time',
    examples: [
      { jp: '火曜日', romaji: 'kayōbi', en: 'Tuesday' },
      { jp: '火事', romaji: 'kaji', en: 'fire' }
    ]
  },
  { 
    char: '水', 
    meaning: 'water/Wednesday', 
    onyomi: 'sui', 
    kunyomi: 'mizu', 
    category: 'Seasons/Time',
    examples: [
      { jp: '水曜日', romaji: 'suiyōbi', en: 'Wednesday' },
      { jp: '水道', romaji: 'suidō', en: 'water supply' }
    ]
  },
  { 
    char: '木', 
    meaning: 'tree/Thursday', 
    onyomi: 'moku', 
    kunyomi: 'ki', 
    category: 'Seasons/Time',
    examples: [
      { jp: '木曜日', romaji: 'mokuyōbi', en: 'Thursday' },
      { jp: '大木', romaji: 'taimoku', en: 'large tree' }
    ]
  },
  { 
    char: '金', 
    meaning: 'gold/Friday', 
    onyomi: 'kin', 
    kunyomi: 'kane', 
    category: 'Seasons/Time',
    examples: [
      { jp: '金曜日', romaji: 'kinyōbi', en: 'Friday' },
      { jp: 'お金', romaji: 'okane', en: 'money' }
    ]
  },
  { 
    char: '土', 
    meaning: 'soil/Saturday', 
    onyomi: 'do', 
    kunyomi: 'tsuchi', 
    category: 'Seasons/Time',
    examples: [
      { jp: '土曜日', romaji: 'doyōbi', en: 'Saturday' },
      { jp: 'お土産', romaji: 'omiyage', en: 'souvenir' },
      { jp: '土日', romaji: 'donichi', en: 'Saturday and Sunday' }
    ]
  },
  { 
    char: '曜', 
    meaning: 'day of the week', 
    onyomi: 'yō', 
    kunyomi: '', 
    category: 'Seasons/Time',
    examples: [
      { jp: '何曜日', romaji: 'nanyōbi', en: 'what day of the week' },
      { jp: '七曜', romaji: 'shichiyō', en: 'the seven days of the week' }
    ]
  },
  { 
    char: '年', 
    meaning: 'year', 
    onyomi: 'nen', 
    kunyomi: 'toshi', 
    category: 'Seasons/Time',
    examples: [
      { jp: '今年', romaji: 'kotoshi', en: 'this year' },
      { jp: '半年', romaji: 'hannen', en: 'half a year' }
    ]
  },
  { 
    char: '時', 
    meaning: 'time/hour', 
    onyomi: 'ji', 
    kunyomi: 'toki', 
    category: 'Seasons/Time',
    examples: [
      { jp: '時間', romaji: 'jikan', en: 'time' },
      { jp: '時々', romaji: 'tokidoki', en: 'sometimes' },
      { jp: '九時', romaji: 'ku-ji', en: '9 o\'clock' }
    ]
  },
  { 
    char: '分', 
    meaning: 'minute/part', 
    onyomi: 'fun, bun', 
    kunyomi: 'wa', 
    category: 'Seasons/Time',
    examples: [
      { jp: '自分', romaji: 'jibun', en: 'oneself' },
      { jp: '半分', romaji: 'hanbun', en: 'half' }
    ]
  },
  { 
    char: '夕', 
    meaning: 'evening', 
    onyomi: 'seki', 
    kunyomi: 'yū', 
    category: 'Seasons/Time',
    examples: [
      { jp: '夕食', romaji: 'yūshoku', en: 'dinner' },
      { jp: '夕方', romaji: 'yūgata', en: 'evening' }
    ]
  },
  { 
    char: '半', 
    meaning: 'half', 
    onyomi: 'han', 
    kunyomi: 'naka', 
    category: 'Seasons/Time',
    examples: [
      { jp: '二時半', romaji: 'niji-han', en: '2:30' },
      { jp: '半年', romaji: 'hannen', en: 'half a year' }
    ]
  },
  { 
    char: '午', 
    meaning: 'noon', 
    onyomi: 'go', 
    kunyomi: 'uma', 
    category: 'Seasons/Time',
    examples: [
      { jp: '午前', romaji: 'gozen', en: 'A.M.' },
      { jp: '午後', romaji: 'gogo', en: 'P.M.' }
    ]
  },
  { 
    char: '毎', 
    meaning: 'every', 
    onyomi: 'mai', 
    kunyomi: '', 
    category: 'Seasons/Time',
    examples: [
      { jp: '毎日', romaji: 'mainichi', en: 'every day' },
      { jp: '毎週', romaji: 'maishū', en: 'every week' }
    ]
  },
  { 
    char: '週', 
    meaning: 'week', 
    onyomi: 'shū', 
    kunyomi: '', 
    category: 'Seasons/Time',
    examples: [
      { jp: '先週', romaji: 'senshū', en: 'last week' },
      { jp: '一週間', romaji: 'isshūkan', en: 'one week' }
    ]
  },
  { 
    char: '間', 
    meaning: 'interval/between', 
    onyomi: 'kan', 
    kunyomi: 'aida', 
    category: 'Seasons/Time',
    examples: [
      { jp: '人間', romaji: 'ningen', en: 'human being' },
      { jp: '一週間', romaji: 'isshūkan', en: 'one week' },
      { jp: '時間', romaji: 'jikan', en: 'time' }
    ]
  },
  { 
    char: '今', 
    meaning: 'now', 
    onyomi: 'kon', 
    kunyomi: 'ima', 
    category: 'Seasons/Time',
    examples: [
      { jp: '今日', romaji: 'kyō', en: 'today' },
      { jp: '今朝', romaji: 'kesa', en: 'this morning' }
    ]
  },
  { 
    char: '先', 
    meaning: 'ahead/previous', 
    onyomi: 'sen', 
    kunyomi: 'saki', 
    category: 'Seasons/Time',
    examples: [
      { jp: '先生', romaji: 'sensei', en: 'teacher' },
      { jp: '先日', romaji: 'senjitsu', en: 'the other day' }
    ]
  },
  { 
    char: '朝', 
    meaning: 'morning', 
    onyomi: 'chō', 
    kunyomi: 'asa', 
    category: 'Seasons/Time',
    examples: [
      { jp: '朝ご飯', romaji: 'asagohan', en: 'breakfast' },
      { jp: '今朝', romaji: 'kesa', en: 'this morning' }
    ]
  },
  { 
    char: '晩', 
    meaning: 'evening/night', 
    onyomi: 'ban', 
    kunyomi: '', 
    category: 'Seasons/Time',
    examples: [
      { jp: '晩ご飯', romaji: 'bangohan', en: 'dinner' },
      { jp: '一晩', romaji: 'hitoban', en: 'one night' }
    ]
  },
  { 
    char: '昼', 
    meaning: 'noon/daytime', 
    onyomi: 'chū', 
    kunyomi: 'hiru', 
    category: 'Seasons/Time',
    examples: [
      { jp: '昼ご飯', romaji: 'hirugohan', en: 'lunch' },
      { jp: '昼休み', romaji: 'hiruyasumi', en: 'lunch break' }
    ]
  },
  { 
    char: '夜', 
    meaning: 'night', 
    onyomi: 'ya', 
    kunyomi: 'yoru', 
    category: 'Seasons/Time',
    examples: [
      { jp: '夜食', romaji: 'yashoku', en: 'night snack' },
      { jp: '今夜', romaji: 'konya', en: 'tonight' }
    ]
  },
  { 
    char: '去', 
    meaning: 'past/leave', 
    onyomi: 'kyo', 
    kunyomi: 'sa', 
    category: 'Seasons/Time',
    examples: [
      { jp: '去年', romaji: 'kyonen', en: 'last year' },
      { jp: '去る', romaji: 'saru', en: 'to leave' },
      { jp: '立ち去る', romaji: 'tachisaru', en: 'to leave/depart' }
    ]
  },

  // Parts of the Body
  { 
    char: '目', 
    meaning: 'eye', 
    onyomi: 'moku', 
    kunyomi: 'me', 
    category: 'Body',
    examples: [
      { jp: '目上', romaji: 'meue', en: 'superior/higher-ranking' },
      { jp: '目下', romaji: 'meshita', en: 'inferior/lower-ranking' },
      { jp: '一、二回目', romaji: 'ichi, ni-kaime', en: '1st, 2nd time' }
    ]
  },
  { 
    char: '口', 
    meaning: 'mouth', 
    onyomi: 'kō', 
    kunyomi: 'kuchi', 
    category: 'Body',
    examples: [
      { jp: '入口', romaji: 'iriguchi', en: 'entrance' },
      { jp: '出口', romaji: 'deguchi', en: 'exit' },
      { jp: '人口', romaji: 'jinkō', en: 'population' }
    ]
  },
  { 
    char: '耳', 
    meaning: 'ear', 
    onyomi: 'ji', 
    kunyomi: 'mimi', 
    category: 'Body',
    examples: [
      { jp: '耳打ち', romaji: 'mimiuchi', en: 'whispering into an ear' },
      { jp: '耳目', romaji: 'jimoku', en: 'attention/interest' },
      { jp: '小耳', romaji: 'komimi', en: 'to overhear' }
    ]
  },
  { 
    char: '手', 
    meaning: 'hand', 
    onyomi: 'shu', 
    kunyomi: 'te', 
    category: 'Body',
    examples: [
      { jp: '上手', romaji: 'jōzu', en: 'skillful' },
      { jp: '手紙', romaji: 'tegami', en: 'letter' }
    ]
  },
  { 
    char: '体', 
    meaning: 'body', 
    onyomi: 'tai', 
    kunyomi: 'karada', 
    category: 'Body',
    examples: [
      { jp: '体中', romaji: 'karadajū', en: 'all over the body' },
      { jp: '大体', romaji: 'daitai', en: 'mostly/about' },
      { jp: '体つき', romaji: 'karadatsuki', en: 'physique/build' }
    ]
  },

  // Positions/Directions
  { 
    char: '上', 
    meaning: 'up/above', 
    onyomi: 'jō', 
    kunyomi: 'ue', 
    category: 'Directions',
    examples: [
      { jp: '上着', romaji: 'uwagi', en: 'jacket' },
      { jp: '川上', romaji: 'kawakami', en: 'upstream' }
    ]
  },
  { 
    char: '中', 
    meaning: 'middle/inside', 
    onyomi: 'chū', 
    kunyomi: 'naka', 
    category: 'Directions',
    examples: [
      { jp: '一日中', romaji: 'ichinichijū', en: 'all day long' },
      { jp: '中国', romaji: 'chūgoku', en: 'China' }
    ]
  },
  { 
    char: '下', 
    meaning: 'down/below', 
    onyomi: 'ka', 
    kunyomi: 'shita', 
    category: 'Directions',
    examples: [
      { jp: '下着', romaji: 'shitagi', en: 'underwear' },
      { jp: '下手', romaji: 'heta', en: 'unskillful' },
      { jp: '目下', romaji: 'meshita', en: 'inferior/subordinate' }
    ]
  },
  { 
    char: '右', 
    meaning: 'right', 
    onyomi: 'u, yū', 
    kunyomi: 'migi', 
    category: 'Directions',
    examples: [
      { jp: '右手', romaji: 'migite', en: 'right hand' },
      { jp: '右回り', romaji: 'migimawari', en: 'clockwise' },
      { jp: '左右', romaji: 'sayū', en: 'left and right' }
    ]
  },
  { 
    char: '左', 
    meaning: 'left', 
    onyomi: 'sa', 
    kunyomi: 'hidari', 
    category: 'Directions',
    examples: [
      { jp: '左手', romaji: 'hidarite', en: 'left hand' },
      { jp: '左きき', romaji: 'hidarikiki', en: 'left-handed' },
      { jp: '左右', romaji: 'sayū', en: 'left and right' }
    ]
  },
  { 
    char: '前', 
    meaning: 'before/front', 
    onyomi: 'zen', 
    kunyomi: 'mae', 
    category: 'Directions',
    examples: [
      { jp: '午前', romaji: 'gozen', en: 'A.M.' },
      { jp: '名前', romaji: 'namae', en: 'name' }
    ]
  },
  { 
    char: '後', 
    meaning: 'after/behind', 
    onyomi: 'go, kō', 
    kunyomi: 'ato, ushi', 
    category: 'Directions',
    examples: [
      { jp: '午後', romaji: 'gogo', en: 'P.M.' },
      { jp: '後ろ', romaji: 'ushiro', en: 'behind' }
    ]
  },
  { 
    char: '東', 
    meaning: 'east', 
    onyomi: 'tō', 
    kunyomi: 'higashi', 
    category: 'Directions',
    examples: [
      { jp: '東京', romaji: 'tōkyō', en: 'Tokyo' },
      { jp: '東口', romaji: 'higashiguchi', en: 'east exit' }
    ]
  },
  { 
    char: '西', 
    meaning: 'west', 
    onyomi: 'sei, sai', 
    kunyomi: 'nishi', 
    category: 'Directions',
    examples: [
      { jp: '関西', romaji: 'kansai', en: 'Kansai region' },
      { jp: '西口', romaji: 'nishiguchi', en: 'west exit' }
    ]
  },
  { 
    char: '南', 
    meaning: 'south', 
    onyomi: 'nan', 
    kunyomi: 'minami', 
    category: 'Directions',
    examples: [
      { jp: '南国', romaji: 'nangoku', en: 'southern country' },
      { jp: '南口', romaji: 'minamiguchi', en: 'south exit' }
    ]
  },
  { 
    char: '北', 
    meaning: 'north', 
    onyomi: 'hoku', 
    kunyomi: 'kita', 
    category: 'Directions',
    examples: [
      { jp: '北海道', romaji: 'hokkaidō', en: 'Hokkaido' },
      { jp: '北口', romaji: 'kitaguchi', en: 'north exit' }
    ]
  },
  { 
    char: '外', 
    meaning: 'outside', 
    onyomi: 'gai', 
    kunyomi: 'soto', 
    category: 'Directions',
    examples: [
      { jp: '外国', romaji: 'gaikoku', en: 'foreign country' },
      { jp: '外すと', romaji: 'hazusu to', en: 'if you take off' }
    ]
  },

  // School Life
  { 
    char: '学', 
    meaning: 'study/learn', 
    onyomi: 'gaku', 
    kunyomi: 'mana', 
    category: 'School',
    examples: [
      { jp: '学校', romaji: 'gakkō', en: 'school' },
      { jp: '大学', romaji: 'daigaku', en: 'university' },
      { jp: '同学', romaji: 'dōgaku', en: 'studying together' }
    ]
  },
  { 
    char: '校', 
    meaning: 'school', 
    onyomi: 'kō', 
    kunyomi: '', 
    category: 'School',
    examples: [
      { jp: '高校', romaji: 'kōkō', en: 'high school' },
      { jp: '校長', romaji: 'kōchō', en: 'principal' }
    ]
  },
  { 
    char: '英', 
    meaning: 'English/distinguished', 
    onyomi: 'ei', 
    kunyomi: '', 
    category: 'School',
    examples: [
      { jp: '英語', romaji: 'eigo', en: 'English' },
      { jp: '英国', romaji: 'eikoku', en: 'United Kingdom' }
    ]
  },
  { 
    char: '語', 
    meaning: 'word/language', 
    onyomi: 'go', 
    kunyomi: 'kata', 
    category: 'School',
    examples: [
      { jp: '日本語', romaji: 'nihongo', en: 'Japanese' },
      { jp: '物語', romaji: 'monogatari', en: 'story/tale' }
    ]
  },
  { 
    char: '文', 
    meaning: 'sentence/literature', 
    onyomi: 'bun', 
    kunyomi: 'fumi', 
    category: 'School',
    examples: [
      { jp: '文学', romaji: 'bungaku', en: 'literature' },
      { jp: '作文', romaji: 'sakubun', en: 'essay' }
    ]
  },
  { 
    char: '漢', 
    meaning: 'China/Han', 
    onyomi: 'kan', 
    kunyomi: '', 
    category: 'School',
    examples: [
      { jp: '漢字', romaji: 'kanji', en: 'kanji' },
      { jp: '漢文', romaji: 'kanbun', en: 'classical Chinese' }
    ]
  },
  { 
    char: '字', 
    meaning: 'character', 
    onyomi: 'ji', 
    kunyomi: 'aza', 
    category: 'School',
    examples: [
      { jp: '漢字', romaji: 'kanji', en: 'kanji' },
      { jp: '名字', romaji: 'myōji', en: 'surname' },
      { jp: '文字', romaji: 'moji', en: 'letter/character' }
    ]
  },
  { 
    char: '勉', 
    meaning: 'exertion', 
    onyomi: 'ben', 
    kunyomi: 'tsuto', 
    category: 'School',
    examples: [
      { jp: '勉強', romaji: 'benkyō', en: 'study' },
      { jp: 'ガリ勉', romaji: 'gariben', en: 'grind/swot' },
      { jp: '不勉', romaji: 'fuben', en: 'lazy' }
    ]
  },
  { 
    char: '強', 
    meaning: 'strong', 
    onyomi: 'kyō', 
    kunyomi: 'tsuyo', 
    category: 'School',
    examples: [
      { jp: '強い', romaji: 'tsuyoi', en: 'strong' },
      { jp: '勉強', romaji: 'benkyō', en: 'study' },
      { jp: '強気', romaji: 'tsuyoki', en: 'confident/bullish' }
    ]
  },

  // People/Family
  { 
    char: '父', 
    meaning: 'father', 
    onyomi: 'fu', 
    kunyomi: 'chichi', 
    category: 'Family',
    examples: [
      { jp: 'お父さん', romaji: 'otōsan', en: 'father (honorific)' },
      { jp: '父子', romaji: 'fushi', en: 'father and child' },
      { jp: '父', romaji: 'chichi', en: 'my father' }
    ]
  },
  { 
    char: '母', 
    meaning: 'mother', 
    onyomi: 'bo', 
    kunyomi: 'haha', 
    category: 'Family',
    examples: [
      { jp: 'お母さん', romaji: 'okāsan', en: 'mother (honorific)' },
      { jp: '母国', romaji: 'bokoku', en: 'mother country' },
      { jp: '父母', romaji: 'fubo', en: 'parents' }
    ]
  },
  { 
    char: '子', 
    meaning: 'child', 
    onyomi: 'shi', 
    kunyomi: 'ko', 
    category: 'Family',
    examples: [
      { jp: '女の子', romaji: 'onnanoko', en: 'girl' },
      { jp: '男の子', romaji: 'otokonoko', en: 'boy' },
      { jp: '子犬', romaji: 'koinu', en: 'puppy' }
    ]
  },
  { 
    char: '家', 
    meaning: 'house/family', 
    onyomi: 'ka', 
    kunyomi: 'ie', 
    category: 'Family',
    examples: [
      { jp: '家事', romaji: 'kaji', en: 'housework' },
      { jp: '家族', romaji: 'kazoku', en: 'family' },
      { jp: '家出', romaji: 'iede', en: 'running away from home' }
    ]
  },
  { 
    char: '族', 
    meaning: 'tribe/family', 
    onyomi: 'zoku', 
    kunyomi: '', 
    category: 'Family',
    examples: [
      { jp: '家族', romaji: 'kazoku', en: 'family' },
      { jp: '一族', romaji: 'ichizoku', en: 'family/clan' },
      { jp: '同族', romaji: 'dōzoku', en: 'same family/tribe' }
    ]
  },
  { 
    char: '兄', 
    meaning: 'older brother', 
    onyomi: 'kyō', 
    kunyomi: 'ani', 
    category: 'Family',
    examples: [
      { jp: 'お兄さん', romaji: 'onīsan', en: 'older brother (honorific)' },
      { jp: '兄弟', romaji: 'kyōdai', en: 'siblings' },
      { jp: '兄長', romaji: 'keichō', en: 'eldest brother' }
    ]
  },
  { 
    char: '弟', 
    meaning: 'younger brother', 
    onyomi: 'tei', 
    kunyomi: 'otōto', 
    category: 'Family',
    examples: [
      { jp: '弟子', romaji: 'deshi', en: 'pupil/disciple' },
      { jp: '弟さん', romaji: 'otōtosan', en: 'younger brother (honorific)' },
      { jp: '子弟', romaji: 'shitei', en: 'sons' }
    ]
  },
  { 
    char: '姉', 
    meaning: 'older sister', 
    onyomi: 'shi', 
    kunyomi: 'ane', 
    category: 'Family',
    examples: [
      { jp: 'お姉さん', romaji: 'onēsan', en: 'older sister (honorific)' },
      { jp: '姉妹', romaji: 'shimai', en: 'sisters' },
      { jp: '姉', romaji: 'ane', en: 'my sister' }
    ]
  },
  { 
    char: '妹', 
    meaning: 'younger sister', 
    onyomi: 'mai', 
    kunyomi: 'imōto', 
    category: 'Family',
    examples: [
      { jp: '姉妹', romaji: 'shimai', en: 'sisters' },
      { jp: '妹さん', romaji: 'imōtosan', en: 'younger sister (honorific)' },
      { jp: '妹', romaji: 'imōto', en: 'my younger sister' }
    ]
  },
  { 
    char: '友', 
    meaning: 'friend', 
    onyomi: 'yū', 
    kunyomi: 'tomo', 
    category: 'Family',
    examples: [
      { jp: '友人', romaji: 'yūjin', en: 'friend (formal)' },
      { jp: '大友', romaji: 'ōtomo', en: 'close friend' },
      { jp: '友', romaji: 'tomo', en: 'friend' }
    ]
  },
  { 
    char: '私', 
    meaning: 'I/me/private', 
    onyomi: 'shi', 
    kunyomi: 'watashi', 
    category: 'Family',
    examples: [
      { jp: '私立', romaji: 'shiritsu', en: 'private (institution)' },
      { jp: '私語', romaji: 'shigo', en: 'whispering' },
      { jp: '公私', romaji: 'kōshi', en: 'public and private' }
    ]
  },
  { 
    char: '男', 
    meaning: 'man/male', 
    onyomi: 'dan', 
    kunyomi: 'otoko', 
    category: 'Family',
    examples: [
      { jp: '男の子', romaji: 'otokonoko', en: 'boy' },
      { jp: '男性', romaji: 'dansei', en: 'male' }
    ]
  },
  { 
    char: '女', 
    meaning: 'woman/female', 
    onyomi: 'jo', 
    kunyomi: 'onna', 
    category: 'Family',
    examples: [
      { jp: '女の子', romaji: 'onnanoko', en: 'girl' },
      { jp: '女性', romaji: 'josei', en: 'female' }
    ]
  },

  // Adjectives/Adverbs
  { 
    char: '大', 
    meaning: 'big', 
    onyomi: 'dai', 
    kunyomi: 'ō', 
    category: 'Adjectives',
    examples: [
      { jp: '大きい', romaji: 'ōkii', en: 'big' },
      { jp: '大学', romaji: 'daigaku', en: 'university' }
    ]
  },
  { 
    char: '小', 
    meaning: 'small', 
    onyomi: 'shō', 
    kunyomi: 'chī', 
    category: 'Adjectives',
    examples: [
      { jp: '小さい', romaji: 'chiisai', en: 'small' },
      { jp: '小学校', romaji: 'shōgakkō', en: 'elementary school' }
    ]
  },
  { 
    char: '好', 
    meaning: 'like/favorite', 
    onyomi: 'kō', 
    kunyomi: 'su', 
    category: 'Adjectives',
    examples: [
      { jp: '好き', romaji: 'suki', en: 'like' },
      { jp: '好意', romaji: 'kōi', en: 'goodwill' }
    ]
  },
  { 
    char: '安', 
    meaning: 'cheap/peaceful', 
    onyomi: 'an', 
    kunyomi: 'yasu', 
    category: 'Adjectives',
    examples: [
      { jp: '安い', romaji: 'yasui', en: 'cheap' },
      { jp: '安売り', romaji: 'yasuuri', en: 'bargain sale' },
      { jp: '円安', romaji: 'enyasu', en: 'weak yen' }
    ]
  },
  { 
    char: '高', 
    meaning: 'high/expensive', 
    onyomi: 'kō', 
    kunyomi: 'taka', 
    category: 'Adjectives',
    examples: [
      { jp: '高い', romaji: 'takai', en: 'high/expensive' },
      { jp: '高校', romaji: 'kōkō', en: 'high school' }
    ]
  },
  { 
    char: '新', 
    meaning: 'new', 
    onyomi: 'shin', 
    kunyomi: 'atara', 
    category: 'Adjectives',
    examples: [
      { jp: '新しい', romaji: 'atarashii', en: 'new' },
      { jp: '新聞', romaji: 'shinbun', en: 'newspaper' }
    ]
  },
  { 
    char: '古', 
    meaning: 'old', 
    onyomi: 'ko', 
    kunyomi: 'furu', 
    category: 'Adjectives',
    examples: [
      { jp: '古い', romaji: 'furui', en: 'old' },
      { jp: '中古', romaji: 'chūko', en: 'second-hand' }
    ]
  },
  { 
    char: '多', 
    meaning: 'many', 
    onyomi: 'ta', 
    kunyomi: 'ō', 
    category: 'Adjectives',
    examples: [
      { jp: '多い', romaji: 'ōi', en: 'many' },
      { jp: '多忙', romaji: 'tabō', en: 'very busy' }
    ]
  },
  { 
    char: '少', 
    meaning: 'few/little', 
    onyomi: 'shō', 
    kunyomi: 'suku, suko', 
    category: 'Adjectives',
    examples: [
      { jp: '少ない', romaji: 'sukunai', en: 'few' },
      { jp: '少し', romaji: 'sukoshi', en: 'a little' }
    ]
  },
  { 
    char: '楽', 
    meaning: 'easy/fun/music', 
    onyomi: 'raku, gaku', 
    kunyomi: 'tano', 
    category: 'Adjectives',
    examples: [
      { jp: '楽しい', romaji: 'tanoshii', en: 'fun' },
      { jp: '気楽', romaji: 'kiraku', en: 'carefree' },
      { jp: '楽屋', romaji: 'gakuya', en: 'backstage/dressing room' }
    ]
  },
  { 
    char: '長', 
    meaning: 'long/leader', 
    onyomi: 'chō', 
    kunyomi: 'naga', 
    category: 'Adjectives',
    examples: [
      { jp: '長い', romaji: 'nagai', en: 'long' },
      { jp: '校長', romaji: 'kōchō', en: 'principal' },
      { jp: '長男', romaji: 'chōnan', en: 'eldest son' }
    ]
  },
  { 
    char: '近', 
    meaning: 'near', 
    onyomi: 'kin', 
    kunyomi: 'chika', 
    category: 'Adjectives',
    examples: [
      { jp: '近い', romaji: 'chikai', en: 'near' },
      { jp: '近所', romaji: 'kinjo', en: 'neighborhood' },
      { jp: '近道', romaji: 'chikamichi', en: 'shortcut' }
    ]
  },
  { 
    char: '正', 
    meaning: 'correct', 
    onyomi: 'sei, shō', 
    kunyomi: 'tada', 
    category: 'Adjectives',
    examples: [
      { jp: '正しい', romaji: 'tadashii', en: 'correct' },
      { jp: '正月', romaji: 'shōgatsu', en: 'New Year' },
      { jp: '正午', romaji: 'shōgo', en: 'noon' }
    ]
  },
  { 
    char: '広', 
    meaning: 'wide', 
    onyomi: 'kō', 
    kunyomi: 'hiro', 
    category: 'Adjectives',
    examples: [
      { jp: '広い', romaji: 'hiroi', en: 'wide' },
      { jp: '広場', romaji: 'hiroba', en: 'public square' },
      { jp: '広大', romaji: 'kōdai', en: 'vast/huge' }
    ]
  },
  { 
    char: '早', 
    meaning: 'early/fast', 
    onyomi: 'sō', 
    kunyomi: 'haya', 
    category: 'Adjectives',
    examples: [
      { jp: '早い', romaji: 'hayai', en: 'early/fast' },
      { jp: '早朝', romaji: 'sōchō', en: 'early morning' },
      { jp: '早口', romaji: 'hayakuchi', en: 'fast talker' }
    ]
  },
  { 
    char: '明', 
    meaning: 'bright', 
    onyomi: 'mei', 
    kunyomi: 'aka', 
    category: 'Adjectives',
    examples: [
      { jp: '明るい', romaji: 'akarui', en: 'bright' },
      { jp: '明日', romaji: 'ashita', en: 'tomorrow' },
      { jp: '発明', romaji: 'hatsumei', en: 'invention' }
    ]
  },

  // Verbs
  { 
    char: '行', 
    meaning: 'go', 
    onyomi: 'gyō, kō', 
    kunyomi: 'i', 
    category: 'Verbs',
    examples: [
      { jp: '行く', romaji: 'iku', en: 'to go' },
      { jp: '旅行', romaji: 'ryokō', en: 'travel/trip' },
      { jp: '行事', romaji: 'gyōji', en: 'event' }
    ]
  },
  { 
    char: '来', 
    meaning: 'come', 
    onyomi: 'rai', 
    kunyomi: 'ku, ki', 
    category: 'Verbs',
    examples: [
      { jp: '来る', romaji: 'kuru', en: 'to come' },
      { jp: '来月', romaji: 'raigetsu', en: 'next month' },
      { jp: '本来', romaji: 'honrai', en: 'originally/by nature' }
    ]
  },
  { 
    char: '休', 
    meaning: 'rest', 
    onyomi: 'kyū', 
    kunyomi: 'yasu', 
    category: 'Verbs',
    examples: [
      { jp: '休む', romaji: 'yasumu', en: 'to rest/be absent' },
      { jp: '休み時間', romaji: 'yasumijikan', en: 'break time' },
      { jp: '冬休み', romaji: 'fuyuyasumi', en: 'winter break' }
    ]
  },
  { 
    char: '出', 
    meaning: 'exit/leave', 
    onyomi: 'shitsu', 
    kunyomi: 'de, da', 
    category: 'Verbs',
    examples: [
      { jp: '出す', romaji: 'dasu', en: 'to put out / submit' },
      { jp: '外出', romaji: 'gaishutsu', en: 'going out' },
      { jp: '出口', romaji: 'deguchi', en: 'exit' }
    ]
  },
  { 
    char: '入', 
    meaning: 'enter', 
    onyomi: 'nyū', 
    kunyomi: 'hai, i', 
    category: 'Verbs',
    examples: [
      { jp: '入る', romaji: 'hairu', en: 'to enter' },
      { jp: '入口', romaji: 'iriguchi', en: 'entrance' },
      { jp: '入学', romaji: 'nyūgaku', en: 'school admission' }
    ]
  },
  { 
    char: '生', 
    meaning: 'life/birth', 
    onyomi: 'sei', 
    kunyomi: 'i, u', 
    category: 'Verbs',
    examples: [
      { jp: '先生', romaji: 'sensei', en: 'teacher' },
      { jp: '生きる', romaji: 'ikiru', en: 'to live' },
      { jp: '大学生', romaji: 'daigakusei', en: 'university student' }
    ]
  },
  { 
    char: '見', 
    meaning: 'see/look', 
    onyomi: 'ken', 
    kunyomi: 'mi', 
    category: 'Verbs',
    examples: [
      { jp: '見る', romaji: 'miru', en: 'to see/watch' },
      { jp: '見物', romaji: 'kenbutsu', en: 'sightseeing' },
      { jp: '見本', romaji: 'mihon', en: 'sample' }
    ]
  },
  { 
    char: '思', 
    meaning: 'think', 
    onyomi: 'shi', 
    kunyomi: 'omo', 
    category: 'Verbs',
    examples: [
      { jp: '思う', romaji: 'omou', en: 'to think' },
      { jp: '思春期', romaji: 'shishunki', en: 'adolescence' },
      { jp: '思考', romaji: 'shikō', en: 'thought/thinking' }
    ]
  },
  { 
    char: '書', 
    meaning: 'write', 
    onyomi: 'sho', 
    kunyomi: 'ka', 
    category: 'Verbs',
    examples: [
      { jp: '書く', romaji: 'kaku', en: 'to write' },
      { jp: '読書', romaji: 'dokusho', en: 'reading' },
      { jp: '手書き', romaji: 'tegaki', en: 'handwriting' }
    ]
  },
  { 
    char: '言', 
    meaning: 'say', 
    onyomi: 'gen', 
    kunyomi: 'i, koto', 
    category: 'Verbs',
    examples: [
      { jp: '言う', romaji: 'iu', en: 'to say' },
      { jp: '一言', romaji: 'hitokoto', en: 'a single word' },
      { jp: '方言', romaji: 'hōgen', en: 'dialect' }
    ]
  },
  { 
    char: '話', 
    meaning: 'talk', 
    onyomi: 'wa', 
    kunyomi: 'hana', 
    category: 'Verbs',
    examples: [
      { jp: '話す', romaji: 'hanasu', en: 'to speak' },
      { jp: '電話', romaji: 'denwa', en: 'telephone' },
      { jp: '会話', romaji: 'kaiwa', en: 'conversation' }
    ]
  },
  { 
    char: '読', 
    meaning: 'read', 
    onyomi: 'doku', 
    kunyomi: 'yo', 
    category: 'Verbs',
    examples: [
      { jp: '読む', romaji: 'yomu', en: 'to read' },
      { jp: '読本', romaji: 'tokuhon', en: 'reading-book / textbook' },
      { jp: '読み手', romaji: 'yomite', en: 'reader' }
    ]
  },
  { 
    char: '売', 
    meaning: 'sell', 
    onyomi: 'bai', 
    kunyomi: 'u', 
    category: 'Verbs',
    examples: [
      { jp: '売る', romaji: 'uru', en: 'to sell' },
      { jp: '安売り', romaji: 'yasuuri', en: 'bargain sale' },
      { jp: '売店', romaji: 'baiten', en: 'shop/stall' }
    ]
  },
  { 
    char: '買', 
    meaning: 'buy', 
    onyomi: 'bai', 
    kunyomi: 'ka', 
    category: 'Verbs',
    examples: [
      { jp: '買う', romaji: 'kau', en: 'to buy' },
      { jp: '買い物', romaji: 'kaimono', en: 'shopping' },
      { jp: '売買', romaji: 'baibai', en: 'buying and selling' }
    ]
  },
  { 
    char: '食', 
    meaning: 'eat', 
    onyomi: 'shoku', 
    kunyomi: 'ta', 
    category: 'Verbs',
    examples: [
      { jp: '食べる', romaji: 'taberu', en: 'to eat' },
      { jp: '和食', romaji: 'washoku', en: 'Japanese food' },
      { jp: '洋食', romaji: 'yōshoku', en: 'Western food' }
    ]
  },
  { 
    char: '飲', 
    meaning: 'drink', 
    onyomi: 'in', 
    kunyomi: 'no', 
    category: 'Verbs',
    examples: [
      { jp: '飲む', romaji: 'nomu', en: 'to drink' },
      { jp: '飲み水', romaji: 'nomimizu', en: 'drinking water' },
      { jp: '飲み屋', romaji: 'nomiya', en: 'bar/pub' }
    ]
  },
  { 
    char: '知', 
    meaning: 'know', 
    onyomi: 'chi', 
    kunyomi: 'shi', 
    category: 'Verbs',
    examples: [
      { jp: '知る', romaji: 'shiru', en: 'to know' },
      { jp: '知り会い', romaji: 'shiriai', en: 'acquaintance' },
      { jp: '知事', romaji: 'chiji', en: 'governor' }
    ]
  },
  { 
    char: '作', 
    meaning: 'make', 
    onyomi: 'saku', 
    kunyomi: 'tsuku', 
    category: 'Verbs',
    examples: [
      { jp: '作る', romaji: 'tsukuru', en: 'to make' },
      { jp: '作文', romaji: 'sakubun', en: 'essay/composition' },
      { jp: '手作り', romaji: 'tezukuri', en: 'handmade' }
    ]
  },
  { 
    char: '住', 
    meaning: 'dwell/live', 
    onyomi: 'jū', 
    kunyomi: 'su', 
    category: 'Verbs',
    examples: [
      { jp: '住む', romaji: 'sumu', en: 'to live' },
      { jp: '住所', romaji: 'jūsho', en: 'address' },
      { jp: '先住', romaji: 'senjū', en: 'pre-existing' }
    ]
  },
  { 
    char: '会', 
    meaning: 'meet', 
    onyomi: 'kai', 
    kunyomi: 'a', 
    category: 'Verbs',
    examples: [
      { jp: '会う', romaji: 'au', en: 'to meet' },
      { jp: '会社', romaji: 'kaisha', en: 'company' },
      { jp: '社会', romaji: 'shakai', en: 'society' }
    ]
  },
  { 
    char: '使', 
    meaning: 'use', 
    onyomi: 'shi', 
    kunyomi: 'tsuka', 
    category: 'Verbs',
    examples: [
      { jp: '使う', romaji: 'tsukau', en: 'to use' },
      { jp: '大使', romaji: 'taishi', en: 'ambassador' },
      { jp: '使い道', romaji: 'tsukaimichi', en: 'use/application' }
    ]
  },
  { 
    char: '着', 
    meaning: 'wear/arrive', 
    onyomi: 'chaku', 
    kunyomi: 'ki, tsu', 
    category: 'Verbs',
    examples: [
      { jp: '着る', romaji: 'kiru', en: 'to wear' },
      { jp: '上着', romaji: 'uwagi', en: 'jacket' },
      { jp: '下着', romaji: 'shitagi', en: 'underwear' }
    ]
  },
  { 
    char: '発', 
    meaning: 'departure/emit', 
    onyomi: 'hatsu', 
    kunyomi: '', 
    category: 'Verbs',
    examples: [
      { jp: '出発', romaji: 'shuppatsu', en: 'departure' },
      { jp: '発見', romaji: 'hakken', en: 'discovery' },
      { jp: '発言', romaji: 'hatsugen', en: 'statement/utterance' }
    ]
  },
  { 
    char: '聞', 
    meaning: 'hear/listen', 
    onyomi: 'bun', 
    kunyomi: 'ki', 
    category: 'Verbs',
    examples: [
      { jp: '聞く', romaji: 'kiku', en: 'to hear/listen/ask' },
      { jp: '新聞', romaji: 'shinbun', en: 'newspaper' },
      { jp: '聞き手', romaji: 'kikite', en: 'listener' }
    ]
  },
  { 
    char: '帰', 
    meaning: 'return', 
    onyomi: 'ki', 
    kunyomi: 'kae', 
    category: 'Verbs',
    examples: [
      { jp: '帰る', romaji: 'kaeru', en: 'to return' },
      { jp: '帰国', romaji: 'kikoku', en: 'return to one\'s country' },
      { jp: '日帰り', romaji: 'higaeri', en: 'day trip' }
    ]
  },
  { 
    char: '持', 
    meaning: 'hold/have', 
    onyomi: 'ji', 
    kunyomi: 'mo', 
    category: 'Verbs',
    examples: [
      { jp: '持つ', romaji: 'motsu', en: 'to hold/carry' },
      { jp: '手持ち', romaji: 'temochi', en: 'on hand' },
      { jp: '持病', romaji: 'jibyō', en: 'chronic illness' }
    ]
  },
  { 
    char: '待', 
    meaning: 'wait', 
    onyomi: 'tai', 
    kunyomi: 'ma', 
    category: 'Verbs',
    examples: [
      { jp: '待つ', romaji: 'matsu', en: 'to wait' },
      { jp: '人待ち', romaji: 'hitomachi', en: 'waiting for someone' },
      { jp: '長待ち', romaji: 'nagamachi', en: 'long wait' }
    ]
  },
  { 
    char: '教', 
    meaning: 'teach', 
    onyomi: 'kyō', 
    kunyomi: 'oshi', 
    category: 'Verbs',
    examples: [
      { jp: '教える', romaji: 'oshieru', en: 'to teach' },
      { jp: '教生', romaji: 'kyōsei', en: 'student teacher' },
      { jp: '文教', romaji: 'bunkyō', en: 'education' }
    ]
  },
  { 
    char: '乗', 
    meaning: 'ride', 
    onyomi: 'jō', 
    kunyomi: 'no', 
    category: 'Verbs',
    examples: [
      { jp: '乗る', romaji: 'noru', en: 'to ride' },
      { jp: '乗車', romaji: 'jōsha', en: 'boarding/riding a car' },
      { jp: '乗り場', romaji: 'noriba', en: 'platform/bus stop' }
    ]
  },
  { 
    char: '働', 
    meaning: 'work', 
    onyomi: 'dō', 
    kunyomi: 'hatara', 
    category: 'Verbs',
    examples: [
      { jp: '働く', romaji: 'hataraku', en: 'to work' },
      { jp: '労働', romaji: 'rōdō', en: 'labor' },
      { jp: '共働き', romaji: 'tomobataraki', en: 'dual income' }
    ]
  },
  { 
    char: '動', 
    meaning: 'move', 
    onyomi: 'dō', 
    kunyomi: 'ugo', 
    category: 'Verbs',
    examples: [
      { jp: '動く', romaji: 'ugoku', en: 'to move' },
      { jp: '動物', romaji: 'dōbutsu', en: 'animal' },
      { jp: '自動', romaji: 'jidō', en: 'automatic' }
    ]
  },
  { 
    char: '歩', 
    meaning: 'walk', 
    onyomi: 'ho', 
    kunyomi: 'aru', 
    category: 'Verbs',
    examples: [
      { jp: '歩く', romaji: 'aruku', en: 'to walk' },
      { jp: '歩道', romaji: 'hodō', en: 'sidewalk/footpath' },
      { jp: '日歩', romaji: 'hiho', en: 'daily interest' }
    ]
  },
  { 
    char: '終', 
    meaning: 'end/finish', 
    onyomi: 'shū', 
    kunyomi: 'owa', 
    category: 'Verbs',
    examples: [
      { jp: '終わる', romaji: 'owaru', en: 'to end/finish' },
      { jp: '終電', romaji: 'shūden', en: 'last train' },
      { jp: '終日', romaji: 'shūjitsu', en: 'all day' }
    ]
  },
  { 
    char: '始', 
    meaning: 'begin', 
    onyomi: 'shi', 
    kunyomi: 'haji', 
    category: 'Verbs',
    examples: [
      { jp: '始める', romaji: 'hajimeru', en: 'to begin' },
      { jp: '始終', romaji: 'shijū', en: 'from beginning to end' },
      { jp: '年始', romaji: 'nenshi', en: 'beginning of year' }
    ]
  },
  { 
    char: '泊', 
    meaning: 'stay (at hotel)', 
    onyomi: 'haku', 
    kunyomi: 'toma', 
    category: 'Verbs',
    examples: [
      { jp: '泊まる', romaji: 'tomaru', en: 'to stay/lodge' },
      { jp: '一泊', romaji: 'ippaku', en: 'one night stay' },
      { jp: '二泊', romaji: 'nihaku', en: 'two nights stay' }
    ]
  },
  { 
    char: '洗', 
    meaning: 'wash', 
    onyomi: 'sen', 
    kunyomi: 'ara', 
    category: 'Verbs',
    examples: [
      { jp: '洗う', romaji: 'arau', en: 'to wash' },
      { jp: '水洗い', romaji: 'mizuarai', en: 'washing with water' },
      { jp: '手洗い', romaji: 'tearai', en: 'hand washing' }
    ]
  },
  { 
    char: '立', 
    meaning: 'stand', 
    onyomi: 'ritsu', 
    kunyomi: 'ta', 
    category: 'Verbs',
    examples: [
      { jp: '立つ', romaji: 'tatsu', en: 'to stand' },
      { jp: '国立', romaji: 'kokuritsu', en: 'national' },
      { jp: '私立', romaji: 'shiritsu', en: 'private' }
    ]
  },
  { 
    char: '考', 
    meaning: 'consider', 
    onyomi: 'kō', 
    kunyomi: 'kanga', 
    category: 'Verbs',
    examples: [
      { jp: '考える', romaji: 'kangaeru', en: 'to think/consider' },
      { jp: '思考', romaji: 'shikō', en: 'thought/thinking' },
      { jp: '考学', romaji: 'kōgaku', en: 'studying the present' }
    ]
  },
  { 
    char: '習', 
    meaning: 'learn', 
    onyomi: 'shū', 
    kunyomi: 'nara', 
    category: 'Verbs',
    examples: [
      { jp: '習う', romaji: 'narau', en: 'to learn' },
      { jp: '自習', romaji: 'jishū', en: 'self-study' },
      { jp: '学習', romaji: 'gakushū', en: 'leaning/study' }
    ]
  },

  // Animals/Nature
  { 
    char: '山', 
    meaning: 'mountain', 
    onyomi: 'san', 
    kunyomi: 'yama', 
    category: 'Nature',
    examples: [
      { jp: '火山', romaji: 'kazan', en: 'volcano' },
      { jp: '山登り', romaji: 'yamanobori', en: 'mountain climbing' }
    ]
  },
  { 
    char: '川', 
    meaning: 'river', 
    onyomi: 'sen', 
    kunyomi: 'kawa', 
    category: 'Nature',
    examples: [
      { jp: '小川', romaji: 'ogawa', en: 'stream/brook' },
      { jp: '川上', romaji: 'kawakami', en: 'upstream' }
    ]
  },
  { 
    char: '田', 
    meaning: 'rice field', 
    onyomi: 'den', 
    kunyomi: 'ta', 
    category: 'Nature',
    examples: [
      { jp: '水田', romaji: 'suiden', en: 'paddy field' },
      { jp: '田んぼ', romaji: 'tanbo', en: 'rice field' }
    ]
  },
  { 
    char: '島', 
    meaning: 'island', 
    onyomi: 'tō', 
    kunyomi: 'shima', 
    category: 'Nature',
    examples: [
      { jp: '半島', romaji: 'hantō', en: 'peninsula' },
      { jp: '島国', romaji: 'shimaguni', en: 'island country' }
    ]
  },
  { 
    char: '花', 
    meaning: 'flower', 
    onyomi: 'ka', 
    kunyomi: 'hana', 
    category: 'Nature',
    examples: [
      { jp: '花火', romaji: 'hanabi', en: 'fireworks' },
      { jp: '生け花', romaji: 'ikebana', en: 'flower arrangement' }
    ]
  },
  { 
    char: '海', 
    meaning: 'sea/ocean', 
    onyomi: 'kai', 
    kunyomi: 'umi', 
    category: 'Nature',
    examples: [
      { jp: '海外', romaji: 'kaigai', en: 'overseas' },
      { jp: '北海道', romaji: 'hokkaidō', en: 'Hokkaido' }
    ]
  },
  { 
    char: '天', 
    meaning: 'heaven/sky', 
    onyomi: 'ten', 
    kunyomi: 'ama', 
    category: 'Nature',
    examples: [
      { jp: '天気', romaji: 'tenki', en: 'weather' },
      { jp: '天国', romaji: 'tengoku', en: 'heaven' }
    ]
  },
  { 
    char: '雨', 
    meaning: 'rain', 
    onyomi: 'u', 
    kunyomi: 'ame', 
    category: 'Nature',
    examples: [
      { jp: '大雨', romaji: 'ōame', en: 'heavy rain' },
      { jp: '雨期', romaji: 'uki', en: 'rainy season' }
    ]
  },
  { 
    char: '雪', 
    meaning: 'snow', 
    onyomi: 'setsu', 
    kunyomi: 'yuki', 
    category: 'Nature',
    examples: [
      { jp: '大雪', romaji: 'ōyuki', en: 'heavy snow' },
      { jp: '新雪', romaji: 'shinsetsu', en: 'fresh snow' }
    ]
  },
  { 
    char: '牛', 
    meaning: 'cow/bull', 
    onyomi: 'gyū', 
    kunyomi: 'ushi', 
    category: 'Nature',
    examples: [
      { jp: '牛肉', romaji: 'gyūniku', en: 'beef' },
      { jp: '子牛', romaji: 'koushi', en: 'calf' }
    ]
  },
  { 
    char: '魚', 
    meaning: 'fish', 
    onyomi: 'gyo', 
    kunyomi: 'sakana', 
    category: 'Nature',
    examples: [
      { jp: '金魚', romaji: 'kingyo', en: 'goldfish' },
      { jp: '魚屋', romaji: 'sakanaya', en: 'fish shop' }
    ]
  },
  { 
    char: '馬', 
    meaning: 'horse', 
    onyomi: 'ba', 
    kunyomi: 'uma', 
    category: 'Nature',
    examples: [
      { jp: '乗馬', romaji: 'jōba', en: 'horseback riding' },
      { jp: '馬車', romaji: 'basha', en: 'horse-drawn carriage' }
    ]
  },
  { 
    char: '犬', 
    meaning: 'dog', 
    onyomi: 'ken', 
    kunyomi: 'inu', 
    category: 'Nature',
    examples: [
      { jp: '子犬', romaji: 'koinu', en: 'puppy' },
      { jp: '番犬', romaji: 'banken', en: 'watchdog' }
    ]
  },

  // Geography/Travel
  { 
    char: '京', 
    meaning: 'capital', 
    onyomi: 'kyō', 
    kunyomi: 'miyako', 
    category: 'Travel',
    examples: [
      { jp: '東京', romaji: 'tōkyō', en: 'Tokyo' },
      { jp: '京都', romaji: 'kyōto', en: 'Kyoto' }
    ]
  },
  { 
    char: '都', 
    meaning: 'metropolis', 
    onyomi: 'to', 
    kunyomi: 'miyako', 
    category: 'Travel',
    examples: [
      { jp: '都会', romaji: 'tokai', en: 'city' },
      { jp: '京、都', romaji: 'kyō, to', en: 'capitals' }
    ]
  },
  { 
    char: '市', 
    meaning: 'city/market', 
    onyomi: 'shi', 
    kunyomi: 'ichi', 
    category: 'Travel',
    examples: [
      { jp: '市長', romaji: 'shichō', en: 'mayor' },
      { jp: '市場', romaji: 'ichiba', en: 'market' }
    ]
  },
  { 
    char: '県', 
    meaning: 'prefecture', 
    onyomi: 'ken', 
    kunyomi: '', 
    category: 'Travel',
    examples: [
      { jp: '県立', romaji: 'kenritsu', en: 'prefectural' },
      { jp: '大分県', romaji: 'oita-ken', en: 'Oita Prefecture' }
    ]
  },
  { 
    char: '州', 
    meaning: 'state/province', 
    onyomi: 'shū', 
    kunyomi: 'su', 
    category: 'Travel',
    examples: [
      { jp: '本州', romaji: 'honshū', en: 'Honshu (main island)' },
      { jp: '九州', romaji: 'kyūshū', en: 'Kyushu' }
    ]
  },
  { 
    char: '国', 
    meaning: 'country', 
    onyomi: 'koku', 
    kunyomi: 'kuni', 
    category: 'Travel',
    examples: [
      { jp: '外国', romaji: 'gaikoku', en: 'foreign country' },
      { jp: '中国', romaji: 'chūgoku', en: 'China' }
    ]
  },
  { 
    char: '町', 
    meaning: 'town', 
    onyomi: 'chō', 
    kunyomi: 'machi', 
    category: 'Travel',
    examples: [
      { jp: '下町', romaji: 'shitamachi', en: 'downtown/old town' },
      { jp: '町長', romaji: 'chōchō', en: 'town mayor' }
    ]
  },
  { 
    char: '神', 
    meaning: 'god/spirit', 
    onyomi: 'shin', 
    kunyomi: 'kami', 
    category: 'Travel',
    examples: [
      { jp: '神社', romaji: 'jinja', en: 'shrine' },
      { jp: '神さま', romaji: 'kamisama', en: 'God' }
    ]
  },
  { 
    char: '寺', 
    meaning: 'temple', 
    onyomi: 'ji', 
    kunyomi: 'tera', 
    category: 'Travel',
    examples: [
      { jp: 'お寺', romaji: 'otera', en: 'temple' },
      { jp: '寺院', romaji: 'jiin', en: 'temple (formal)' }
    ]
  },
  { 
    char: '駅', 
    meaning: 'station', 
    onyomi: 'eki', 
    kunyomi: '', 
    category: 'Travel',
    examples: [
      { jp: '駅前', romaji: 'ekimae', en: 'in front of the station' },
      { jp: '駅弁', romaji: 'ekiben', en: 'station lunch box' }
    ]
  },
  { 
    char: '店', 
    meaning: 'shop/store', 
    onyomi: 'ten', 
    kunyomi: 'mise', 
    category: 'Travel',
    examples: [
      { jp: '売店', romaji: 'baiten', en: 'stall/shop' },
      { jp: '店員', romaji: 'ten\'in', en: 'shop assistant' }
    ]
  },
  { 
    char: '電', 
    meaning: 'electricity', 
    onyomi: 'den', 
    kunyomi: '', 
    category: 'Travel',
    examples: [
      { jp: '電話', romaji: 'denwa', en: 'telephone' },
      { jp: '電車', romaji: 'densha', en: 'train' }
    ]
  },
  { 
    char: '車', 
    meaning: 'car/vehicle', 
    onyomi: 'sha', 
    kunyomi: 'kuruma', 
    category: 'Travel',
    examples: [
      { jp: '自動車', romaji: 'jidōsha', en: 'automobile' },
      { jp: '駐車場', romaji: 'chūshajō', en: 'parking lot' }
    ]
  },
  { 
    char: '道', 
    meaning: 'road/way', 
    onyomi: 'dō', 
    kunyomi: 'michi', 
    category: 'Travel',
    examples: [
      { jp: '茶道', romaji: 'sadō', en: 'tea ceremony' },
      { jp: '書道', romaji: 'shodō', en: 'calligraphy' }
    ]
  },
  { 
    char: '旅', 
    meaning: 'travel/trip', 
    onyomi: 'ryo', 
    kunyomi: 'tabi', 
    category: 'Travel',
    examples: [
      { jp: '旅行', romaji: 'ryokō', en: 'travel' },
      { jp: '旅人', romaji: 'tabibito', en: 'traveler' }
    ]
  },

  // Colours
  { 
    char: '赤', 
    meaning: 'red', 
    onyomi: 'seki', 
    kunyomi: 'aka', 
    category: 'Colours',
    examples: [
      { jp: '赤い', romaji: 'akai', en: 'red' },
      { jp: '赤ちゃん', romaji: 'akachan', en: 'baby' }
    ]
  },
  { 
    char: '青', 
    meaning: 'blue', 
    onyomi: 'sei', 
    kunyomi: 'ao', 
    category: 'Colours',
    examples: [
      { jp: '青い', romaji: 'aoi', en: 'blue' },
      { jp: '青年', romaji: 'seinen', en: 'youth' }
    ]
  },
  { 
    char: '白', 
    meaning: 'white', 
    onyomi: 'haku', 
    kunyomi: 'shiro', 
    category: 'Colours',
    examples: [
      { jp: '白い', romaji: 'shiroi', en: 'white' },
      { jp: '面白い', romaji: 'omoshiroi', en: 'interesting' }
    ]
  },
  { 
    char: '黒', 
    meaning: 'black', 
    onyomi: 'koku', 
    kunyomi: 'kuro', 
    category: 'Colours',
    examples: [
      { jp: '黒い', romaji: 'kuroi', en: 'black' },
      { jp: '黒人', romaji: 'kokujin', en: 'black person' }
    ]
  },
  { 
    char: '色', 
    meaning: 'color', 
    onyomi: 'shoku', 
    kunyomi: 'iro', 
    category: 'Colours',
    examples: [
      { jp: '色々', romaji: 'iroiro', en: 'various' },
      { jp: '色んな', romaji: 'ironna', en: 'various (informal)' }
    ]
  },
  { 
    char: '銀', 
    meaning: 'silver', 
    onyomi: 'gin', 
    kunyomi: '', 
    category: 'Colours',
    examples: [
      { jp: '銀行', romaji: 'ginkō', en: 'bank' },
      { jp: '銀色', romaji: 'gin-iro', en: 'silver color' }
    ]
  },

  // Repeat Sign
  { 
    char: '々', 
    meaning: 'repetition sign', 
    onyomi: '', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '人々', romaji: 'hitobito', en: 'people' },
      { jp: '時々', romaji: 'tokidoki', en: 'sometimes' }
    ]
  },

  // Miscellaneous
  { 
    char: '何', 
    meaning: 'what', 
    onyomi: 'ka', 
    kunyomi: 'nani', 
    category: 'Misc',
    examples: [
      { jp: '何時', romaji: 'nanji', en: 'what time' },
      { jp: '何か', romaji: 'nanika', en: 'something' }
    ]
  },
  { 
    char: '紙', 
    meaning: 'paper', 
    onyomi: 'shi', 
    kunyomi: 'kami', 
    category: 'Misc',
    examples: [
      { jp: '手紙', romaji: 'tegami', en: 'letter' },
      { jp: '和紙', romaji: 'washi', en: 'Japanese paper' }
    ]
  },
  { 
    char: '元', 
    meaning: 'source/origin', 
    onyomi: 'gen', 
    kunyomi: 'moto', 
    category: 'Misc',
    examples: [
      { jp: '元気', romaji: 'genki', en: 'healthy/energetic' },
      { jp: '元日', romaji: 'ganjitsu', en: 'New Year\'s Day' }
    ]
  },
  { 
    char: '気', 
    meaning: 'spirit/energy', 
    onyomi: 'ki', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '電気', romaji: 'denki', en: 'electricity' },
      { jp: '気持ち', romaji: 'kimochi', en: 'feeling' }
    ]
  },
  { 
    char: '活', 
    meaning: 'lively', 
    onyomi: 'katsu', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '生活', romaji: 'seikatsu', en: 'daily life' },
      { jp: '活動', romaji: 'katsudō', en: 'activity' }
    ]
  },
  { 
    char: '社', 
    meaning: 'company/shrine', 
    onyomi: 'sha', 
    kunyomi: 'yashiro', 
    category: 'Misc',
    examples: [
      { jp: '社会', romaji: 'shakai', en: 'society' },
      { jp: '神社', romaji: 'jinja', en: 'shrine' }
    ]
  },
  { 
    char: '自', 
    meaning: 'self', 
    onyomi: 'ji', 
    kunyomi: 'mizuka', 
    category: 'Misc',
    examples: [
      { jp: '自分', romaji: 'jibun', en: 'oneself' },
      { jp: '自動車', romaji: 'jidōsha', en: 'automobile' }
    ]
  },
  { 
    char: '物', 
    meaning: 'thing', 
    onyomi: 'butsu', 
    kunyomi: 'mono', 
    category: 'Misc',
    examples: [
      { jp: '食べ物', romaji: 'tabemono', en: 'food' },
      { jp: '名物', romaji: 'meibutsu', en: 'local specialty' }
    ]
  },
  { 
    char: '名', 
    meaning: 'name', 
    onyomi: 'mei', 
    kunyomi: 'na', 
    category: 'Misc',
    examples: [
      { jp: '名前', romaji: 'namae', en: 'name' },
      { jp: '名人', romaji: 'meijin', en: 'master/expert' }
    ]
  },
  { 
    char: '方', 
    meaning: 'direction/person', 
    onyomi: 'hō', 
    kunyomi: 'kata', 
    category: 'Misc',
    examples: [
      { jp: 'あの方', romaji: 'ano kata', en: 'that person' },
      { jp: '読み方', romaji: 'yomikata', en: 'how to read' }
    ]
  },
  { 
    char: '院', 
    meaning: 'institution/hospital', 
    onyomi: 'in', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '病院', romaji: 'byōin', en: 'hospital' },
      { jp: '入院', romaji: 'nyūin', en: 'hospitalization' }
    ]
  },
  { 
    char: '所', 
    meaning: 'place', 
    onyomi: 'sho', 
    kunyomi: 'tokoro', 
    category: 'Misc',
    examples: [
      { jp: '住所', romaji: 'jūsho', en: 'address' },
      { jp: '場所', romaji: 'basho', en: 'place' }
    ]
  },
  { 
    char: '屋', 
    meaning: 'roof/shop', 
    onyomi: 'oku', 
    kunyomi: 'ya', 
    category: 'Misc',
    examples: [
      { jp: '本屋', romaji: 'honya', en: 'bookstore' },
      { jp: '下屋', romaji: 'geya', en: 'lean-to / pent roof' }
    ]
  },
  { 
    char: '肉', 
    meaning: 'meat', 
    onyomi: 'niku', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '肉屋', romaji: 'nikuya', en: 'butcher shop' },
      { jp: '馬肉', romaji: 'baniku', en: 'horse meat' }
    ]
  },
  { 
    char: '場', 
    meaning: 'place/field', 
    onyomi: 'jō', 
    kunyomi: 'ba', 
    category: 'Misc',
    examples: [
      { jp: '場所', romaji: 'basho', en: 'place' },
      { jp: '広場', romaji: 'hiroba', en: 'public square' }
    ]
  },
  { 
    char: '飯', 
    meaning: 'meal/rice', 
    onyomi: 'han', 
    kunyomi: 'meshi', 
    category: 'Misc',
    examples: [
      { jp: 'ご飯', romaji: 'gohan', en: 'meal/cooked rice' },
      { jp: '夕飯', romaji: 'yūhan', en: 'evening meal' }
    ]
  },
  { 
    char: '洋', 
    meaning: 'ocean/Western', 
    onyomi: 'yō', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '西洋', romaji: 'seiyō', en: 'The West' },
      { jp: '洋食', romaji: 'yōshoku', en: 'Western-style food' }
    ]
  },
  { 
    char: '和', 
    meaning: 'peace/Japanese', 
    onyomi: 'wa', 
    kunyomi: 'nago', 
    category: 'Misc',
    examples: [
      { jp: '平和', romaji: 'heiwa', en: 'peace' },
      { jp: '和食', romaji: 'washoku', en: 'Japanese-style food' }
    ]
  },
  { 
    char: '病', 
    meaning: 'illness/sick', 
    onyomi: 'byō', 
    kunyomi: 'yama', 
    category: 'Misc',
    examples: [
      { jp: '病気', romaji: 'byōki', en: 'illness' },
      { jp: '病院', romaji: 'byōin', en: 'hospital' }
    ]
  },
  { 
    char: '次', 
    meaning: 'next', 
    onyomi: 'ji', 
    kunyomi: 'tsu', 
    category: 'Misc',
    examples: [
      { jp: '目次', romaji: 'mokuji', en: 'table of contents' },
      { jp: '次女', romaji: 'jijo', en: 'second daughter' }
    ]
  },
  { 
    char: '同', 
    meaning: 'same', 
    onyomi: 'dō', 
    kunyomi: 'on', 
    category: 'Misc',
    examples: [
      { jp: '同じ', romaji: 'onaji', en: 'same' },
      { jp: '同学', romaji: 'dōgaku', en: 'same school/study' }
    ]
  },
  { 
    char: '事', 
    meaning: 'matter/thing', 
    onyomi: 'ji', 
    kunyomi: 'koto', 
    category: 'Misc',
    examples: [
      { jp: '仕事', romaji: 'shigoto', en: 'work/job' },
      { jp: '食事', romaji: 'shokuji', en: 'meal' }
    ]
  },
  { 
    char: '点', 
    meaning: 'point', 
    onyomi: 'ten', 
    kunyomi: '', 
    category: 'Misc',
    examples: [
      { jp: '100点', romaji: 'hyaku-ten', en: '100 points' },
      { jp: '一、二点', romaji: 'ichi, ni-ten', en: 'one or two points' }
    ]
  }
];
