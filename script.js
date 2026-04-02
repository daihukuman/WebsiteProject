const mikuzi = [
    "槍が降る日",
    "彼女ができるかも！？",
    "ワンチャンヤれるかも",
    "死にましょう",
    "最低です",
    "SNSでめっちゃバズるかも！？",
    "ゴミです",
    "今日は知りませんが、いいことありますよ",
    "努力を重ね、着実に高みに登れ",
    "大凶",
    "凶",
    "小吉",
    "吉",
    "大吉",
    "スーパー吉",
    "好きな子に嫌われるよ。",
    "自販機のガチャが当たります",
    "セフレ作れます",
    "daihukumanをあがめなさい",
    "いいんじゃない？",
    "多分いいと思う",
    "お前、" + navigator.userAgent + "から見てるな！！",
    "error : compiled error",
    "今日誰かにぶん殴られるよ",
    "このメッセージが出たら、日本一幸運だ",
    "次電車に乗ると、もげこキャッスルに迷いこむ",
    "海の魔女の宅を訪問しなさい",
    "今日は、小さな決断が未来を変える日。",
]

function uranai(){
    const today = new Date();

    const seed = today.getFullYear() * 10000
             + (today.getMonth() + 1) * 100
             + today.getDate();

    const rand = getSeededRandom(seed);

    const code = navigator.userAgent.charCodeAt(
    Math.floor(rand * navigator.userAgent.length)
    );

// 2段階
    const mixed = getSeededRandom(seed + code);

    const index = Math.floor(mixed * mikuzi.length);
    return alert(mikuzi[index]);
}

function getSeededRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}