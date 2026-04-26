export interface VocabItem {
  word: string;
  reading: string;
  meaning: string;
  category: string;
}

export const VOCAB_DATA: VocabItem[] = [
  // Greetings
  { word: 'こんにちは', reading: 'konnichiwa', meaning: 'hello', category: 'Greetings' },
  { word: 'おはよう', reading: 'ohayou', meaning: 'good morning', category: 'Greetings' },
  { word: 'こんばんは', reading: 'konbanwa', meaning: 'good evening', category: 'Greetings' },
  { word: 'さようなら', reading: 'sayounara', meaning: 'goodbye', category: 'Greetings' },
  { word: 'ありがとう', reading: 'arigatou', meaning: 'thank you', category: 'Greetings' },
  { word: 'すみません', reading: 'sumimasen', meaning: 'excuse me', category: 'Greetings' },
  { word: 'はい', reading: 'hai', meaning: 'yes', category: 'Greetings' },
  { word: 'いいえ', reading: 'iie', meaning: 'no', category: 'Greetings' },
  { word: 'はじめまして', reading: 'hajimemashite', meaning: 'nice to meet you', category: 'Greetings' },

  // People & Family
  { word: 'わたし', reading: 'watashi', meaning: 'I', category: 'People' },
  { word: 'あなた', reading: 'anata', meaning: 'you', category: 'People' },
  { word: 'ともだち', reading: 'tomodachi', meaning: 'friend', category: 'People' },
  { word: 'かぞく', reading: 'kazoku', meaning: 'family', category: 'People' },
  { word: 'おとうさん', reading: 'otousan', meaning: 'father', category: 'People' },
  { word: 'おかあさん', reading: 'okaasan', meaning: 'mother', category: 'People' },
  { word: 'おにいさん', reading: 'oniisan', meaning: 'older brother', category: 'People' },
  { word: 'おねえさん', reading: 'oneesan', meaning: 'older sister', category: 'People' },
  { word: 'こども', reading: 'kodomo', meaning: 'child', category: 'People' },

  // Food & Drink
  { word: 'ごはん', reading: 'gohan', meaning: 'meal/rice', category: 'Food' },
  { word: 'みず', reading: 'mizu', meaning: 'water', category: 'Food' },
  { word: 'おちゃ', reading: 'ocha', meaning: 'tea', category: 'Food' },
  { word: 'にく', reading: 'niku', meaning: 'meat', category: 'Food' },
  { word: 'さかな', reading: 'sakana', meaning: 'fish', category: 'Food' },
  { word: 'やさい', reading: 'yasai', meaning: 'vegetable', category: 'Food' },
  { word: 'くだもの', reading: 'kudamono', meaning: 'fruit', category: 'Food' },
  { word: 'たまご', reading: 'tamago', meaning: 'egg', category: 'Food' },
  { word: 'おいしい', reading: 'oishii', meaning: 'delicious', category: 'Food' },

  // Body Parts
  { word: 'め', reading: 'me', meaning: 'eye', category: 'Body' },
  { word: 'みみ', reading: 'mimi', meaning: 'ear', category: 'Body' },
  { word: 'はな', reading: 'hana', meaning: 'nose', category: 'Body' },
  { word: 'くち', reading: 'kuchi', meaning: 'mouth', category: 'Body' },
  { word: 'て', reading: 'te', meaning: 'hand', category: 'Body' },
  { word: 'あし', reading: 'ashi', meaning: 'leg/foot', category: 'Body' },
  { word: 'からだ', reading: 'karada', meaning: 'body', category: 'Body' },
  { word: 'あたま', reading: 'atama', meaning: 'head', category: 'Body' },

  // Places
  { word: 'うち', reading: 'uchi', meaning: 'home', category: 'Places' },
  { word: 'がっこう', reading: 'gakkou', meaning: 'school', category: 'Places' },
  { word: 'えき', reading: 'eki', meaning: 'station', category: 'Places' },
  { word: 'こうえん', reading: 'kouen', meaning: 'park', category: 'Places' },
  { word: 'びょういん', reading: 'byouin', meaning: 'hospital', category: 'Places' },
  { word: 'みせ', reading: 'mise', meaning: 'shop', category: 'Places' },
  { word: 'ぎンこう', reading: 'ginkou', meaning: 'bank', category: 'Places' },
  { word: 'きっさてん', reading: 'kissaten', meaning: 'cafe', category: 'Places' },

  // Objects
  { word: 'ほん', reading: 'hon', meaning: 'book', category: 'Objects' },
  { word: 'くるま', reading: 'kuruma', meaning: 'car', category: 'Objects' },
  { word: 'しんぶん', reading: 'shinbun', meaning: 'newspaper', category: 'Objects' },
  { word: 'とけい', reading: 'tokei', meaning: 'clock/watch', category: 'Objects' },
  { word: 'かさ', reading: 'kasa', meaning: 'umbrella', category: 'Objects' },
  { word: 'かばん', reading: 'kaban', meaning: 'bag', category: 'Objects' },
  { word: 'くつ', reading: 'kutsu', meaning: 'shoes', category: 'Objects' },
  { word: 'でんわ', reading: 'denwa', meaning: 'telephone', category: 'Objects' },

  // Time & Days
  { word: 'いま', reading: 'ima', meaning: 'now', category: 'Time' },
  { word: 'きょう', reading: 'kyou', meaning: 'today', category: 'Time' },
  { word: 'あした', reading: 'ashita', meaning: 'tomorrow', category: 'Time' },
  { word: 'きのう', reading: 'kinou', meaning: 'yesterday', category: 'Time' },
  { word: 'あさ', reading: 'asa', meaning: 'morning', category: 'Time' },
  { word: 'ひる', reading: 'hiru', meaning: 'noon', category: 'Time' },
  { word: 'ばん', reading: 'ban', meaning: 'evening', category: 'Time' },
  { word: 'よる', reading: 'yoru', meaning: 'night', category: 'Time' },

  // Verbs
  { word: 'いく', reading: 'iku', meaning: 'to go', category: 'Verbs' },
  { word: 'くる', reading: 'kuru', meaning: 'to come', category: 'Verbs' },
  { word: 'たべる', reading: 'taberu', meaning: 'to eat', category: 'Verbs' },
  { word: 'のむ', reading: 'nomu', meaning: 'to drink', category: 'Verbs' },
  { word: 'みる', reading: 'miru', meaning: 'to see', category: 'Verbs' },
  { word: 'きく', reading: 'kiku', meaning: 'to hear/ask', category: 'Verbs' },
  { word: 'かく', reading: 'kaku', meaning: 'to write', category: 'Verbs' },
  { word: 'よむ', reading: 'yomu', meaning: 'to read', category: 'Verbs' },
  { word: 'ねる', reading: 'neru', meaning: 'to sleep', category: 'Verbs' },
  { word: 'まつ', reading: 'matsu', meaning: 'to wait', category: 'Verbs' },

  // Adjectives
  { word: 'おおきい', reading: 'ookii', meaning: 'big', category: 'Adjectives' },
  { word: 'ちいさい', reading: 'chiisai', meaning: 'small', category: 'Adjectives' },
  { word: 'たかい', reading: 'takai', meaning: 'expensive/high', category: 'Adjectives' },
  { word: 'やすい', reading: 'yasui', meaning: 'cheap', category: 'Adjectives' },
  { word: 'あつい', reading: 'atsui', meaning: 'hot', category: 'Adjectives' },
  { word: 'さむい', reading: 'samui', meaning: 'cold', category: 'Adjectives' },
  { word: 'よい', reading: 'yoi', meaning: 'good', category: 'Adjectives' },
  { word: 'わるい', reading: 'warui', meaning: 'bad', category: 'Adjectives' },
  { word: 'あたらしい', reading: 'atarashii', meaning: 'new', category: 'Adjectives' },
  { word: 'ふるい', reading: 'furui', meaning: 'old', category: 'Adjectives' },
];
