import copy0 from './locale/ja.mjs';
import copy1 from './locale/ko.mjs';
import copy2 from './locale/zh-CN.mjs';
import copy3 from './locale/zh-TW.mjs';
import copy4 from './locale/es.mjs';
import copy5 from './locale/pt-BR.mjs';
import copy6 from './locale/id.mjs';
import copy7 from './locale/th.mjs';
import copy8 from './locale/vi.mjs';
import copy9 from './locale/fil.mjs';
import './features/mode-dialog.mjs';
import './spotlight.mjs';
import { extraPageCopy } from './extra-page-copy.mjs';
import { featureCopy } from './features/copy.mjs';
import { languages } from './languages.mjs?v=early-access';

const language = document.querySelector('#site-language');
const languageLabel = document.querySelector('#site-language-label');
const languageCode = document.querySelector('#site-language-code');
const languageButtons = language.querySelectorAll('[data-language]');
const languageCodes = { 'zh-CN': 'ZH-CN', 'zh-TW': 'ZH-TW', 'pt-BR': 'PT-BR' };
const playerLabel = document.querySelector('#site-player-label');
const music = document.querySelector('#site-music');
const toggle = document.querySelector('#site-music-toggle');
const icon = document.querySelector('#site-music-icon');
const volume = document.querySelector('#site-volume');
const volumeLabel = document.querySelector('#site-volume-label');
const volumeLabels = {
  en: 'Music volume', ja: '音楽の音量', ko: '음악 볼륨',
  'zh-CN': '音乐音量', 'zh-TW': '音樂音量', es: 'Volumen de la música',
  'pt-BR': 'Volume da música', id: 'Volume musik', th: 'ระดับเสียงเพลง',
  vi: 'Âm lượng nhạc', fil: 'Lakas ng musika',
};
const stored = key => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch {}
};
const languageKey = 'momonova-language';
const musicKey = 'momonova-music-paused';
const volumeKey = 'momonova-volume';
const defaultLocale = 'en';
let locale = defaultLocale;
let pausedByVisitor = stored(musicKey) === '1';
let attemptedOnGesture = false;
const savedVolume = stored(volumeKey);
if (savedVolume !== null && Number.isFinite(Number(savedVolume))) volume.value = savedVolume;
music.volume = Number(volume.value) / 100;
music.muted = Number(volume.value) === 0;

volume.addEventListener('input', () => {
  music.volume = Number(volume.value) / 100;
  music.muted = Number(volume.value) === 0;
  save(volumeKey, volume.value);
  renderMusic();
});

function renderMusic() {
  const label = languages[locale][music.paused ? 2 : 3];
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
  icon.src = music.paused ? '/assets/controls/play.svg' : '/assets/controls/pause.svg';
  document.querySelector('.player-trigger')?.classList.toggle('is-off', music.paused || music.muted);
}


const pageCopy = {
  "en": [
    "Online Rhythm Game",
    "Early Access · Coming Soon",
    "Free beta registration",
    "Preview",
    "Seven keys. One beat line.",
    "Watch the rhythm preview and see how notes, holds, and combos work in Beat Arena.",
    "Preview seven-key rhythm play and combo effects.",
    "Discover tracks, hang out with friends, and make your avatar your own.",
    "Earn Bibi Coins (BC) through eligible play and rewards. Nova Gem (NG) top-ups and premium cosmetics are planned.",
    "Watch for weekly challenges, seasonal drops, and details on buying and selling.",
    "Windows Early Access",
    "Be the first to",
    "drop the beat.",
    "Join the PC beta waitlist to hear when invitations become available.",
    "Preview playback will open after promotional rights and artwork are approved.",
    "Electronic rhythm audition",
    "Preview pending",
    "Instrumental EDM",
    "Seasonal instrumental",
    "Virtual Currency",
    "Nova Gem top-ups",
    "Early Access discount",
    "Currency details",
    "Refund Policy",
    "Early Access",
    "How to play",
    "Space",
    "Timing",
    "Free Windows PC Beta",
    "Email",
    "Privacy Policy",
    "Terms of Service",
    "Contact",
    "Support",
    "Download",
    "About",
    "Community",
    "News",
    "Best value",
    "Offer pricing and eligibility will be announced before the promotion opens.",
    "Download the gameplay video",
    "Seven-Key Rhythm",
    "Age eligibility",
    "Select an option",
    "18 or older",
    "Under 18",
    "Player nickname (optional)",
    "Country or region (optional)",
    "Rhythm-game experience (optional)",
    "New player",
    "Casual player",
    "Experienced player",
    "I have access to a Windows PC.",
    "Beta Testing Agreement",
    "Register for updates",
    "Nova Gem packs",
    "Starting pack",
    "Standard rate",
    "bonus",
    "bonus gems",
    "Top-ups open later. Prices are shown in USD.",
    "Join the MomoNova PC Early Access community and help shape the next generation of rhythm gaming.",
    "Beta invitations are limited. Verify your email to join the waitlist."
  ],
  "ja": [
    "オンライン音楽リズムゲーム",
    "早期アクセス · 近日公開",
    "無料ベータ登録",
    "プレビュー",
    "7つのキー、ひとつの判定ライン。",
    "ビートアリーナの映像で、ノーツ、長押し、コンボの仕組みを見てみよう。",
    "7キーのリズムプレイとコンボ演出をチェック。",
    "曲を探し、友達と過ごし、アバターを自分好みに。",
    "対象プレイや報酬でビビコイン（BC）を獲得。ノヴァジェム（NG）のチャージと限定アイテムは今後登場予定です。",
    "毎週のチャレンジ、季節限定アイテム、売買情報をお楽しみに。",
    "Windows早期アクセス",
    "誰よりも早く",
    "ビートを刻もう。",
    "PCベータのウェイトリストに登録して、招待開始のお知らせを受け取ろう。",
    "宣伝利用権とアートワークの承認後に試聴できます。",
    "エレクトロ・リズムオーディション",
    "試聴準備中",
    "インストEDM",
    "季節のインスト曲",
    "ゲーム内通貨",
    "ノヴァジェムのチャージ",
    "早期アクセス割引",
    "通貨の詳細",
    "返金ポリシー",
    "早期アクセス",
    "遊び方",
    "スペース",
    "タイミング",
    "無料Windows PCベータ",
    "メールアドレス",
    "プライバシーポリシー",
    "利用規約",
    "お問い合わせ",
    "サポート",
    "ダウンロード",
    "紹介",
    "コミュニティ",
    "ニュース",
    "お得なパック",
    "開始前に対象条件と特別価格をお知らせします。",
    "プレイ映像をダウンロード",
    "7キーリズム",
    "年齢条件",
    "選択してください",
    "18歳以上",
    "18歳未満",
    "ニックネーム（任意）",
    "国または地域（任意）",
    "リズムゲームの経験（任意）",
    "初心者",
    "カジュアルプレイヤー",
    "経験者",
    "Windows PCを使用できます。",
    "ベータテスト同意書",
    "最新情報を受け取る",
    "ノヴァジェムパック",
    "入門パック",
    "通常レート",
    "ボーナス",
    "ボーナスジェム",
    "チャージは後日開始。価格は米ドルです。",
    "MomoNovaのPC早期アクセスに参加して、次世代のリズムゲームを一緒に作ろう。",
    "招待枠には限りがあります。メール認証を完了してウェイトリストに登録してください。"
  ],
  "ko": [
    "온라인 리듬 게임",
    "얼리 액세스 · 출시 예정",
    "무료 베타 등록",
    "미리 보기",
    "일곱 키, 하나의 판정선.",
    "비트 아레나 영상에서 노트, 홀드, 콤보를 확인하세요.",
    "7키 플레이와 콤보 효과를 미리 보세요.",
    "곡을 찾고 친구와 어울리며 아바타를 꾸며 보세요.",
    "대상 플레이와 보상으로 비비 코인(BC)을 얻으세요. 노바 젬(NG) 충전과 프리미엄 꾸미기 아이템은 추후 제공됩니다.",
    "주간 도전, 시즌 아이템, 거래 소식을 확인하세요.",
    "Windows 얼리 액세스",
    "누구보다 먼저",
    "비트를 울려 보세요.",
    "PC 베타 대기 명단에 등록하고 초대 소식을 받아 보세요.",
    "홍보 권리와 아트워크 승인 후 미리 듣기가 열립니다.",
    "전자 리듬 오디션",
    "미리 듣기 준비 중",
    "EDM 연주곡",
    "시즌 연주곡",
    "게임 내 화폐",
    "노바 젬 충전",
    "얼리 액세스 할인",
    "화폐 상세 정보",
    "환불 정책",
    "얼리 액세스",
    "플레이 방법",
    "스페이스",
    "타이밍",
    "무료 Windows PC 베타",
    "이메일",
    "개인정보 처리방침",
    "서비스 약관",
    "문의",
    "지원",
    "다운로드",
    "소개",
    "커뮤니티",
    "소식",
    "최고 혜택",
    "프로모션 시작 전에 가격과 대상 조건을 안내합니다.",
    "플레이 영상 다운로드",
    "7키 리듬",
    "연령 자격",
    "옵션 선택",
    "18세 이상",
    "18세 미만",
    "플레이어 닉네임(선택)",
    "국가 또는 지역(선택)",
    "리듬 게임 경험(선택)",
    "초보",
    "캐주얼 플레이어",
    "숙련 플레이어",
    "Windows PC를 사용할 수 있습니다.",
    "베타 테스트 계약",
    "업데이트 신청",
    "노바 젬 팩",
    "스타터 팩",
    "기본 요율",
    "보너스",
    "보너스 젬",
    "충전은 추후 열리며 가격은 미국 달러입니다.",
    "MomoNova PC 얼리 액세스에 참여해 차세대 리듬 게임을 함께 만들어 보세요.",
    "베타 초대는 제한됩니다. 이메일을 인증해 대기 목록에 등록하세요."
  ],
  "zh-CN": [
    "在线音乐节奏游戏",
    "抢先体验 · 即将开放",
    "免费测试报名",
    "预览",
    "七个按键，一条判定线。",
    "观看节奏预览，了解节拍竞技场的音符、长按和连击。",
    "预览七键玩法和连击效果。",
    "发现歌曲，与好友相聚，打造自己的角色。",
    "通过符合条件的游玩和奖励获得比比币（BC）。新星宝石（NG）充值和高级外观正在筹备中。",
    "关注每周挑战、季节限定内容和交易详情。",
    "Windows 抢先体验",
    "抢先一步",
    "打响节拍。",
    "加入 PC 测试候补名单，接收邀请开放通知。",
    "宣传权和美术素材获批后将开放试听。",
    "电子节奏选拔",
    "试听筹备中",
    "EDM 纯音乐",
    "季节主题纯音乐",
    "虚拟货币",
    "新星宝石充值",
    "抢先体验折扣",
    "货币详情",
    "退款政策",
    "抢先体验",
    "玩法说明",
    "空格键",
    "时机",
    "免费 Windows PC 测试",
    "电子邮箱",
    "隐私政策",
    "服务条款",
    "联系我们",
    "支持",
    "下载",
    "关于",
    "社区",
    "新闻",
    "最超值",
    "活动开始前将公布优惠价格和适用条件。",
    "下载游戏演示视频",
    "七键节奏",
    "年龄要求",
    "请选择",
    "18 岁或以上",
    "未满 18 岁",
    "玩家昵称（选填）",
    "国家或地区（选填）",
    "节奏游戏经验（选填）",
    "新手",
    "休闲玩家",
    "资深玩家",
    "我可以使用 Windows 电脑。",
    "测试协议",
    "订阅更新",
    "新星宝石礼包",
    "入门礼包",
    "标准价格",
    "额外赠送",
    "额外宝石",
    "充值将在之后开放，价格以美元显示。",
    "加入 MomoNova PC 抢先体验，共同打造下一代节奏游戏。",
    "测试邀请数量有限。验证邮箱以加入候补名单。"
  ],
  "zh-TW": [
    "線上音樂節奏遊戲",
    "搶先體驗 · 即將開放",
    "免費測試登記",
    "預覽",
    "七個按鍵，一條判定線。",
    "觀看節奏預覽，了解節拍競技場的音符、長按和連擊。",
    "預覽七鍵玩法和連擊效果。",
    "探索歌曲，與好友同樂，打造自己的角色。",
    "透過符合資格的遊玩和獎勵賺取比比幣（BC）。新星寶石（NG）儲值及進階外觀正在籌備中。",
    "敬請留意每週挑戰、季節限定內容與交易詳情。",
    "Windows 搶先體驗",
    "搶先一步",
    "打響節拍。",
    "加入 PC 測試候補名單，收到邀請開放通知。",
    "宣傳權與美術素材獲核准後將開放試聽。",
    "電子節奏選拔",
    "試聽準備中",
    "EDM 純音樂",
    "季節主題純音樂",
    "虛擬貨幣",
    "新星寶石儲值",
    "搶先體驗折扣",
    "貨幣詳情",
    "退款政策",
    "搶先體驗",
    "玩法說明",
    "空白鍵",
    "時機",
    "免費 Windows PC 測試",
    "電子郵件",
    "隱私權政策",
    "服務條款",
    "聯絡我們",
    "支援",
    "下載",
    "關於",
    "社群",
    "消息",
    "最超值",
    "活動開始前將公布優惠價格與適用資格。",
    "下載遊戲示範影片",
    "七鍵節奏",
    "年齡條件",
    "請選擇",
    "18 歲或以上",
    "未滿 18 歲",
    "玩家暱稱（選填）",
    "國家或地區（選填）",
    "節奏遊戲經驗（選填）",
    "新手",
    "休閒玩家",
    "資深玩家",
    "我可以使用 Windows 電腦。",
    "測試協議",
    "訂閱更新",
    "新星寶石套組",
    "入門套組",
    "標準價格",
    "額外贈送",
    "額外寶石",
    "儲值將於稍後開放，價格以美元標示。",
    "加入 MomoNova PC 搶先體驗，共同打造新一代節奏遊戲。",
    "測試邀請數量有限。驗證電子郵件即可加入候補名單。"
  ],
  "es": [
    "Juego de ritmo en línea",
    "Acceso anticipado · Próximamente",
    "Registro gratuito para la beta",
    "Vista previa",
    "Siete teclas, una línea de ritmo.",
    "Mira la demostración para descubrir las notas, las pulsaciones largas y los combos de Beat Arena.",
    "Conoce el modo de siete teclas y los efectos de combo.",
    "Descubre canciones, reúnete con amigos y personaliza tu avatar.",
    "Gana monedas Bibi (BC) jugando y con recompensas. Las recargas de gemas Nova (NG) y los cosméticos prémium están previstos.",
    "Descubre retos semanales, artículos de temporada y novedades del mercado.",
    "Acceso anticipado en Windows",
    "Sé de los primeros",
    "en marcar el ritmo.",
    "Únete a la lista de espera de la beta de PC para saber cuándo se abren las invitaciones.",
    "La escucha previa se habilitará tras aprobar los derechos promocionales y el arte.",
    "Audición de ritmo electrónico",
    "Escucha previa pendiente",
    "EDM instrumental",
    "Instrumental de temporada",
    "Moneda virtual",
    "Recargas de gemas Nova",
    "Descuento de acceso anticipado",
    "Detalles de las monedas",
    "Política de reembolsos",
    "Acceso anticipado",
    "Cómo jugar",
    "Espacio",
    "Sincronización",
    "Beta gratuita para Windows PC",
    "Correo electrónico",
    "Política de privacidad",
    "Términos del servicio",
    "Contacto",
    "Ayuda",
    "Descargar",
    "Acerca de",
    "Comunidad",
    "Noticias",
    "Mejor valor",
    "El precio y las condiciones de la oferta se anunciarán antes de su inicio.",
    "Descargar el video de juego",
    "Ritmo de siete teclas",
    "Requisito de edad",
    "Selecciona una opción",
    "18 años o más",
    "Menor de 18 años",
    "Nombre de jugador (opcional)",
    "País o región (opcional)",
    "Experiencia en juegos de ritmo (opcional)",
    "Principiante",
    "Jugador casual",
    "Jugador con experiencia",
    "Tengo acceso a una PC con Windows.",
    "Acuerdo de la beta",
    "Registrarse para recibir novedades",
    "Packs de gemas Nova",
    "Pack inicial",
    "Tarifa estándar",
    "extra",
    "gemas extra",
    "Las recargas se abrirán más adelante. Precios en USD.",
    "Únete a la comunidad de acceso anticipado de MomoNova para PC y ayuda a dar forma a la próxima generación de juegos de ritmo.",
    "Las invitaciones son limitadas. Verifica tu correo para unirte a la lista de espera."
  ],
  "pt-BR": [
    "Jogo de ritmo online",
    "Acesso antecipado · Em breve",
    "Inscrição gratuita para o beta",
    "Prévia",
    "Sete teclas, uma linha de ritmo.",
    "Veja como funcionam as notas, os toques longos e os combos na Beat Arena.",
    "Confira o modo de sete teclas e os efeitos de combo.",
    "Descubra músicas, encontre amigos e personalize seu avatar.",
    "Ganhe moedas Bibi (BC) jogando e recebendo recompensas. Recargas de gemas Nova (NG) e cosméticos premium estão nos planos.",
    "Acompanhe os desafios semanais, itens sazonais e novidades do mercado.",
    "Acesso antecipado no Windows",
    "Seja um dos primeiros",
    "a soltar a batida.",
    "Entre na lista de espera do beta para PC e receba notícias sobre os convites.",
    "As prévias serão liberadas após a aprovação dos direitos promocionais e da arte.",
    "Audição de ritmo eletrônico",
    "Prévia pendente",
    "EDM instrumental",
    "Instrumental sazonal",
    "Moeda virtual",
    "Recargas de gemas Nova",
    "Desconto de acesso antecipado",
    "Detalhes das moedas",
    "Política de reembolso",
    "Acesso antecipado",
    "Como jogar",
    "Espaço",
    "Sincronia",
    "Beta gratuito para Windows PC",
    "E-mail",
    "Política de privacidade",
    "Termos de serviço",
    "Contato",
    "Suporte",
    "Baixar",
    "Sobre",
    "Comunidade",
    "Notícias",
    "Melhor custo-benefício",
    "O preço e as condições da oferta serão anunciados antes da promoção.",
    "Baixar vídeo do jogo",
    "Ritmo de sete teclas",
    "Requisito de idade",
    "Selecione uma opção",
    "18 anos ou mais",
    "Menor de 18 anos",
    "Apelido do jogador (opcional)",
    "País ou região (opcional)",
    "Experiência com jogos de ritmo (opcional)",
    "Iniciante",
    "Jogador casual",
    "Jogador experiente",
    "Tenho acesso a um PC com Windows.",
    "Acordo de teste beta",
    "Inscreva-se para receber novidades",
    "Pacotes de gemas Nova",
    "Pacote inicial",
    "Tarifa padrão",
    "bônus",
    "gemas bônus",
    "As recargas abrem mais tarde. Preços em USD.",
    "Participe do acesso antecipado de MomoNova para PC e ajude a criar a próxima geração de jogos de ritmo.",
    "Os convites são limitados. Verifique seu e-mail para entrar na lista de espera."
  ],
  "id": [
    "Gim ritme online",
    "Akses awal · Segera hadir",
    "Pendaftaran beta gratis",
    "Pratinjau",
    "Tujuh tombol, satu garis ketukan.",
    "Lihat cara kerja not, tahan, dan kombo di Beat Arena.",
    "Lihat permainan tujuh tombol dan efek kombo.",
    "Temukan lagu, berkumpul dengan teman, dan sesuaikan avatarmu.",
    "Dapatkan Koin Bibi (BC) dari permainan yang memenuhi syarat dan hadiah. Isi ulang Permata Nova (NG) dan kosmetik premium sedang direncanakan.",
    "Nantikan tantangan mingguan, item musiman, dan info jual beli.",
    "Akses awal Windows",
    "Jadilah yang pertama",
    "memainkan iramanya.",
    "Daftar ke daftar tunggu beta PC untuk menerima kabar saat undangan dibuka.",
    "Pratinjau tersedia setelah hak promosi dan ilustrasi disetujui.",
    "Audisi ritme elektronik",
    "Pratinjau belum tersedia",
    "EDM instrumental",
    "Instrumental musiman",
    "Mata uang virtual",
    "Isi ulang Permata Nova",
    "Diskon akses awal",
    "Detail mata uang",
    "Kebijakan pengembalian dana",
    "Akses awal",
    "Cara bermain",
    "Spasi",
    "Ketepatan waktu",
    "Beta Windows PC gratis",
    "Email",
    "Kebijakan privasi",
    "Ketentuan layanan",
    "Kontak",
    "Bantuan",
    "Unduh",
    "Tentang",
    "Komunitas",
    "Berita",
    "Paling hemat",
    "Harga dan syarat penawaran diumumkan sebelum promosi dimulai.",
    "Unduh video gameplay",
    "Ritme tujuh tombol",
    "Syarat usia",
    "Pilih opsi",
    "18 tahun atau lebih",
    "Di bawah 18 tahun",
    "Nama panggilan pemain (opsional)",
    "Negara atau wilayah (opsional)",
    "Pengalaman gim ritme (opsional)",
    "Pemula",
    "Pemain kasual",
    "Pemain berpengalaman",
    "Saya memiliki akses ke PC Windows.",
    "Perjanjian pengujian beta",
    "Daftar untuk kabar terbaru",
    "Paket Permata Nova",
    "Paket pemula",
    "Tarif standar",
    "bonus",
    "permata bonus",
    "Isi ulang akan dibuka nanti. Harga dalam USD.",
    "Bergabunglah dengan komunitas akses awal PC MomoNova dan bantu membentuk generasi baru gim ritme.",
    "Undangan beta terbatas. Verifikasi email untuk masuk daftar tunggu."
  ],
  "th": [
    "เกมดนตรีจับจังหวะออนไลน์",
    "เปิดให้เล่นก่อน · เร็ว ๆ นี้",
    "สมัครเบต้าฟรี",
    "ตัวอย่าง",
    "เจ็ดปุ่ม หนึ่งเส้นจังหวะ",
    "ดูตัวอย่างการกดโน้ต กดค้าง และทำคอมโบใน Beat Arena",
    "ชมการเล่นแบบเจ็ดปุ่มและเอฟเฟกต์คอมโบ",
    "ค้นหาเพลง พบเพื่อน และแต่งตัวละครในสไตล์ของคุณ",
    "รับ Bibi Coins (BC) จากการเล่นที่เข้าเงื่อนไขและรางวัล ระบบเติม Nova Gems (NG) และไอเทมตกแต่งพรีเมียมกำลังเตรียมเปิด",
    "ติดตามภารกิจรายสัปดาห์ ไอเทมตามฤดูกาล และรายละเอียดการซื้อขาย",
    "เปิดให้เล่นก่อนบน Windows",
    "มาเป็นคนแรก",
    "ที่ลงจังหวะ",
    "เข้ารายชื่อรอทดสอบบน PC เพื่อรับข่าวเมื่อเริ่มส่งคำเชิญ",
    "เปิดให้ฟังตัวอย่างหลังจากสิทธิ์โปรโมตและภาพประกอบได้รับอนุมัติ",
    "ออดิชันจังหวะอิเล็กทรอนิกส์",
    "กำลังเตรียมตัวอย่างเพลง",
    "EDM บรรเลง",
    "เพลงบรรเลงตามฤดูกาล",
    "สกุลเงินในเกม",
    "เติม Nova Gems",
    "ส่วนลดช่วงเปิดให้เล่นก่อน",
    "รายละเอียดสกุลเงิน",
    "นโยบายคืนเงิน",
    "เปิดให้เล่นก่อน",
    "วิธีเล่น",
    "สเปซบาร์",
    "จังหวะการกด",
    "เบต้าฟรีสำหรับ Windows PC",
    "อีเมล",
    "นโยบายความเป็นส่วนตัว",
    "ข้อกำหนดการให้บริการ",
    "ติดต่อ",
    "ช่วยเหลือ",
    "ดาวน์โหลด",
    "เกี่ยวกับ",
    "ชุมชน",
    "ข่าวสาร",
    "คุ้มที่สุด",
    "จะแจ้งราคาและเงื่อนไขก่อนเริ่มโปรโมชัน",
    "ดาวน์โหลดวิดีโอเกมเพลย์",
    "จับจังหวะเจ็ดปุ่ม",
    "เกณฑ์อายุ",
    "เลือกตัวเลือก",
    "อายุ 18 ปีขึ้นไป",
    "อายุต่ำกว่า 18 ปี",
    "ชื่อเล่นผู้เล่น (ไม่บังคับ)",
    "ประเทศหรือภูมิภาค (ไม่บังคับ)",
    "ประสบการณ์เกมจับจังหวะ (ไม่บังคับ)",
    "ผู้เล่นใหม่",
    "ผู้เล่นทั่วไป",
    "ผู้เล่นมีประสบการณ์",
    "ฉันมีคอมพิวเตอร์ Windows สำหรับเล่น",
    "ข้อตกลงการทดสอบเบต้า",
    "สมัครรับข่าวสาร",
    "แพ็ก Nova Gems",
    "แพ็กเริ่มต้น",
    "อัตรามาตรฐาน",
    "โบนัส",
    "อัญมณีโบนัส",
    "ระบบเติมเงินจะเปิดภายหลัง ราคาแสดงเป็นดอลลาร์สหรัฐ",
    "มาร่วมเล่น MomoNova บน PC ก่อนใครและช่วยกันพัฒนาเกมจับจังหวะรุ่นต่อไป",
    "คำเชิญเบต้ามีจำนวนจำกัด ยืนยันอีเมลเพื่อเข้ารายชื่อรอ"
  ],
  "vi": [
    "Trò chơi nhịp điệu trực tuyến",
    "Truy cập sớm · Sắp ra mắt",
    "Đăng ký beta miễn phí",
    "Xem trước",
    "Bảy phím, một vạch nhịp.",
    "Xem cách đánh nốt, giữ phím và tạo combo trong Beat Arena.",
    "Xem thử lối chơi bảy phím và hiệu ứng combo.",
    "Khám phá bài hát, gặp gỡ bạn bè và tùy chỉnh nhân vật.",
    "Nhận xu Bibi (BC) qua lượt chơi đủ điều kiện và phần thưởng. Nạp ngọc Nova (NG) và vật phẩm trang trí cao cấp sẽ có sau.",
    "Theo dõi thử thách hằng tuần, vật phẩm theo mùa và thông tin mua bán.",
    "Truy cập sớm trên Windows",
    "Hãy là người đầu tiên",
    "bắt nhịp.",
    "Vào danh sách chờ beta PC để nhận thông báo khi có lời mời.",
    "Bản nghe thử sẽ mở sau khi quyền quảng bá và hình ảnh được duyệt.",
    "Thử giọng nhịp điệu điện tử",
    "Chưa có bản nghe thử",
    "EDM không lời",
    "Nhạc không lời theo mùa",
    "Tiền ảo",
    "Nạp ngọc Nova",
    "Ưu đãi truy cập sớm",
    "Chi tiết tiền tệ",
    "Chính sách hoàn tiền",
    "Truy cập sớm",
    "Cách chơi",
    "Phím cách",
    "Canh nhịp",
    "Beta Windows PC miễn phí",
    "Email",
    "Chính sách quyền riêng tư",
    "Điều khoản dịch vụ",
    "Liên hệ",
    "Hỗ trợ",
    "Tải xuống",
    "Giới thiệu",
    "Cộng đồng",
    "Tin tức",
    "Tiết kiệm nhất",
    "Giá ưu đãi và điều kiện sẽ được công bố trước khi chương trình bắt đầu.",
    "Tải video chơi game",
    "Nhịp điệu bảy phím",
    "Yêu cầu về độ tuổi",
    "Chọn một mục",
    "Từ 18 tuổi trở lên",
    "Dưới 18 tuổi",
    "Biệt danh người chơi (không bắt buộc)",
    "Quốc gia hoặc khu vực (không bắt buộc)",
    "Kinh nghiệm chơi game nhịp điệu (không bắt buộc)",
    "Người chơi mới",
    "Người chơi giải trí",
    "Người chơi có kinh nghiệm",
    "Tôi có thể sử dụng PC Windows.",
    "Thỏa thuận thử nghiệm beta",
    "Đăng ký nhận cập nhật",
    "Gói ngọc Nova",
    "Gói khởi đầu",
    "Mức giá tiêu chuẩn",
    "thưởng",
    "ngọc thưởng",
    "Nạp ngọc sẽ mở sau. Giá hiển thị bằng USD.",
    "Tham gia cộng đồng truy cập sớm MomoNova trên PC và góp phần tạo nên thế hệ game nhịp điệu tiếp theo.",
    "Số lượng lời mời beta có hạn. Xác minh email để vào danh sách chờ."
  ],
  "fil": [
    "Online na larong ritmo",
    "Early Access · Malapit na",
    "Libreng pagpaparehistro sa beta",
    "Silipin",
    "Pitong key, isang linya ng tiyempo.",
    "Tingnan kung paano gumagana ang mga nota, hold, at combo sa Beat Arena.",
    "Silipin ang seven-key gameplay at combo effects.",
    "Tumuklas ng mga kanta, makisama sa mga kaibigan, at ayusan ang iyong avatar.",
    "Kumita ng Bibi Coins (BC) sa kwalipikadong paglalaro at mga gantimpala. Nakaplano ang Nova Gem (NG) top-up at mga premium na cosmetic.",
    "Abangan ang lingguhang hamon, pana-panahong item, at detalye ng bilihan.",
    "Early Access sa Windows",
    "Mauna sa lahat",
    "sa pagsabay sa beat.",
    "Sumali sa waitlist ng PC beta para malaman kung kailan bukas ang mga imbitasyon.",
    "Magbubukas ang pakikinig kapag aprubado na ang karapatang pang-promosyon at artwork.",
    "Electronic rhythm audition",
    "Inihahanda ang preview",
    "Instrumental na EDM",
    "Pana-panahong instrumental",
    "Virtual na pera",
    "Nova Gem top-up",
    "Diskuwento sa Early Access",
    "Detalye ng currency",
    "Patakaran sa refund",
    "Early Access",
    "Paano maglaro",
    "Space key",
    "Tiyempo",
    "Libreng beta para sa Windows PC",
    "Email",
    "Patakaran sa privacy",
    "Mga tuntunin ng serbisyo",
    "Makipag-ugnayan",
    "Suporta",
    "I-download",
    "Tungkol sa amin",
    "Komunidad",
    "Balita",
    "Pinakasulit",
    "Iaanunsiyo ang presyo at mga kondisyon bago magsimula ang promo.",
    "I-download ang gameplay video",
    "Seven-key na ritmo",
    "Kuwalipikasyon sa edad",
    "Pumili ng opsyon",
    "18 taong gulang o mas matanda",
    "Mas bata sa 18",
    "Palayaw ng player (opsyonal)",
    "Bansa o rehiyon (opsyonal)",
    "Karanasan sa larong ritmo (opsyonal)",
    "Bagong player",
    "Casual na player",
    "Beteranong player",
    "May magagamit akong Windows PC.",
    "Kasunduan sa beta testing",
    "Magparehistro para sa mga update",
    "Mga Nova Gem pack",
    "Panimulang pack",
    "Karaniwang presyo",
    "bonus",
    "bonus na gem",
    "Magbubukas ang top-up sa ibang araw. Nasa USD ang presyo.",
    "Sumali sa PC Early Access ng MomoNova at tumulong sa pagbuo ng susunod na henerasyon ng larong ritmo.",
    "Limitado ang imbitasyon sa beta. I-verify ang email para makasali sa waitlist."
  ]
};
const normalizeCopy = value => value.trim().replace(/\s+/g, ' ').toLowerCase();
const pageIndex = new Map(pageCopy.en.map((value, i) => [normalizeCopy(value), i]));
const extraPageIndex = new Map(extraPageCopy.en.map((value, i) => [normalizeCopy(value), i]));
const commonIndex = new Map(languages.en.map((value, i) => [normalizeCopy(value), i]));
const originalCopy = new WeakMap();
const originalAttributes = new WeakMap();
const supplementalCopy = { "ja": copy0, "ko": copy1, "zh-CN": copy2, "zh-TW": copy3, "es": copy4, "pt-BR": copy5, "id": copy6, "th": copy7, "vi": copy8, "fil": copy9 };
let pageTitle = document.title;


function translatePageText(value) {
  const key = normalizeCopy(value);
  if (locale === 'en') return value;
  if (key === "this site uses local storage to remember your language and audio settings until you clear them. session storage keeps the welcome message dismissed and remembers your playback position during the current browser tab session. you can clear this information in your browser settings.") return {"th":"เว็บไซต์ใช้พื้นที่จัดเก็บในเบราว์เซอร์เพื่อจำภาษาและการตั้งค่าเสียงจนกว่าคุณจะล้างข้อมูล ส่วนพื้นที่จัดเก็บชั่วคราวจะจำว่าคุณปิดข้อความต้อนรับแล้วและจำตำแหน่งเพลงในแท็บปัจจุบัน คุณล้างข้อมูลนี้ได้ในการตั้งค่าเบราว์เซอร์","ja":"言語と音声の設定は、消去するまでローカルストレージに保存されます。セッションストレージは、現在のタブを開いている間、ウェルカムメッセージを閉じたことと再生位置を記憶します。これらの情報はブラウザーの設定から消去できます。","ko":"이 사이트는 언어 및 오디오 설정을 삭제할 때까지 로컬 저장소에 보관합니다. 세션 저장소는 현재 탭 세션 동안 환영 메시지를 닫았는지와 재생 위치를 기억합니다. 브라우저 설정에서 이 정보를 지울 수 있습니다.","zh-CN":"本网站使用本地存储记住您的语言和音频设置，直到您清除这些数据。会话存储会在当前浏览器标签页会话期间记录您已关闭欢迎消息以及播放进度。您可以在浏览器设置中清除这些信息。","zh-TW":"本網站使用本機儲存空間記住您的語言和音訊設定，直到您清除資料。工作階段儲存空間會在目前的瀏覽器分頁工作階段記住您已關閉歡迎訊息及播放進度。您可以在瀏覽器設定中清除這些資訊。","es":"El sitio guarda tus preferencias de idioma y audio en el almacenamiento local hasta que las borres. Durante la sesión de la pestaña actual, el almacenamiento de sesión recuerda que cerraste el mensaje de bienvenida y tu posición de reproducción. Puedes borrar estos datos en la configuración del navegador.","pt-BR":"O site usa o armazenamento local para lembrar suas preferências de idioma e áudio até que você as limpe. O armazenamento de sessão lembra que você fechou a mensagem de boas-vindas e guarda a posição de reprodução durante a sessão da aba atual. Você pode limpar esses dados nas configurações do navegador.","id":"Situs ini menggunakan penyimpanan lokal untuk mengingat bahasa dan pengaturan audio hingga Anda menghapusnya. Penyimpanan sesi mengingat bahwa pesan sambutan telah ditutup serta menyimpan posisi pemutaran selama sesi tab saat ini. Anda dapat menghapus data ini melalui pengaturan peramban.","vi":"Trang web dùng bộ nhớ cục bộ để lưu ngôn ngữ và cài đặt âm thanh cho đến khi bạn xóa chúng. Bộ nhớ phiên ghi nhớ việc bạn đã đóng thông báo chào mừng và vị trí phát trong phiên của thẻ hiện tại. Bạn có thể xóa dữ liệu này trong cài đặt trình duyệt.","fil":"Gumagamit ang site ng local storage para tandaan ang wika at mga setting ng audio hanggang burahin mo ang mga ito. Tinatandaan ng session storage na isinara mo ang welcome message at kung saan ka tumigil sa pakikinig habang bukas ang kasalukuyang tab. Puwede mong burahin ang impormasyong ito sa settings ng browser."}[locale] ?? value;
  if (key === 'mobile' && ["en","ja","ko","zh-CN","zh-TW","es","pt-BR","id","th","vi","fil"].includes(locale)) return {"en":"Mobile","ja":"モバイル","ko":"모바일","zh-CN":"移动端","zh-TW":"行動裝置","es":"Móvil","pt-BR":"Dispositivos móveis","id":"Seluler","th":"มือถือ","vi":"Di động","fil":"Mobile"}[locale];
  const index = pageIndex.get(key);
  if (index !== undefined) return pageCopy[locale][index];
  const extra = extraPageIndex.get(key);
  if (extra !== undefined) return extraPageCopy[locale][extra];
  const common = commonIndex.get(key);
  if (common !== undefined) return languages[locale][common];
  if (key === 'momonova studio · online rhythm game') return 'MomoNova Studio · ' + pageCopy[locale][0];
  if (key === '● early access · coming soon') return '● ' + pageCopy[locale][1];
  const bonus = value.trim().match(/^([+,\d%]+) (bonus(?: gems)?)$/i);
  if (bonus) return bonus[1] + ' ' + pageCopy[locale][bonus[2].toLowerCase() === 'bonus' ? 58 : 59];
  return supplementalCopy[locale]?.[key] ?? value;
}

function localizePageCopy() {
  document.documentElement.lang = locale;
  document.title = translatePageText(pageTitle);
  for (const element of document.querySelectorAll('[aria-label], [alt], [title], [placeholder]')) {
    if (element.closest('.site-preferences, [lang="th"].policy-th')) continue;
    const original = originalAttributes.get(element) ?? new Map();
    originalAttributes.set(element, original);
    for (const attr of ['aria-label', 'alt', 'title', 'placeholder']) {
      if (!element.hasAttribute(attr)) continue;
      if (!original.has(attr)) original.set(attr, element.getAttribute(attr));
      element.setAttribute(attr, translatePageText(original.get(attr)));
    }
  }
  for (const option of document.querySelectorAll('select option:not([value])')) {
    option.setAttribute('value', option.value);
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.data.trim() || node.parentElement.closest('script, style, [data-copy], [data-feature-copy], .policy-th, .site-preferences')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const original = originalCopy.get(node) ?? node.data;
    const translated = translatePageText(original);
    if (translated !== original || originalCopy.has(node)) {
      originalCopy.set(node, original);
      node.data = translated === original ? original : original.match(/^\s*/)[0] + translated + original.match(/\s*$/)[0];
    }
  }
}

function applyLanguage(value) {
  locale = Object.hasOwn(languages, value) ? value : defaultLocale;
  const words = languages[locale];
  languageCode.textContent = languageCodes[locale] ?? locale.toUpperCase();
  languageLabel.textContent = words[1] + ' · ' + words[0];
  languageLabel.lang = locale;
  languageButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === locale));
  });
  playerLabel.textContent = words[6];
  playerLabel.lang = locale;
  toggle.lang = locale;
  volumeLabel.lang = locale;
  volumeLabel.textContent = volumeLabels[locale];
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = words[Number(element.dataset.copy)];
    element.lang = locale;
  });
  localizePageCopy();
  document.querySelectorAll('[data-feature-copy]').forEach(element => {
    element.textContent = (featureCopy[locale] ?? featureCopy.en)[Number(element.dataset.featureCopy)];
    element.lang = locale;
  });
  renderMusic();
}

// Music continues across pages: the position is saved when a page closes and resumed on the next.
const positionKey = 'momonova-music-position';
let resumeFrom = null;
try { resumeFrom = JSON.parse(sessionStorage.getItem(positionKey)); } catch {}
const savePosition = () => {
  try { sessionStorage.setItem(positionKey, JSON.stringify({ t: music.currentTime || 0, at: Date.now(), playing: !music.paused })); } catch {}
};
window.addEventListener('pagehide', savePosition);
function seekToSaved() {
  if (!resumeFrom || !Number.isFinite(resumeFrom.t)) return;
  const target = resumeFrom.t + (resumeFrom.playing ? (Date.now() - resumeFrom.at) / 1000 : 0);
  resumeFrom = null;
  const apply = () => { music.currentTime = music.duration ? target % music.duration : target; };
  if (music.readyState >= 1) apply(); else music.addEventListener('loadedmetadata', apply, { once: true });
}

async function playMusic() {
  if (pausedByVisitor) return;
  seekToSaved();
  try { await music.play(); } catch { renderMusic(); }
}

// Hand audio over to the game: website music pauses whenever game audio starts,
// in this tab or any other, and when the visitor opens the Play Demo.
// This never changes the visitor's own pause or mute choice.
if ('BroadcastChannel' in window) {
  new BroadcastChannel('momonova-audio').addEventListener('message', event => {
    if (event.data?.type === 'game-audio' && !music.paused) music.pause();
  });
}
document.addEventListener('click', event => {
  if (!event.target.closest?.('a[href^="/play"]')) return;
  attemptedOnGesture = true;
  savePosition();
  music.pause();
}, true);

language.addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  applyLanguage(button.dataset.language);
  save(languageKey, locale);
  const menu = language.closest('details');
  menu.open = false;
  menu.querySelector('summary').focus();
});
music.addEventListener('play', renderMusic);
music.addEventListener('pause', renderMusic);
toggle.addEventListener('click', () => {
  attemptedOnGesture = true;
  pausedByVisitor = !music.paused;
  save(musicKey, pausedByVisitor ? '1' : '0');
  if (pausedByVisitor) music.pause();
  else playMusic();
});
for (const event of ['click', 'keydown']) {
  document.addEventListener(event, event => {
    if (attemptedOnGesture || event.target.closest?.('#site-music-toggle')) return;
    attemptedOnGesture = true;
    playMusic();
  });
}
document.addEventListener('momonova:status', event => {
  const output = event.target;
  if (output.firstChild?.nodeType !== Node.TEXT_NODE) return;
  const value = output.firstChild.data;
  originalCopy.set(output.firstChild, value);
  output.firstChild.data = translatePageText(value);
});
applyLanguage(stored(languageKey));
playMusic();

const preferences = document.querySelector('.site-preferences');
const menus = preferences.querySelectorAll('details');
for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    for (const other of menus) if (other !== menu) other.open = false;
  });
}
document.addEventListener('click', event => {
  if (preferences.contains(event.target)) return;
  for (const menu of menus) menu.open = false;
});
preferences.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  const openMenu = event.target.closest('details[open]');
  if (openMenu) {
    openMenu.open = false;
    openMenu.querySelector('summary').focus();
  }
});


// Keep the header and its audio element mounted while switching website pages.
let navigation;
function canNavigate(url) {
  return url.origin === location.origin && url.pathname.endsWith('/') &&
    !url.pathname.startsWith('/play/') && !url.pathname.startsWith('/api/');
}
async function navigate(url, push) {
  navigation?.abort();
  const controller = new AbortController();
  navigation = controller;
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw Error();
    const page = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (controller.signal.aborted) return;
    const next = ['main#main', 'footer', '#welcome'].map(selector =>
      [document.querySelector(selector), page.querySelector(selector)]);
    if (!next[0][0] || !next[0][1] || !next[1][0] || !next[1][1]) throw Error();
    if (push) history.pushState(null, '', url);
    for (const [current, incoming] of next) {
      if (current && incoming) current.replaceWith(incoming);
      else if (current) current.remove();
      else if (incoming) document.body.append(incoming);
    }
    pageTitle = page.title;
    const activeHref = page.querySelector('#nav a[aria-current="page"]')?.getAttribute('href');
    for (const link of document.querySelectorAll('#nav a[href]')) {
      if (link.getAttribute('href') === activeHref) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    document.querySelector('.nav')?.classList.remove('open');
    document.querySelector('.menu')?.setAttribute('aria-expanded', 'false');
    applyLanguage(locale);
    document.dispatchEvent(new Event('momonova:page'));
    const main = document.querySelector('#main');
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    const anchor = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (anchor) anchor.scrollIntoView();
    else window.scrollTo(0, 0);
  } catch {
    if (!controller.signal.aborted) {
      if (push) location.assign(url);
      else location.reload();
    }
  }
}
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const url = new URL(link.href);
  if (!canNavigate(url) || (url.pathname === location.pathname && url.search === location.search)) return;
  event.preventDefault();
  navigate(url, true);
});
window.addEventListener('popstate', () => {
  const url = new URL(location.href);
  if (canNavigate(url)) navigate(url, false);
  else location.reload();
});

// Close a header menu after one of its links is used, since the header stays on screen between pages.
preferences.addEventListener('click', event => {
  const link = event.target.closest('.preference-panel a');
  if (link) link.closest('details').open = false;
});
