export type Character = {
  id: string;
  name: string;
  description: string;
  trait: string;
  messageToFriend: string;
  image: string; // Placeholder for now or specific icon
};

export type Question = {
  id: number;
  text: string;
  options: {
    text: string;
    weights: Record<string, number>; // characterId -> weight
  }[];
};

export const CHARACTERS: Character[] = [
  {
    id: "blacksmith",
    name: "伝説の武器屋の頑固な弟子",
    trait: "仕事はできるが口が悪い。実は裏で主人公を応援している。",
    description: "プロフェッショナルな職人気質。厳しさの中に優しさが隠れているツンデレ属性。こだわりが強く、中途半端な妥協を許さない。",
    messageToFriend: "「お前の装備、ボロボロじゃねーか。ほらよ、少しはマシなもん使え！」",
    image: "⚒️",
  },
  {
    id: "inn_guest",
    name: "宿屋で一生寝てる宿泊客",
    trait: "チェックアウト時間を過ぎても起きない。HP回復担当なのに自分が一番疲れてる。",
    description: "癒やしのプロ（自称）。常に省エネモードで、いかに動かずに済むかを考えている。周りが急いでいても自分だけマイペース。",
    messageToFriend: "「あ、もう朝？あと5分…いや5時間だけ寝かせて…」",
    image: "😴",
  },
  {
    id: "elder",
    name: "攻略のヒントをくれるが話が長い老人",
    trait: "親切。でもボタン連打で話を飛ばされるタイプ。",
    description: "知識は豊富だが、アウトプットが過剰。よかれと思ってアドバイスするが、相手が理解しているかはお構いなしの博識家。",
    messageToFriend: "「フォフォフォ、良いところに来た。わしの若い頃の話を聞きたいかね？」",
    image: "👴",
  },
  {
    id: "kid",
    name: "噴水の横でずっと回っている子供",
    trait: "自由奔放。世界の危機とか興味ない。",
    description: "究極のマイペース。自分の楽しいことが最優先。重い空気を一瞬で明るくする（またはぶち壊す）純粋なエネルギーの持ち主。",
    messageToFriend: "「ねえねえ、見て見て！ずっと回ってられるんだよ！世界平和？何それおいしいの？」",
    image: "🧒",
  },
  {
    id: "farmer",
    name: "魔王軍に家を壊されたけど前向きな農夫",
    trait: "メンタル最強。「また建て直せばいいべ」が口癖。",
    description: "鋼のメンタルの持ち主。どんな逆境も「経験値」として捉えるポジティブモンスター。生命力が異常に高い。",
    messageToFriend: "「家が壊された？大丈夫だ、またもっと良いのを建てればええんだべ！」",
    image: "👨‍🌾",
  },
  {
    id: "scammer",
    name: "占い師のフリをしているただの詐欺師",
    trait: "適当なことしか言わないが、たまに核心を突く。",
    description: "要領の良さが天才的。口車に乗せるのが上手く、場の雰囲気をコントロールする。嘘か真か分からない魅力がある。",
    messageToFriend: "「あなたの運命が見えました…あ、今のは500ゴールドの有料情報です。」",
    image: "🔮",
  },
  {
    id: "drunk",
    name: "酒場で常に管を巻いている元冒険者",
    trait: "昔の武勇伝が長い。今はただの陽気な酔っ払い。",
    description: "過去の栄光を愛するムードメーカー。寂しがり屋で、誰かと繋がっていたいタイプ。話半分に聞くのが丁度いい。",
    messageToFriend: "「よぉ！俺の現役時代のドラゴンスレイヤーの話、もう一回聞くか？」",
    image: "🍺",
  },
  {
    id: "gatekeeper",
    name: "次の村への道を塞いでいる門番",
    trait: "仕事熱心。でも賄賂（お菓子とか）に弱い。",
    description: "真面目だけど隙がある。ルールを守るのが仕事だが、情や欲に流されやすい人間味あふれるキャラクター。",
    messageToFriend: "「ここから先は通さん！…あ、その限定スイーツ、ちょっと一口くれるなら話は別だ。」",
    image: "🛡️",
  },
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Q1. 村に勇者がやってきた！あなたの第一声は？",
    options: [
      {
        text: "「お、いい剣持ってるな。研いでやろうか？」",
        weights: { blacksmith: 3, gatekeeper: 1 },
      },
      {
        text: "「…（寝返りを打つ）」",
        weights: { inn_guest: 3, kid: 1 },
      },
      {
        text: "「この先の洞窟にはね、昔から伝わる…（長話）」",
        weights: { elder: 3, drunk: 1 },
      },
    ],
  },
  {
    id: 2,
    text: "Q2. 魔王が復活したという噂を聞いたら？",
    options: [
      {
        text: "「商売道具を揃えとかねぇとな」",
        weights: { blacksmith: 3, scammer: 1 },
      },
      {
        text: "「へぇ〜（他人事）」",
        weights: { inn_guest: 2, kid: 3, scammer: 1 },
      },
      {
        text: "「また家が壊れるんか？まぁなんとかなるべ」",
        weights: { farmer: 3, drunk: 1 },
      },
    ],
  },
  {
    id: 3,
    text: "Q3. あなたの「休日の過ごし方」は？",
    options: [
      {
        text: "自分のスキルを磨くために没頭",
        weights: { blacksmith: 3, gatekeeper: 2 },
      },
      {
        text: "気が済むまで寝る。動きたくない",
        weights: { inn_guest: 3, gatekeeper: 1 },
      },
      {
        text: "誰かに構ってほしくてウロウロする",
        weights: { kid: 2, drunk: 3, scammer: 1 },
      },
    ],
  },
  {
    id: 4,
    text: "Q4. 友達から相談を受けた時のあなたのスタンスは？",
    options: [
      {
        text: "厳しいけど的確なアドバイスを飛ばす",
        weights: { blacksmith: 3, elder: 2 },
      },
      {
        text: "「大変だねぇ」と言いつつ話を聞いてない",
        weights: { inn_guest: 2, kid: 2, scammer: 3 },
      },
      {
        text: "根拠のない自信で「大丈夫っしょ！」と励ます",
        weights: { farmer: 3, drunk: 2 },
      },
    ],
  },
  {
    id: 5,
    text: "Q5. あなたが絶対に譲れないものは？",
    options: [
      {
        text: "仕事のクオリティ",
        weights: { blacksmith: 3, gatekeeper: 2 },
      },
      {
        text: "睡眠の質",
        weights: { inn_guest: 3, farmer: 1 },
      },
      {
        text: "自分の「縄張り（居場所）」",
        weights: { kid: 2, gatekeeper: 3, elder: 1 },
      },
    ],
  },
  {
    id: 6,
    text: "Q6. 目の前で誰かが困っていたら？",
    options: [
      {
        text: "ぶつぶつ言いながら手伝う",
        weights: { blacksmith: 3, farmer: 2, gatekeeper: 1 },
      },
      {
        text: "誰かが助けるのを待つ",
        weights: { inn_guest: 2, kid: 2, scammer: 3 },
      },
      {
        text: "とりあえず話を聞いてあげ（解決はしない）",
        weights: { elder: 3, drunk: 2 },
      },
    ],
  },
  {
    id: 7,
    text: "Q7. あなたの「座右の銘」は？",
    options: [
      {
        text: "継続は力なり",
        weights: { blacksmith: 3, gatekeeper: 3 },
      },
      {
        text: "果報は寝て待て",
        weights: { inn_guest: 3, scammer: 2 },
      },
      {
        text: "明日は明日の風が吹く",
        weights: { farmer: 3, kid: 2, drunk: 2 },
      },
    ],
  },
];
