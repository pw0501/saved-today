/**
 * 工具站群中央註冊表（Single Source of Truth）
 * 新增工具時，只需在 TOOLS 陣列加入一筆資料，全站頂部導航列與底部「更多免費工具」會自動同步更新。
 */
window.SITE_CONFIG = {
  brandName: '數簿仔 HKBookJai',
  brandTag: '香港免費理財 ＆ 生活工具箱',
  year: 2026
};

window.TOOLS_REGISTRY = [
  {
    id: 'save-goal',
    name: '存錢目標倒數',
    fullName: '無痛存錢 ＆ 目標倒數計算機',
    path: '',
    icon: '🎯',
    category: '個人理財',
    status: 'live',
    badge: '已上線',
    desc: '輸入目標金額與無痛省錢習慣，一秒算出最快哪一天能達標。'
  },
  {
    id: 'hk-buy-home',
    name: '香港買樓全成本',
    fullName: '香港買樓全成本計算器（2026最新印花稅）',
    path: 'hk-buy-home/',
    icon: '🏠',
    category: '香港置業',
    status: 'live',
    badge: '已上線',
    desc: '一次算清首期、2026最新從價印花稅、按揭保險、律師費、佣金、月供及入息要求。'
  },
  {
    id: 'hk-mpf',
    name: '香港強積金 ＆ TVC',
    fullName: '香港強積金（MPF）供款 ＆ TVC 扣稅計算器',
    path: 'hk-mpf/',
    icon: '💼',
    category: '香港理財',
    status: 'live',
    badge: '已上線',
    desc: '計清強制供款上限、2026/27 最新免稅額 TVC 慳稅額及 65 歲退休複息滾存。'
  },
  {
    id: 'hk-salary',
    name: '香港人工及薪俸稅',
    fullName: '香港人工、加班費（OT）及薪俸稅計算器',
    path: 'hk-salary/',
    icon: '💵',
    category: '香港職場',
    status: 'live',
    badge: '已上線',
    desc: '一秒計出扣 MPF 後實收人工、OT 補水、真實時薪與 2026/27 薪俸稅試算。'
  },
  {
    id: 'trip-split',
    name: '旅行分帳',
    fullName: '免下載旅行 AA 分帳工具（支援日圓／台幣）',
    path: 'trip-split/',
    icon: '✈️',
    category: '生活實用',
    status: 'live',
    badge: '已上線',
    desc: '多幣種自動換算、最簡轉帳路徑，一鍵複製結果貼入 WhatsApp 群組。'
  },
  {
    id: 'shop-profit',
    name: '網店利潤計算',
    fullName: '香港網店／IG Shop 利潤與定價計算器',
    path: 'shop-profit/',
    icon: '🛍️',
    category: '創業副業',
    status: 'live',
    badge: '最新',
    isNew: true,
    desc: '計清入貨、運費、收款手續費、廣告 CPA、保本 ROAS 及每月損益平衡銷量。'
  }
];
