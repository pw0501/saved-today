/**
 * 數簿仔 HKBookJai 工具中央註冊表
 * 新增工具時，只需在 TOOLS_REGISTRY 加入一筆資料，全站浮動導航、相片展示牆及頁尾即自動同步。
 */
window.SITE_CONFIG = {
  brandZh: '數簿仔',
  brandEn: 'HKBookJai',
  brandName: '數簿仔 HKBookJai',
  brandTag: '香港免費理財及生活工具箱',
  year: 2026
};

window.TOOLS_REGISTRY = [
  {
    id: 'save-goal',
    name: '存錢倒數',
    fullName: '無痛存錢及目標倒數計算機',
    path: '',
    category: '個人儲蓄規劃',
    status: 'live',
    bentoSpan: 'bento-7',
    image: 'assets/images/save-goal.jpg',
    imageAlt: '上環海景咖啡店木枱上的筆記簿與咖啡杯，象徵輕鬆規劃儲蓄目標',
    ctaText: '計算儲蓄達標日',
    desc: '輸入目標金額與日常省錢小習慣，一秒算出最快哪個月存夠首期或第一桶金。'
  },
  {
    id: 'hk-buy-home',
    name: '買樓成本',
    fullName: '香港買樓全成本計算器',
    path: 'hk-buy-home/',
    category: '香港置業預算',
    status: 'live',
    bentoSpan: 'bento-5',
    image: 'assets/images/hk-buy-home.jpg',
    imageAlt: '陽光映照的香港住宅客廳窗台，遠眺半山翠綠景致與住宅樓宇',
    ctaText: '試算置業入場費',
    desc: '一次算清首期、2026最新住宅從價印花稅、按揭保費、代理佣金、律師費與每月供款。'
  },
  {
    id: 'hk-mpf',
    name: '強積金扣稅',
    fullName: '香港強積金及 TVC 扣稅計算器',
    path: 'hk-mpf/',
    category: '退休與稅務扣除',
    status: 'live',
    bentoSpan: 'bento-5',
    image: 'assets/images/hk-mpf.jpg',
    imageAlt: '清晨陽光下的香港中環行人天橋與電車路軌建築街景',
    ctaText: '計算 TVC 慳稅額',
    desc: '按 2026/27 年度最新基本免稅額，計清每月強制供款、TVC 實際慳稅回報與 65 歲退休結餘。'
  },
  {
    id: 'hk-salary',
    name: '人工薪俸稅',
    fullName: '香港人工、加班費及薪俸稅計算器',
    path: 'hk-salary/',
    category: '職場收入試算',
    status: 'live',
    bentoSpan: 'bento-7',
    image: 'assets/images/hk-salary.jpg',
    imageAlt: '午後陽光透過百葉窗映照在香港寫字樓木書桌上的手錶與茶杯',
    ctaText: '試算稅後真實時薪',
    desc: '計清扣強積金與交稅後真正落袋人工，同時對比有薪或無薪加班下的實際到手時薪。'
  },
  {
    id: 'trip-split',
    name: '旅行分帳',
    fullName: '免下載多幣種旅行分帳工具',
    path: 'trip-split/',
    category: '旅途即時清數',
    status: 'live',
    bentoSpan: 'bento-6',
    image: 'assets/images/trip-split.jpg',
    imageAlt: '京都木桌上擺放的抹茶碗、菲林相機、摺疊地圖與日圓零錢單據',
    ctaText: '開始旅行分帳',
    desc: '支援日圓、台幣、韓圓自動換算港幣，計出最少轉帳路徑，一鍵複製貼入群組找數。'
  },
  {
    id: 'shop-profit',
    name: '網店利潤',
    fullName: '香港網店及小店利潤定價計算器',
    path: 'shop-profit/',
    category: '創業定價分析',
    status: 'live',
    bentoSpan: 'bento-6',
    image: 'assets/images/shop-profit.jpg',
    imageAlt: '觀塘獨立工作室窗邊包裝木桌上的牛皮紙箱、棉繩、黃銅剪刀與布料商品',
    ctaText: '分析毛利與保本底線',
    desc: '涵蓋入貨集運、各收款平台手續費與廣告成本，自動算出保本廣告回報底線與建議售價。'
  }
];
