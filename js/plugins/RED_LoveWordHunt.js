/*:
 * @target MZ
 * @plugindesc 会話に隠れた恋愛ワードをタイピングで探すゲーム用プラグイン（スマホ対応）
 * @author T
 *
 * @param words
 * @text 恋愛ワード一覧
 * @type struct<LoveWord>[]
 * @default ["{\"reading\": \"ときめき\", \"display\": \"ときめき\", \"scene\": \"1\", \"trigger\": \"時、めき\", \"kind\": \"同音\", \"line\": \"京「資料は読んだ。発現した時、めきめき伸びたそうだな」\", \"reaction\": \"ときめき……！？　京さん、今ときめいたって言った！？\", \"hint\": \"京が新人の資料を褒めた台詞。「時」のあとに注目\"}", "{\"reading\": \"みれん\", \"display\": \"未練\", \"scene\": \"1\", \"trigger\": \"見れん\", \"kind\": \"同音\", \"line\": \"京「出ていないものは見れん」\", \"reaction\": \"未練……やっぱり榎本さんに未練が！？\", \"hint\": \"報告書が出ていないとき、京は何と言った？\"}", "{\"reading\": \"こい\", \"display\": \"恋\", \"scene\": \"1\", \"trigger\": \"濃い\", \"kind\": \"同音\", \"line\": \"榎本「朝から濃い説教を、どうも」\", \"reaction\": \"濃い……恋……！　朝から恋の説教！？\", \"hint\": \"朝の説教の「味の濃さ」を榎本が皮肉った\"}", "{\"reading\": \"いちず\", \"display\": \"一途\", \"scene\": \"2\", \"trigger\": \"位置図\", \"kind\": \"同音\", \"line\": \"京「現場の位置図を出せ」\", \"reaction\": \"位置図……一途！　京さん、一途なんだ……\", \"hint\": \"現場で京が最初に「出せ」と言ったもの\"}", "{\"reading\": \"ほんめい\", \"display\": \"本命\", \"scene\": \"2\", \"trigger\": \"本命\", \"kind\": \"そのまま\", \"line\": \"榎本「潜伏先の本命は地下二階ですね」\", \"reaction\": \"本命！？　榎本さんの本命って……\", \"hint\": \"変異体の潜伏先、一番の候補は？\"}", "{\"reading\": \"じらす\", \"display\": \"焦らす\", \"scene\": \"2\", \"trigger\": \"焦らす\", \"kind\": \"そのまま\", \"line\": \"京「焦らすな。根拠を言え」\", \"reaction\": \"焦らすなって……そういう意味！？\", \"hint\": \"「根拠を言え」の直前、京の一言\"}", "{\"reading\": \"つきあう\", \"display\": \"付き合う\", \"scene\": \"2\", \"trigger\": \"付き合う\", \"kind\": \"そのまま\", \"line\": \"京「お前の勘に付き合うつもりはない！」\", \"reaction\": \"今、付き合うって言った！？\", \"hint\": \"榎本の勘に、京は何をするつもりがない？\"}", "{\"reading\": \"くどく\", \"display\": \"口説く\", \"scene\": \"2\", \"trigger\": \"くどくど\", \"kind\": \"同音\", \"line\": \"榎本「くどくどうるさいですね」\", \"reaction\": \"くどく……口説く！？\", \"hint\": \"京の小言を、榎本はどう言い表した？\"}", "{\"reading\": \"かたおもい\", \"display\": \"片想い\", \"scene\": \"2\", \"trigger\": \"型、重い\", \"kind\": \"同音\", \"line\": \"榎本「この支給品のこの型、重いんですよね」\", \"reaction\": \"型、重い……片想い！？　どっちが！？\", \"hint\": \"支給品が重いと文句を言う榎本の台詞\"}", "{\"reading\": \"しっと\", \"display\": \"嫉妬\", \"scene\": \"2\", \"trigger\": \"しっ……と\", \"kind\": \"同音\", \"line\": \"榎本「しっ……と、静かに」\", \"reaction\": \"今の、「嫉妬」に聞こえたのは俺だけ？\", \"hint\": \"榎本が「静かに」と言う直前の一言\"}", "{\"reading\": \"すき\", \"display\": \"好き\", \"scene\": \"2\", \"trigger\": \"気を抜くな\", \"kind\": \"縦読み\", \"line\": \"榎本「すぐそこですね」／京「気を抜くな！」\", \"reaction\": \"す、き……！？　縦読みで告白するな！\", \"hint\": \"変異体に近づいたときの2人の台詞を縦に読む\"}", "{\"reading\": \"ねつれつ\", \"display\": \"熱烈\", \"scene\": \"3\", \"trigger\": \"熱烈\", \"kind\": \"そのまま\", \"line\": \"京「来た！熱烈な歓迎ではないか！」\", \"reaction\": \"熱烈……！　戦闘中にのろけるな！\", \"hint\": \"変異体の登場を、京はどんな歓迎だと言った？\"}", "{\"reading\": \"あいしょう\", \"display\": \"相性\", \"scene\": \"3\", \"trigger\": \"相性\", \"kind\": \"そのまま\", \"line\": \"榎本「相性最悪だな、この床」\", \"reaction\": \"相性最悪……って、逆に意識してるやつだ！\", \"hint\": \"粘液で滑る床と榎本の○○は最悪\"}", "{\"reading\": \"こくはく\", \"display\": \"告白\", \"scene\": \"3\", \"trigger\": \"くッ\", \"kind\": \"縦読み\", \"line\": \"こっちだ／くそっ／走れ／くッ\", \"reaction\": \"今、告白って言った！？　言ったよな！？\", \"hint\": \"追い込む場面の4つの台詞の頭文字\"}", "{\"reading\": \"いとしい\", \"display\": \"愛しい\", \"scene\": \"4\", \"trigger\": \"糸、しい\", \"kind\": \"同音\", \"line\": \"京「糸、しいて言うなら細いほうか」\", \"reaction\": \"糸、しい……愛しい！？　縫いながら言う！？\", \"hint\": \"縫合のとき、京が「糸」のあとに続けた言葉\"}", "{\"reading\": \"けっこん\", \"display\": \"結婚\", \"scene\": \"5\", \"trigger\": \"血痕\", \"kind\": \"同音\", \"line\": \"京「現場の血痕は全て回収した」\", \"reaction\": \"血痕……結婚！？　何を報告してるんだ！\", \"hint\": \"帰局後の報告で、京が現場から回収したもの\"}", "{\"reading\": \"ふうふ\", \"display\": \"夫婦\", \"scene\": \"5\", \"trigger\": \"ふざけるな\", \"kind\": \"縦読み\", \"line\": \"負傷者は／腕一本／ふざけるな\", \"reaction\": \"ふ、う、ふ……夫婦！？　もう夫婦なのか！？\", \"hint\": \"負傷の報告をめぐる3つの台詞の頭文字\"}"]
 *
 * @param startCommonEvent
 * @text 開始コモンイベント
 * @desc ニューゲーム時に自動で呼び出すコモンイベントの番号。0で無効。
 * @type common_event
 * @default 1
 *
 * @param sceneNames
 * @text シーン名
 * @desc 単語集に表示するシーン名。1行目がシーン1。
 * @type string[]
 * @default ["出勤・ブリーフィング","痕跡探し","戦闘","治療","帰局・解散"]
 *
 * @param placeholder
 * @text 入力欄の案内文
 * @type string
 * @default ひらがなで入力
 *
 * @param hitSe
 * @text 発見時のSE
 * @desc 空欄ならシステムの「回復」SEを鳴らします。
 * @type file
 * @dir audio/se/
 * @default
 *
 * @param levels
 * @text 確信度の段階
 * @desc 「必要な発見数:名前」をカンマ区切り。少ない順に。
 * @type string
 * @default 0:疑惑,4:怪しい,9:黒,14:確信
 *
 * @param secondRunHint
 * @text 2周目の声かけ
 * @desc クリア後のプレイで、見逃しそうな単語があると声かけを出します。
 * @type boolean
 * @default true
 *
 * @param bookCommandName
 * @text タイトルの単語集コマンド名
 * @type string
 * @default 単語集
 *
 * @command HuntStart
 * @text ワード探し開始
 * @desc 入力欄を表示し、指定シーンの単語を探せる状態にします。
 * @arg scene
 * @text シーン番号
 * @type number
 * @min 1
 * @default 1
 *
 * @command HuntEnd
 * @text ワード探し終了
 * @desc 入力欄を隠します。
 *
 * @command GameClear
 * @text ゲームクリア
 * @desc クリア済みにして単語集を開き、閉じるとタイトルへ戻ります。
 *
 * @command OpenBook
 * @text 単語集を開く
 *
 * @help RED_LoveWordHunt.js
 *
 * ■ 遊び方
 * 「ワード探し開始」の間、画面の一番上に
 * 入力欄が出ます。会話に隠れた恋愛ワードを、ひらがなで打ち込むと判定します。
 * カタカナや、単語集の表記（漢字）で打っても正解になります。
 * 入力欄が空のままEnter、または「▶」ボタンで会話が進みます。
 *
 * ■ 単語の出現
 * 各単語は「きっかけ文字列」を含む台詞が表示された時点から、
 * そのシーンが終わるまで入力できます（先回りで当てることはできません）。
 * 台詞を書き換えた場合は、プラグインパラメータのきっかけ文字列も直してください。
 *
 * ■ 確信度
 * このプレイで見つけた数に応じて「疑惑→怪しい→黒→確信」と上がります。
 * イベントの条件分岐（スクリプト）で RED_LoveWordHunt.level() を使うと
 * 段階（0〜3）で分岐できます。RED_LoveWordHunt.isFoundRun("くどく") で
 * 「このプレイでその単語を見つけたか」も判定できます。
 *
 * ■ 会話ログ
 * 入力欄の「ログ」ボタンで、今のシーンの台詞を読み返せます。
 * 単語の強調はしません。開いている間は会話が進みません。
 *
 * ■ 2周目の声かけ
 * 一度クリアしたあとのプレイでは、シーンの始めに単語の数を知らせ、
 * 単語が出た台詞を見逃したまま進むと「このシーン、あと○個」と声をかけます。
 *
 * ■ 単語集
 * 見つけた単語はプレイをまたいで保存されます（config に保存）。
 * 一度クリアすると、タイトルに「単語集」コマンドが出ます。
 *
 * ■ レイアウト
 * 入力欄は画面の一番上に出ます。文章の表示は「ウィンドウ位置：下」、
 * 立ち絵はピクチャ（y=64 以降）に置く想定です。
 */
/*~struct~LoveWord:
 * @param reading
 * @text 答え（ひらがな）
 * @type string
 *
 * @param display
 * @text 表記
 * @desc 単語集での表記。これで入力しても正解になります。
 * @type string
 *
 * @param scene
 * @text シーン番号
 * @type number
 * @min 1
 * @default 1
 *
 * @param trigger
 * @text きっかけ文字列
 * @desc この文字列を含む台詞が出たら入力可能になります。
 * @type string
 *
 * @param kind
 * @text 隠し方
 * @type select
 * @option そのまま
 * @option 同音
 * @option 縦読み
 * @default そのまま
 *
 * @param line
 * @text 単語集の台詞
 * @type multiline_string
 *
 * @param reaction
 * @text 発見時の心の声
 * @desc 見つけた瞬間にポップアップする主人公のツッコミ。
 * @type string
 *
 * @param hint
 * @text 単語集のヒント
 * @desc 見つけていない単語に表示するヒント。
 * @type string
 */

(() => {
    "use strict";
    const PLUGIN_NAME = "RED_LoveWordHunt";
    const params = PluginManager.parameters(PLUGIN_NAME);

    const parseList = (raw) => {
        try {
            return JSON.parse(raw || "[]");
        } catch (e) {
            return [];
        }
    };

    const DEFAULT_WORDS_RAW = "[\"{\\\"reading\\\": \\\"ときめき\\\", \\\"display\\\": \\\"ときめき\\\", \\\"scene\\\": \\\"1\\\", \\\"trigger\\\": \\\"時、めき\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"京「資料は読んだ。発現した時、めきめき伸びたそうだな」\\\", \\\"reaction\\\": \\\"ときめき……！？　京さん、今ときめいたって言った！？\\\", \\\"hint\\\": \\\"京が新人の資料を褒めた台詞。「時」のあとに注目\\\"}\", \"{\\\"reading\\\": \\\"みれん\\\", \\\"display\\\": \\\"未練\\\", \\\"scene\\\": \\\"1\\\", \\\"trigger\\\": \\\"見れん\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"京「出ていないものは見れん」\\\", \\\"reaction\\\": \\\"未練……やっぱり榎本さんに未練が！？\\\", \\\"hint\\\": \\\"報告書が出ていないとき、京は何と言った？\\\"}\", \"{\\\"reading\\\": \\\"こい\\\", \\\"display\\\": \\\"恋\\\", \\\"scene\\\": \\\"1\\\", \\\"trigger\\\": \\\"濃い\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"榎本「朝から濃い説教を、どうも」\\\", \\\"reaction\\\": \\\"濃い……恋……！　朝から恋の説教！？\\\", \\\"hint\\\": \\\"朝の説教の「味の濃さ」を榎本が皮肉った\\\"}\", \"{\\\"reading\\\": \\\"いちず\\\", \\\"display\\\": \\\"一途\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"位置図\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"京「現場の位置図を出せ」\\\", \\\"reaction\\\": \\\"位置図……一途！　京さん、一途なんだ……\\\", \\\"hint\\\": \\\"現場で京が最初に「出せ」と言ったもの\\\"}\", \"{\\\"reading\\\": \\\"ほんめい\\\", \\\"display\\\": \\\"本命\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"本命\\\", \\\"kind\\\": \\\"そのまま\\\", \\\"line\\\": \\\"榎本「潜伏先の本命は地下二階ですね」\\\", \\\"reaction\\\": \\\"本命！？　榎本さんの本命って……\\\", \\\"hint\\\": \\\"変異体の潜伏先、一番の候補は？\\\"}\", \"{\\\"reading\\\": \\\"じらす\\\", \\\"display\\\": \\\"焦らす\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"焦らす\\\", \\\"kind\\\": \\\"そのまま\\\", \\\"line\\\": \\\"京「焦らすな。根拠を言え」\\\", \\\"reaction\\\": \\\"焦らすなって……そういう意味！？\\\", \\\"hint\\\": \\\"「根拠を言え」の直前、京の一言\\\"}\", \"{\\\"reading\\\": \\\"つきあう\\\", \\\"display\\\": \\\"付き合う\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"付き合う\\\", \\\"kind\\\": \\\"そのまま\\\", \\\"line\\\": \\\"京「お前の勘に付き合うつもりはない！」\\\", \\\"reaction\\\": \\\"今、付き合うって言った！？\\\", \\\"hint\\\": \\\"榎本の勘に、京は何をするつもりがない？\\\"}\", \"{\\\"reading\\\": \\\"くどく\\\", \\\"display\\\": \\\"口説く\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"くどくど\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"榎本「くどくどうるさいですね」\\\", \\\"reaction\\\": \\\"くどく……口説く！？\\\", \\\"hint\\\": \\\"京の小言を、榎本はどう言い表した？\\\"}\", \"{\\\"reading\\\": \\\"かたおもい\\\", \\\"display\\\": \\\"片想い\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"型、重い\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"榎本「この支給品のこの型、重いんですよね」\\\", \\\"reaction\\\": \\\"型、重い……片想い！？　どっちが！？\\\", \\\"hint\\\": \\\"支給品が重いと文句を言う榎本の台詞\\\"}\", \"{\\\"reading\\\": \\\"しっと\\\", \\\"display\\\": \\\"嫉妬\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"しっ……と\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"榎本「しっ……と、静かに」\\\", \\\"reaction\\\": \\\"今の、「嫉妬」に聞こえたのは俺だけ？\\\", \\\"hint\\\": \\\"榎本が「静かに」と言う直前の一言\\\"}\", \"{\\\"reading\\\": \\\"すき\\\", \\\"display\\\": \\\"好き\\\", \\\"scene\\\": \\\"2\\\", \\\"trigger\\\": \\\"気を抜くな\\\", \\\"kind\\\": \\\"縦読み\\\", \\\"line\\\": \\\"榎本「すぐそこですね」／京「気を抜くな！」\\\", \\\"reaction\\\": \\\"す、き……！？　縦読みで告白するな！\\\", \\\"hint\\\": \\\"変異体に近づいたときの2人の台詞を縦に読む\\\"}\", \"{\\\"reading\\\": \\\"ねつれつ\\\", \\\"display\\\": \\\"熱烈\\\", \\\"scene\\\": \\\"3\\\", \\\"trigger\\\": \\\"熱烈\\\", \\\"kind\\\": \\\"そのまま\\\", \\\"line\\\": \\\"京「来た！熱烈な歓迎ではないか！」\\\", \\\"reaction\\\": \\\"熱烈……！　戦闘中にのろけるな！\\\", \\\"hint\\\": \\\"変異体の登場を、京はどんな歓迎だと言った？\\\"}\", \"{\\\"reading\\\": \\\"あいしょう\\\", \\\"display\\\": \\\"相性\\\", \\\"scene\\\": \\\"3\\\", \\\"trigger\\\": \\\"相性\\\", \\\"kind\\\": \\\"そのまま\\\", \\\"line\\\": \\\"榎本「相性最悪だな、この床」\\\", \\\"reaction\\\": \\\"相性最悪……って、逆に意識してるやつだ！\\\", \\\"hint\\\": \\\"粘液で滑る床と榎本の○○は最悪\\\"}\", \"{\\\"reading\\\": \\\"こくはく\\\", \\\"display\\\": \\\"告白\\\", \\\"scene\\\": \\\"3\\\", \\\"trigger\\\": \\\"くッ\\\", \\\"kind\\\": \\\"縦読み\\\", \\\"line\\\": \\\"こっちだ／くそっ／走れ／くッ\\\", \\\"reaction\\\": \\\"今、告白って言った！？　言ったよな！？\\\", \\\"hint\\\": \\\"追い込む場面の4つの台詞の頭文字\\\"}\", \"{\\\"reading\\\": \\\"いとしい\\\", \\\"display\\\": \\\"愛しい\\\", \\\"scene\\\": \\\"4\\\", \\\"trigger\\\": \\\"糸、しい\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"京「糸、しいて言うなら細いほうか」\\\", \\\"reaction\\\": \\\"糸、しい……愛しい！？　縫いながら言う！？\\\", \\\"hint\\\": \\\"縫合のとき、京が「糸」のあとに続けた言葉\\\"}\", \"{\\\"reading\\\": \\\"けっこん\\\", \\\"display\\\": \\\"結婚\\\", \\\"scene\\\": \\\"5\\\", \\\"trigger\\\": \\\"血痕\\\", \\\"kind\\\": \\\"同音\\\", \\\"line\\\": \\\"京「現場の血痕は全て回収した」\\\", \\\"reaction\\\": \\\"血痕……結婚！？　何を報告してるんだ！\\\", \\\"hint\\\": \\\"帰局後の報告で、京が現場から回収したもの\\\"}\", \"{\\\"reading\\\": \\\"ふうふ\\\", \\\"display\\\": \\\"夫婦\\\", \\\"scene\\\": \\\"5\\\", \\\"trigger\\\": \\\"ふざけるな\\\", \\\"kind\\\": \\\"縦読み\\\", \\\"line\\\": \\\"負傷者は／腕一本／ふざけるな\\\", \\\"reaction\\\": \\\"ふ、う、ふ……夫婦！？　もう夫婦なのか！？\\\", \\\"hint\\\": \\\"負傷の報告をめぐる3つの台詞の頭文字\\\"}\"]";
    let wordList = parseList(params.words);
    if (!wordList.length) wordList = parseList(DEFAULT_WORDS_RAW);
    const WORDS = wordList.map((s, i) => {
        const w = typeof s === "string" ? JSON.parse(s) : s;
        return {
            id: i,
            reading: String(w.reading || ""),
            display: String(w.display || w.reading || ""),
            scene: Number(w.scene || 1),
            trigger: String(w.trigger || ""),
            kind: String(w.kind || "そのまま"),
            line: String(w.line || ""),
            reaction: String(w.reaction || ""),
            hint: String(w.hint || "")
        };
    });
    let SCENE_NAMES = parseList(params.sceneNames).map(String);
    if (!SCENE_NAMES.length) {
        SCENE_NAMES = ["出勤・ブリーフィング", "痕跡探し", "戦闘", "治療", "帰局・解散"];
    }
    const START_CE = Number(params.startCommonEvent === undefined ? 1 : params.startCommonEvent);
    const PLACEHOLDER = String(params.placeholder || "ひらがなで入力");
    const HIT_SE = String(params.hitSe || "");
    const BOOK_NAME = String(params.bookCommandName || "単語集");
    const SECOND_RUN_HINT = params.secondRunHint !== "false";
    const LEVELS = String(params.levels || "0:疑惑,4:怪しい,9:黒,14:確信")
        .split(",")
        .map((t) => {
            const [n, name] = t.split(":");
            return { min: Number(n) || 0, name: String(name || "").trim() };
        })
        .sort((a, b) => a.min - b.min);

    //-------------------------------------------------------------------------
    // 文字の正規化（カタカナ→ひらがな、全角半角、空白除去）
    //-------------------------------------------------------------------------
    const normalize = (text) => {
        let s = String(text || "");
        if (s.normalize) s = s.normalize("NFKC");
        s = s.replace(/[ァ-ヶ]/g, (c) =>
            String.fromCharCode(c.charCodeAt(0) - 0x60)
        );
        return s.replace(/[\s　]/g, "");
    };
    const stripMessage = (text) =>
        String(text || "").replace(/\n/g, "").replace(/[\s　]/g, "");

    //-------------------------------------------------------------------------
    // 保存（プレイをまたぐ発見記録は ConfigManager に）
    //-------------------------------------------------------------------------
    ConfigManager.lwFound = [];
    ConfigManager.lwCleared = false;

    const _makeData = ConfigManager.makeData;
    ConfigManager.makeData = function() {
        const config = _makeData.call(this);
        config.lwFound = this.lwFound.slice();
        config.lwCleared = this.lwCleared;
        return config;
    };
    const _applyData = ConfigManager.applyData;
    ConfigManager.applyData = function(config) {
        _applyData.call(this, config);
        this.lwFound = Array.isArray(config.lwFound) ? config.lwFound.slice() : [];
        this.lwCleared = !!config.lwCleared;
    };

    const LW = {
        state() {
            const sys = $gameSystem;
            if (!sys._lw) {
                sys._lw = { hunting: false, scene: 0, active: [], run: [], last: [], log: [] };
            }
            return sys._lw;
        },
        isFoundEver(word) {
            return ConfigManager.lwFound.includes(word.reading);
        },
        foundCount() {
            return WORDS.filter((w) => this.isFoundEver(w)).length;
        },
        start(scene) {
            const st = this.state();
            st.hunting = true;
            st.scene = scene;
            st.active = [];
            st.last = [];
            st.log = [];
            if (this.isSecondRun()) {
                const total = WORDS.filter((w) => w.scene === scene).length;
                if (total > 0) {
                    Overlay.popup(`このシーンの恋愛ワードは${total}個`, "hint");
                }
            }
        },
        isSecondRun() {
            return SECOND_RUN_HINT && ConfigManager.lwCleared;
        },
        remainInScene() {
            const st = this.state();
            return WORDS.filter(
                (w) => w.scene === st.scene && !st.run.includes(w.id)
            ).length;
        },
        end() {
            const st = this.state();
            st.hunting = false;
            st.active = [];
            st.log = [];
            Overlay.closeLog();
            Overlay.hide();
        },
        onMessage(allText, speaker) {
            if (!$gameSystem) return;
            const st = this.state();
            if (!st.hunting) return;
            if (!st.log) st.log = [];
            st.log.push({
                speaker: this.plain(speaker || ""),
                text: this.plain(allText)
            });
            const text = stripMessage(allText);
            // 2周目：直前の台詞に出た単語を見逃したまま次へ進んだら声かけ
            if (this.isSecondRun()) {
                const missed = (st.last || []).filter((id) => !st.run.includes(id));
                if (missed.length > 0) {
                    Overlay.popup(
                        `見逃したかも？\nこのシーン、あと${this.remainInScene()}個`,
                        "hint"
                    );
                }
            }
            st.last = [];
            for (const w of WORDS) {
                if (w.scene !== st.scene || st.active.includes(w.id)) continue;
                const trig = stripMessage(w.trigger);
                if (trig && text.includes(trig)) {
                    st.active.push(w.id);
                    st.last.push(w.id);
                }
            }
        },
        judge(input, fromEnter) {
            const st = this.state();
            const value = normalize(input);
            if (!value) return "empty";
            for (const id of st.active) {
                const w = WORDS[id];
                const keys = [normalize(w.reading), normalize(w.display)].filter(
                    (k) => k
                );
                if (keys.some((k) => value.includes(k))) {
                    if (st.run.includes(w.id)) {
                        Overlay.popup("それはもう見つけた！", false);
                        return "dup";
                    }
                    const before = this.level();
                    st.run.push(w.id);
                    const after = this.level();
                    if (!this.isFoundEver(w)) {
                        ConfigManager.lwFound.push(w.reading);
                        ConfigManager.save();
                    }
                    this.playHit();
                    const label =
                        w.display && w.display !== w.reading
                            ? `${w.display}（${w.reading}）`
                            : w.reading;
                    let msg = `♥ 発見！ ${label}`;
                    if (w.reaction) msg += `\n${w.reaction}`;
                    if (after > before) msg += `\n確信度アップ！ → ${this.levelName(after)}`;
                    Overlay.popup(msg, true, after > before);
                    if ($gameScreen) $gameScreen.startFlash([255, 110, 170, 140], 24);
                    return "hit";
                }
            }
            if (fromEnter) {
                SoundManager.playBuzzer();
                Overlay.popup("……気のせい？", false);
                return "miss";
            }
            return "none";
        },
        playHit() {
            if (HIT_SE) {
                AudioManager.playSe({ name: HIT_SE, volume: 90, pitch: 100, pan: 0 });
            } else {
                SoundManager.playRecovery();
            }
        },
        runCount() {
            return $gameSystem ? this.state().run.length : 0;
        },
        level(count) {
            const n = count === undefined ? this.runCount() : count;
            let lv = 0;
            LEVELS.forEach((l, i) => {
                if (n >= l.min) lv = i;
            });
            return lv;
        },
        levelName(lv) {
            return (LEVELS[lv === undefined ? this.level() : lv] || {}).name || "";
        },
        levelRate() {
            const n = this.runCount();
            const lv = this.level(n);
            const cur = LEVELS[lv].min;
            const next = LEVELS[lv + 1] ? LEVELS[lv + 1].min : WORDS.length;
            if (!LEVELS[lv + 1]) return 1;
            return (lv + (n - cur) / Math.max(1, next - cur)) / (LEVELS.length - 1);
        },
        isFoundRun(reading) {
            const st = this.state();
            return st.run.some((id) => WORDS[id].reading === reading);
        },
        plain(text) {
            return String(text || "")
                .replace(/\\N\[(\d+)\]/gi, (_, n) => {
                    const a = $gameActors && $gameActors.actor(Number(n));
                    return a ? a.name() : "";
                })
                .replace(/\\[A-Z]+\[[^\]]*\]/gi, "")
                .replace(/\\[{}.|!><^$]/g, "");
        },
        sceneName(scene) {
            return SCENE_NAMES[scene - 1] || `シーン${scene}`;
        }
    };
    window.RED_LoveWordHunt = LW;

    //-------------------------------------------------------------------------
    // 入力欄（HTML）。スマホのキーボード（フリック入力）を使うため DOM で作る
    //-------------------------------------------------------------------------
    const Overlay = {
        root: null,
        input: null,
        counter: null,
        pop: null,
        popTimer: 0,
        advanceRequested: false,

        create() {
            if (this.root) return;
            const root = document.createElement("div");
            root.id = "lwHuntBar";
            Object.assign(root.style, {
                position: "absolute",
                display: "none",
                zIndex: "20",
                boxSizing: "border-box",
                alignItems: "center",
                gap: "6px",
                padding: "4px 6px",
                background: "rgba(20,0,10,0.72)",
                border: "1px solid rgba(255,120,160,0.8)",
                borderRadius: "8px",
                fontFamily: "rmmz-mainfont, sans-serif",
                color: "#fff"
            });

            const counter = document.createElement("div");
            Object.assign(counter.style, {
                display: "flex",
                flexDirection: "column",
                gap: "2px",
                whiteSpace: "nowrap",
                fontSize: "11px",
                lineHeight: "1.1",
                color: "#ffb3c8"
            });
            const lvText = document.createElement("span");
            const gauge = document.createElement("div");
            Object.assign(gauge.style, {
                width: "64px",
                height: "6px",
                borderRadius: "3px",
                background: "rgba(255,255,255,0.2)",
                overflow: "hidden"
            });
            const fill = document.createElement("div");
            Object.assign(fill.style, {
                height: "100%",
                width: "0%",
                background: "linear-gradient(90deg,#ff9ab8,#ff3d7f)",
                transition: "width 0.5s"
            });
            gauge.appendChild(fill);
            const cnt = document.createElement("span");
            counter.appendChild(lvText);
            counter.appendChild(gauge);
            counter.appendChild(cnt);
            this.lvText = lvText;
            this.fill = fill;
            this.cnt = cnt;

            const input = document.createElement("input");
            input.type = "text";
            input.placeholder = PLACEHOLDER;
            input.setAttribute("autocomplete", "off");
            input.setAttribute("autocorrect", "off");
            input.setAttribute("autocapitalize", "off");
            input.setAttribute("spellcheck", "false");
            input.setAttribute("enterkeyhint", "done");
            Object.assign(input.style, {
                flex: "1",
                minWidth: "0",
                fontSize: "16px", // iOS が勝手に拡大しない最小サイズ
                padding: "6px 8px",
                border: "none",
                borderRadius: "6px",
                outline: "none",
                background: "#fff",
                color: "#222"
            });

            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = "▶";
            Object.assign(btn.style, {
                fontSize: "16px",
                padding: "6px 12px",
                border: "none",
                borderRadius: "6px",
                background: "#ff7aa2",
                color: "#fff"
            });
            // 入力欄のフォーカス（＝キーボード）を外さずに会話を進める
            const advance = (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.advanceRequested = true;
            };
            btn.addEventListener("pointerdown", advance);
            btn.addEventListener("mousedown", (e) => e.preventDefault());
            btn.addEventListener("touchstart", (e) => e.preventDefault(), {
                passive: false
            });

            input.addEventListener("keydown", (e) => {
                // ツクール本体のキー処理（Backspace 無効化など）に渡さない
                e.stopPropagation();
                if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) {
                    e.preventDefault();
                    if (input.value === "") {
                        this.advanceRequested = true;
                    } else {
                        LW.judge(input.value, true);
                        input.value = "";
                    }
                }
            });
            input.addEventListener("keyup", (e) => e.stopPropagation());
            const tryAuto = () => {
                const r = LW.judge(input.value, false);
                if (r === "hit" || r === "dup") input.value = "";
            };
            input.addEventListener("input", (e) => {
                if (!e.isComposing) tryAuto();
            });
            input.addEventListener("compositionend", () => {
                setTimeout(tryAuto, 0);
            });

            // ツクール本体のタッチ処理（決定・preventDefault）に渡さない
            for (const type of [
                "mousedown",
                "mouseup",
                "mousemove",
                "touchstart",
                "touchmove",
                "touchend",
                "touchcancel",
                "wheel",
                "pointerdown",
                "pointerup"
            ]) {
                root.addEventListener(type, (e) => e.stopPropagation(), {
                    passive: true
                });
            }

            const logBtn = document.createElement("button");
            logBtn.type = "button";
            logBtn.textContent = "ログ";
            Object.assign(logBtn.style, {
                fontSize: "13px",
                padding: "6px 8px",
                border: "1px solid #ff9ab8",
                borderRadius: "6px",
                background: "transparent",
                color: "#ffd0de",
                whiteSpace: "nowrap"
            });
            logBtn.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.openLog();
            });

            root.appendChild(counter);
            root.appendChild(input);
            root.appendChild(logBtn);
            root.appendChild(btn);

            const pop = document.createElement("div");
            Object.assign(pop.style, {
                position: "absolute",
                display: "none",
                zIndex: "21",
                pointerEvents: "none",
                padding: "6px 14px",
                borderRadius: "16px",
                fontFamily: "rmmz-mainfont, sans-serif",
                fontSize: "16px",
                lineHeight: "1.45",
                textAlign: "center",
                whiteSpace: "pre-line",
                maxWidth: "88vw",
                transform: "translateX(-50%)",
                transition: "opacity 0.4s"
            });

            document.body.appendChild(root);
            document.body.appendChild(pop);
            this.root = root;
            this.input = input;
            this.counter = counter;
            this.pop = pop;
        },

        layout() {
            const canvas = Graphics._canvas;
            if (!canvas || !this.root) return null;
            const rect = canvas.getBoundingClientRect();
            const scale = rect.width / Graphics.width;
            // 画面の一番上に置く（メッセージは下、立ち絵の顔の上）
            const top = 8;
            const margin = 12;
            Object.assign(this.root.style, {
                left: `${rect.left + window.scrollX + margin * scale}px`,
                top: `${rect.top + window.scrollY + top * scale}px`,
                width: `${(Graphics.width - margin * 2) * scale}px`
            });
            return { rect, scale, top };
        },

        show() {
            this.create();
            if (this.root.style.display === "none") {
                this.root.style.display = "flex";
            }
            const st = LW.state();
            const total = WORDS.filter((w) => w.scene === st.scene).length;
            const found = st.run.filter((id) => WORDS[id].scene === st.scene).length;
            this.lvText.textContent = `確信度：${LW.levelName()}`;
            this.fill.style.width = `${Math.round(LW.levelRate() * 100)}%`;
            this.cnt.textContent = `♥ ${found}/${total}`;
            this.layout();
            this.updatePopup();
        },

        hide() {
            if (!this.root) return;
            this.root.style.display = "none";
            this.pop.style.display = "none";
            this.closeLog();
            this.advanceRequested = false;
            if (document.activeElement === this.input) this.input.blur();
        },

        popup(text, good, big) {
            this.create();
            const l = this.layout();
            Object.assign(this.pop.style, {
                display: "block",
                opacity: "1",
                background:
                    good === "hint"
                        ? "rgba(110,70,170,0.93)"
                        : good
                        ? "rgba(255,90,140,0.95)"
                        : "rgba(60,60,70,0.9)",
                color: "#fff"
            });
            this.pop.textContent = text;
            if (l) {
                this.pop.style.left = `${l.rect.left + window.scrollX + l.rect.width / 2}px`;
                this.pop.style.top = `${l.rect.top + window.scrollY + (l.top + 64) * l.scale}px`;
            }
            this.pop.style.fontSize = big ? "18px" : "16px";
            this.popTimer = text.includes("\n") ? 170 : 100;
        },

        updatePopup() {
            if (this.popTimer > 0) {
                this.popTimer--;
                if (this.popTimer === 25) this.pop.style.opacity = "0";
                if (this.popTimer === 0) this.pop.style.display = "none";
            }
        },

        logPanel: null,
        logOpen: false,

        createLog() {
            if (this.logPanel) return;
            const panel = document.createElement("div");
            Object.assign(panel.style, {
                position: "absolute",
                display: "none",
                zIndex: "30",
                boxSizing: "border-box",
                flexDirection: "column",
                background: "rgba(10,5,15,0.94)",
                border: "1px solid rgba(255,120,160,0.8)",
                borderRadius: "8px",
                fontFamily: "rmmz-mainfont, sans-serif",
                color: "#fff"
            });
            const head = document.createElement("div");
            Object.assign(head.style, {
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 12px",
                borderBottom: "1px solid rgba(255,120,160,0.5)",
                fontSize: "15px",
                color: "#ffb3c8"
            });
            const title = document.createElement("span");
            const close = document.createElement("button");
            close.type = "button";
            close.textContent = "閉じる";
            Object.assign(close.style, {
                fontSize: "15px",
                padding: "6px 14px",
                border: "none",
                borderRadius: "6px",
                background: "#ff7aa2",
                color: "#fff"
            });
            close.addEventListener("click", (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.closeLog();
            });
            head.appendChild(title);
            head.appendChild(close);
            const list = document.createElement("div");
            Object.assign(list.style, {
                flex: "1",
                overflowY: "auto",
                WebkitOverflowScrolling: "touch",
                padding: "8px 14px 16px",
                fontSize: "15px",
                lineHeight: "1.6"
            });
            panel.appendChild(head);
            panel.appendChild(list);
            for (const type of [
                "mousedown", "mouseup", "mousemove", "touchstart", "touchmove",
                "touchend", "touchcancel", "wheel", "pointerdown", "pointerup",
                "keydown", "keyup"
            ]) {
                panel.addEventListener(type, (e) => e.stopPropagation(), { passive: true });
            }
            document.body.appendChild(panel);
            this.logPanel = panel;
            this.logTitle = title;
            this.logList = list;
        },

        openLog() {
            this.createLog();
            if (document.activeElement === this.input) this.input.blur();
            const st = LW.state();
            this.logTitle.textContent = `会話ログ　シーン${st.scene}「${LW.sceneName(st.scene)}」`;
            this.logList.innerHTML = "";
            for (const entry of st.log || []) {
                const row = document.createElement("div");
                row.style.margin = "0 0 10px";
                if (entry.speaker) {
                    const name = document.createElement("div");
                    name.textContent = entry.speaker;
                    Object.assign(name.style, { color: "#ffb3c8", fontSize: "13px" });
                    row.appendChild(name);
                }
                const body = document.createElement("div");
                body.textContent = entry.text.replace(/\n/g, "");
                if (!entry.speaker) body.style.color = "#c9c3d6";
                row.appendChild(body);
                this.logList.appendChild(row);
            }
            const canvas = Graphics._canvas;
            if (canvas) {
                const rect = canvas.getBoundingClientRect();
                Object.assign(this.logPanel.style, {
                    left: `${rect.left + window.scrollX + rect.width * 0.03}px`,
                    top: `${rect.top + window.scrollY + rect.height * 0.04}px`,
                    width: `${rect.width * 0.94}px`,
                    height: `${rect.height * 0.92}px`
                });
            }
            this.logPanel.style.display = "flex";
            this.logOpen = true;
            this.logList.scrollTop = this.logList.scrollHeight;
        },

        closeLog() {
            if (!this.logPanel) return;
            this.logPanel.style.display = "none";
            this.logOpen = false;
            this.advanceRequested = false;
        },

        consumeAdvance() {
            if (this.advanceRequested) {
                this.advanceRequested = false;
                return true;
            }
            return false;
        }
    };

    //-------------------------------------------------------------------------
    // マップ画面での表示切り替え
    //-------------------------------------------------------------------------
    const _Scene_Map_update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _Scene_Map_update.call(this);
        if ($gameSystem && LW.state().hunting && this.isActive()) {
            Overlay.show();
        } else {
            Overlay.hide();
        }
    };

    const _Scene_Map_terminate = Scene_Map.prototype.terminate;
    Scene_Map.prototype.terminate = function() {
        _Scene_Map_terminate.call(this);
        Overlay.hide();
    };

    // 台詞が表示されたら、その台詞に含まれる単語を入力可能にする
    const _Window_Message_startMessage = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        _Window_Message_startMessage.call(this);
        LW.onMessage($gameMessage.allText(), $gameMessage.speakerName());
    };

    // ▶ボタン／空欄Enterで会話を進める
    const _Window_Message_isTriggered = Window_Message.prototype.isTriggered;
    Window_Message.prototype.isTriggered = function() {
        if (Overlay.logOpen) return false;
        return _Window_Message_isTriggered.call(this) || Overlay.consumeAdvance();
    };

    // ニューゲームで本編のコモンイベントを自動開始
    const _setupNewGame = DataManager.setupNewGame;
    DataManager.setupNewGame = function() {
        _setupNewGame.call(this);
        if (START_CE > 0) $gameTemp.reserveCommonEvent(START_CE);
    };

    //-------------------------------------------------------------------------
    // プラグインコマンド
    //-------------------------------------------------------------------------
    PluginManager.registerCommand(PLUGIN_NAME, "HuntStart", (args) => {
        LW.start(Number(args.scene || 1));
    });
    PluginManager.registerCommand(PLUGIN_NAME, "HuntEnd", () => {
        LW.end();
    });
    PluginManager.registerCommand(PLUGIN_NAME, "GameClear", () => {
        LW.end();
        ConfigManager.lwCleared = true;
        ConfigManager.save();
        Scene_LoveWordBook.fromClear = true;
        Scene_LoveWordBook.runFound = LW.state().run.length;
        AudioManager.fadeOutBgm(1);
        SceneManager.goto(Scene_LoveWordBook);
    });
    PluginManager.registerCommand(PLUGIN_NAME, "OpenBook", () => {
        Scene_LoveWordBook.fromClear = false;
        SceneManager.push(Scene_LoveWordBook);
    });

    //-------------------------------------------------------------------------
    // タイトルに「単語集」
    //-------------------------------------------------------------------------
    const _makeCommandList = Window_TitleCommand.prototype.makeCommandList;
    Window_TitleCommand.prototype.makeCommandList = function() {
        _makeCommandList.call(this);
        if (ConfigManager.lwCleared) {
            const idx = this._list.findIndex((c) => c.symbol === "options");
            const cmd = { name: BOOK_NAME, symbol: "loveWordBook", enabled: true, ext: null };
            if (idx >= 0) this._list.splice(idx, 0, cmd);
            else this._list.push(cmd);
        }
    };

    const _Scene_Title_createCommandWindow = Scene_Title.prototype.createCommandWindow;
    Scene_Title.prototype.createCommandWindow = function() {
        _Scene_Title_createCommandWindow.call(this);
        this._commandWindow.setHandler("loveWordBook", () => {
            this._commandWindow.close();
            Scene_LoveWordBook.fromClear = false;
            SceneManager.push(Scene_LoveWordBook);
        });
    };

    const _Scene_Title_commandWindowRect = Scene_Title.prototype.commandWindowRect;
    Scene_Title.prototype.commandWindowRect = function() {
        const rect = _Scene_Title_commandWindowRect.call(this);
        if (ConfigManager.lwCleared) {
            const h = this.calcWindowHeight(4, true);
            rect.y -= h - rect.height;
            rect.height = h;
        }
        return rect;
    };

    //-------------------------------------------------------------------------
    // 単語集画面
    //-------------------------------------------------------------------------
    class Window_LoveWordList extends Window_Selectable {
        maxItems() {
            return WORDS.length;
        }
        drawItem(index) {
            const w = WORDS[index];
            const rect = this.itemLineRect(index);
            const found = LW.isFoundEver(w);
            this.resetTextColor();
            this.changeTextColor(ColorManager.systemColor());
            this.drawText(`S${w.scene}`, rect.x, rect.y, 48);
            this.resetTextColor();
            this.changePaintOpacity(found);
            const label = found
                ? w.display && w.display !== w.reading
                    ? `${w.display}（${w.reading}）`
                    : w.reading
                : "？".repeat(w.reading.length);
            this.drawText(label, rect.x + 56, rect.y, rect.width - 56 - 120);
            this.changePaintOpacity(true);
            this.changeTextColor(ColorManager.textColor(found ? 27 : 8));
            this.drawText(w.kind, rect.x, rect.y, rect.width, "right");
            this.resetTextColor();
        }
        updateHelp() {
            const w = WORDS[this.index()];
            if (!w || !this._helpWindow) return;
            const where = `シーン${w.scene}「${LW.sceneName(w.scene)}」`;
            if (LW.isFoundEver(w)) {
                this._helpWindow.setText(`${where}　${w.kind}\n${w.line}`);
            } else {
                const info = `${where}　${w.reading.length}文字・${w.kind}`;
                const hint = w.hint ? `ヒント：${w.hint}` : "まだ見つけていない単語";
                this._helpWindow.setText(`${info}\n\\C[2]${hint}\\C[0]`);
            }
        }
    }

    class Scene_LoveWordBook extends Scene_MenuBase {
        create() {
            super.create();
            this.createHeaderWindow();
            this.createDetailWindow();
            this.createListWindow();
        }
        headerRect() {
            return new Rectangle(0, this.mainAreaTop(), Graphics.boxWidth, this.calcWindowHeight(1, false));
        }
        detailRect() {
            const h = this.calcWindowHeight(2, false);
            return new Rectangle(0, this.mainAreaBottom() - h, Graphics.boxWidth, h);
        }
        listRect() {
            const top = this.headerRect().y + this.headerRect().height;
            const h = this.detailRect().y - top;
            return new Rectangle(0, top, Graphics.boxWidth, h);
        }
        createHeaderWindow() {
            this._headerWindow = new Window_Help(this.headerRect());
            const total = WORDS.length;
            let text = `恋愛ワード集　発見 ${LW.foundCount()}/${total}`;
            if (Scene_LoveWordBook.fromClear) {
                text = `クリア！ 今回 ${Scene_LoveWordBook.runFound}/${total}（確信度：${LW.levelName(LW.level(Scene_LoveWordBook.runFound))}）・累計 ${LW.foundCount()}/${total}`;
            }
            this._headerWindow.setText(text);
            this.addWindow(this._headerWindow);
        }
        createDetailWindow() {
            this._detailWindow = new Window_Help(this.detailRect());
            this.addWindow(this._detailWindow);
        }
        createListWindow() {
            this._listWindow = new Window_LoveWordList(this.listRect());
            this._listWindow.setHelpWindow(this._detailWindow);
            this._listWindow.setHandler("cancel", this.onCancel.bind(this));
            this._listWindow.refresh();
            this._listWindow.select(0);
            this._listWindow.activate();
            this.addWindow(this._listWindow);
        }
        onCancel() {
            if (Scene_LoveWordBook.fromClear) {
                Scene_LoveWordBook.fromClear = false;
                SceneManager.goto(Scene_Title);
            } else {
                this.popScene();
            }
        }
    }
    Scene_LoveWordBook.fromClear = false;
    Scene_LoveWordBook.runFound = 0;
    window.Scene_LoveWordBook = Scene_LoveWordBook;
})();
