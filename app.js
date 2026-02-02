(function () {
  'use strict';

  var STORAGE_LISTS = 'listNavigator_lists';
  var STORAGE_DNC = 'listNavigator_dnc';
  var STORAGE_OPERATORS = 'listNavigator_operators';
  var STORAGE_GROUPS = 'listNavigator_groups';
  var STORAGE_LISTNAME_ORDER = 'listNavigator_listname_order';
  var STORAGE_INDUSTRY_ORDER = 'listNavigator_industry_order';
  var STORAGE_TODAY_CALL_LIST = 'listNavigator_todayCallList';
  var STORAGE_LIST_INFO_FILTER_STATE = 'listNavigator_listInfoFilterState';
  var STORAGE_CALLER_SELECT_CONTEXT = 'listNavigator_callerSelectContext';
  var STORAGE_ITEM_CUSTOMIZE_BASIC = 'listNavigator_itemCustomizeBasic';
  var STORAGE_ITEM_CUSTOMIZE_RESEARCH = 'listNavigator_itemCustomizeResearch';
  var STORAGE_MEMO_TEMPLATES = 'listNavigator_memoTemplates';
  var STORAGE_CALL_STATUS_OPTIONS = 'listNavigator_callStatusOptions';
  var STORAGE_ADMIN_DELETE_PASSWORD = 'listNavigator_adminDeletePassword';
  var DEFAULT_ADMIN_DELETE_PASSWORD = 'admin';
  var DEFAULT_ITEM_CUSTOMIZE_BASIC = [
    { id: 'postalSupport', label: '郵便番号入力支援', type: 'checkbox' },
    { id: 'name', label: '名前', type: 'text' },
    { id: 'holiday', label: '定休日', type: 'text' },
    { id: 'url', label: 'URL', type: 'url' },
    { id: 'address', label: '住所', type: 'text' },
    { id: 'postalCode', label: '郵便番号', type: 'text' },
    { id: 'basic7', label: '項目7', type: 'text' },
    { id: 'basic8', label: '項目8', type: 'text' },
    { id: 'basic9', label: '項目9', type: 'text' },
    { id: 'basic10', label: '項目10', type: 'text' }
  ];
  var DEFAULT_ITEM_CUSTOMIZE_RESEARCH = [
    { id: 'officialLine', label: '公式LINE有無', type: 'select', options: [ { id: 1, content: '有', order: 1 }, { id: 2, content: '無', order: 2 } ] },
    { id: 'shareProspect', label: 'シェア見込/見込戻し', type: 'text', options: [] },
    { id: 'caseAngle', label: '案件角度', type: 'text' },
    { id: 'paymentRate', label: '決済出勤割合', type: 'text' },
    { id: 'media', label: '媒体', type: 'text' },
    { id: 'research6', label: '項目6', type: 'text' },
    { id: 'research7', label: '項目7', type: 'text' },
    { id: 'research8', label: '項目8', type: 'text' },
    { id: 'research9', label: '項目9', type: 'text' },
    { id: 'research10', label: '項目10', type: 'text' }
  ];
  var DEFAULT_OPERATOR_NAMES = [
    'MGR用', 'リーダー専用', 'トリドリ部隊', '新人用', 'クルー用',
    '中村天音', '三留遥華', '野坂美穂', '伊藤琉【リーダー用】', '松原尚希', '横森雄一【リーダー用】', '山本沙来【リーダー用】', '堺梨桜【MGR用】', '植田耀悠【リーダー用】', '下田惠翔【リーダー用】', '前川遥斗', '藤枝由衣【リーダー用】', '川嶋大葵', '露木翔太', '梅野さん', '腰越勇太朗【MGR用】', '武田朝陽', '兵頭歩優', '冨岡拓磨', '詰め直し用', '平田想良', '上原依織', '得能豪', '石坂紗英', '遠山堅一朗', '水口佳美', '仲村由衣', '石水舞桜奈', '堀篭さくら【トリドリ】', '植田耀悠【MGR用】', '久光将太【リーダー用】', '仲村由衣【トリドリ】', '山本絢乃【リーダー用】', '杉崎颯', '堀江翔也', '尾崎綾香【リーダー用】', '金子太壱【リーダー用】', '吉田佳代【トリドリ】', '青澤海音', '太田凜斗', '上原依織【トリドリ】', '水口佳美【トリドリ】', '杉崎颯【リーダー用】', '柴田和奏【リーダー用】', '諸井美音【リーダー用】', '吉田正', '柚木涼伽', '前川遥斗【LINE無し歯科】', '山本絢乃【MGR用】', '久光将太【トリドリ用】', '青澤海音【トリドリ用】', '金子太壱【ダッフィー用】', '遠山堅一朗【リーダー用】', '堀篭さくら【リーダー用】', '堺梨桜【リーダー用】', '石坂紗英【クルー用】', '吉田佳代【リーダー用】', '植田耀悠(歯科用)', '北濵みづき', '柴田和奏【新人用】', '山本沙来【歯科用】', '下田惠翔【MGR用】', '吉田佳代【MRG用】', '野坂美穂【MGR用】', '尾崎綾香【MGR用】', '武田朝陽【リーダー用】', '腰越勇太郎【リーダー用】', '金子太壱【クルー用】', '柚木涼伽【トリドリ】', '川嶋大葵【トリドリ】', '野坂美穂【リーダー専用】', '前川遥斗【リーダー専用】', '尾崎綾香', '仲村由衣【リーダー専用】', '柚木涼伽【クルー用】', '吉田正【クルー用】', '三留遥華【クルー用】', '水口佳美【MGR用 】', '杉崎颯【MGR用】', '三留遥華【MGR用】', '諸井美音【MGR用】', '山本絢乃【トリドリ】', '前川遥斗【トリドリ】', '野坂美穂【トリドリ】', '武田朝陽【トリドリ】', '三留遥華【トリドリ】', '諸井美音【トリドリ】', '植田耀悠【トリドリ】', '伊藤琉【トリドリ】', '下田惠翔【トリドリ】', '堺梨桜【トリドリ】', '尾崎綾香【トリドリ】', '田中千尋【トリドリ】', '柴田和奏【トリドリ】', '遠山堅一朗【トリドリ】', '柴田和奏【リーダー②】', '藤枝由衣【開拓用】', 'ネクサス', 'オディー', '前川遥斗【MGR用】', '川上優衣', '吉田佳代【新人用】', '尾崎綾香【新人用】', '川上優衣②'
  ];
  var LIST_COLUMNS = [
    'name', 'phone', 'listname', 'industry', 'holiday', 'address', 'cutprice', 'hours',
    'media', 'callResult', 'recallDate', 'recallTime', 'officialLine', 'shareProspect',
    'caseAngle', 'paymentRate', 'instagram', 'delivery', 'lastCallMonth', 'foodCategory',
    'takeout', 'operator', 'affiliation', 'doNotCall', 'lastHistoryOp', 'memo'
  ];

  var CSV_HEADER_TO_KEY = {
    '顧客ID': 'number',
    '電話番号': 'phone',
    'リスト名': 'listname',
    '業種': 'industry',
    '作成日': 'createdAt',
    '更新日': 'updatedAt',
    '名前': 'name',
    '定休日': 'holiday',
    'URL': 'url',
    '住所': 'address',
    '営業時間': 'hours',
    'カット価格/医院数': 'cutprice',
    'スタッフ数/キーワード': 'staff',
    '掲載媒体/オープン日': 'media',
    '架電結果': 'callResult',
    '再コール日': 'recallDate',
    '再コール時間': 'recallTime',
    '公式LINE有無': 'officialLine',
    'シェア見込/見込戻し': 'shareProspect',
    '案件角度': 'caseAngle',
    '決済出勤割合': 'paymentRate',
    '媒体': 'media',
    'インスタ有無': 'instagram',
    'デリバリー': 'delivery',
    '最終架電月': 'lastCallMonth',
    '飲食カテゴリー': 'foodCategory',
    'テイクアウト': 'takeout',
    '所属': 'affiliation',
    '担当OP': 'operator',
    '架電禁止': 'doNotCall',
    '最終履歴OP': 'lastHistoryOp',
    '架電回数': 'callCount',
    'メモ': 'memo'
  };

  var DEFAULT_CALL_STATUS_OPTIONS = [
    'ジオ他社導入NG案件', 'リスト作成(未架電)', '不在', '不在(朝)', '不在(夜)', '不在(昼)', '不在（3回以上）',
    'オーナー不定期', '精査(HPなし)', '精査(予算なし/小規模)', '精査(トリドリ過去導入済み)', '精査(大規模)', '精査（トリ架電後）', '精査（架電後）',
    '決裁見込みA【個人】', '決裁見込みB【個人】', '決裁見込みC【個人】', '【個人】見込A', '【個人】見込B', '【個人】見込C', '【個人】見込D', '【個人】見込E', '【個人】見込X', '【個人】見込みF',
    '【グループ】見込みA', '【グループ】見込みB', '【グループ】見込みC', '【グループ】見込みD', '【グループ】見込みE',
    '【個人】見込(イマイソ)', '【個人】折り返し待ち', '【個人】受付NG', '【個人】主旨説明後NG',
    '×現アナ', '×クレーム', '✖入口NG＿ステラ', '×入り口NG', '×受付NG', '×趣旨説明NG_LINE', '×趣旨説明NG_MEO', '×趣旨説明NG_トリドリ', '×趣旨説明NG_ロケットナウ', '×趣旨説明NG_ステラ',
    '×チャットブースト導入済', '×ジオブースト導入済み', '×トリドリ導入中', '✕ステラ導入済み', '×他社契約/LINE', '×他社契約/トリドリ', '×他社契約/MEO', '✕ロケットナウ導入済み', '×コンサルNG',
    '○アポ獲得', '◎成約', 'プレディクティブ不在'
  ];

  function getLists() {
    try {
      var data = localStorage.getItem(STORAGE_LISTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveLists(lists) {
    localStorage.setItem(STORAGE_LISTS, JSON.stringify(lists));
  }

  function getDncList() {
    try {
      var data = localStorage.getItem(STORAGE_DNC);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveDncList(arr) {
    localStorage.setItem(STORAGE_DNC, JSON.stringify(arr));
  }

  function getOperators() {
    try {
      var data = localStorage.getItem(STORAGE_OPERATORS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveOperators(operators) {
    localStorage.setItem(STORAGE_OPERATORS, JSON.stringify(operators));
  }

  function getGroups() {
    try {
      var data = localStorage.getItem(STORAGE_GROUPS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveGroups(groups) {
    localStorage.setItem(STORAGE_GROUPS, JSON.stringify(groups));
  }

  function getItemCustomizeBasic() {
    try {
      var data = localStorage.getItem(STORAGE_ITEM_CUSTOMIZE_BASIC);
      return data ? JSON.parse(data) : DEFAULT_ITEM_CUSTOMIZE_BASIC.slice();
    } catch (e) {
      return DEFAULT_ITEM_CUSTOMIZE_BASIC.slice();
    }
  }

  function saveItemCustomizeBasic(arr) {
    localStorage.setItem(STORAGE_ITEM_CUSTOMIZE_BASIC, JSON.stringify(arr));
  }

  function migrateResearchOptionsToArray(config) {
    return config.map(function (item) {
      if (item.type !== 'select') return item;
      var opts = item.options;
      if (Array.isArray(opts)) return item;
      var str = typeof opts === 'string' ? opts : '';
      var parts = str.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      item.options = parts.map(function (content, i) { return { id: i + 1, content: content, order: i + 1 }; });
      return item;
    });
  }

  function getItemCustomizeResearch() {
    try {
      var data = localStorage.getItem(STORAGE_ITEM_CUSTOMIZE_RESEARCH);
      var config = data ? JSON.parse(data) : DEFAULT_ITEM_CUSTOMIZE_RESEARCH.slice();
      return migrateResearchOptionsToArray(config);
    } catch (e) {
      return migrateResearchOptionsToArray(DEFAULT_ITEM_CUSTOMIZE_RESEARCH.slice());
    }
  }

  function saveItemCustomizeResearch(arr) {
    localStorage.setItem(STORAGE_ITEM_CUSTOMIZE_RESEARCH, JSON.stringify(arr));
  }

  function getMemoTemplates() {
    try {
      var data = localStorage.getItem(STORAGE_MEMO_TEMPLATES);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveMemoTemplates(arr) {
    localStorage.setItem(STORAGE_MEMO_TEMPLATES, JSON.stringify(arr));
  }

  function getCallStatusOptions() {
    try {
      var data = localStorage.getItem(STORAGE_CALL_STATUS_OPTIONS);
      if (data) {
        var list = JSON.parse(data);
        return Array.isArray(list) ? list : migrateDefaultCallStatusOptions();
      }
      return migrateDefaultCallStatusOptions();
    } catch (e) {
      return migrateDefaultCallStatusOptions();
    }
  }

  function migrateDefaultCallStatusOptions() {
    return DEFAULT_CALL_STATUS_OPTIONS.map(function (content, i) {
      return { id: 'status_' + (i + 1), content: content, order: i + 1 };
    });
  }

  function saveCallStatusOptions(arr) {
    localStorage.setItem(STORAGE_CALL_STATUS_OPTIONS, JSON.stringify(arr));
  }

  function isAnalysisMikomi(result) {
    var s = (result || '').toString();
    return /見込|見込み/.test(s);
  }

  function isAnalysisJuyo(result) {
    var s = (result || '').toString();
    return /成約|アポ獲得|受注/.test(s);
  }

  function isAnalysisYuko(result) {
    var s = (result || '').toString();
    if (!s.trim()) return false;
    if (/不在|×|✖|NG|受付NG|入口NG|趣旨説明NG/.test(s)) return false;
    return true;
  }

  function getAnalysisCallRecords(filters) {
    var lists = getLists();
    var records = [];
    lists.forEach(function (list) {
      var listname = (list.listname || '').toString().trim();
      var industry = (list.industry || '').toString().trim();
      if (filters.listname && listname !== filters.listname) return;
      if (filters.industry && industry !== filters.industry) return;
      var history = list.callHistory || [];
      history.forEach(function (h) {
        var op = (h.operator || '').toString().trim();
        if (filters.operator && op !== filters.operator) return;
        var dateStr = (h.date || '').toString().trim();
        var timeStr = (h.time || '').toString().trim();
        var ymd = dateStr.replace(/\//g, '-').split('-').map(function (n) { return parseInt(n, 10) || 0; });
        var dateObj = ymd[0] && ymd[1] ? new Date(ymd[0], ymd[1] - 1, ymd[2] || 1) : null;
        if (filters.dateFrom && dateObj) {
          var from = new Date(filters.dateFrom);
          from.setHours(0, 0, 0, 0);
          if (dateObj < from) return;
        }
        if (filters.dateTo && dateObj) {
          var to = new Date(filters.dateTo);
          to.setHours(23, 59, 59, 999);
          if (dateObj > to) return;
        }
        records.push({
          date: dateStr,
          time: timeStr,
          dateObj: dateObj,
          operator: op,
          result: (h.result || '').toString().trim(),
          listname: listname,
          industry: industry,
          listId: list.id
        });
      });
    });
    return records;
  }

  function getListNameOrder() {
    try {
      var data = localStorage.getItem(STORAGE_LISTNAME_ORDER);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveListNameOrder(order) {
    localStorage.setItem(STORAGE_LISTNAME_ORDER, JSON.stringify(order));
  }

  function getIndustryOrder() {
    try {
      var data = localStorage.getItem(STORAGE_INDUSTRY_ORDER);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveIndustryOrder(order) {
    localStorage.setItem(STORAGE_INDUSTRY_ORDER, JSON.stringify(order));
  }

  function getTodayCallList() {
    try {
      var data = localStorage.getItem(STORAGE_TODAY_CALL_LIST);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveTodayCallList(ids) {
    localStorage.setItem(STORAGE_TODAY_CALL_LIST, JSON.stringify(ids));
  }

  function getRecallLists() {
    var lists = getLists();
    var today = new Date();
    var todayStr = today.getFullYear() + '-' + (String(today.getMonth() + 1).padStart(2, '0')) + '-' + (String(today.getDate()).padStart(2, '0'));
    var ctx = getCallerSelectContext();
    return lists.filter(function (list) {
      var rd = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
      if (!rd || rd > todayStr) return false;
      if (ctx && ctx.mode === 'individual' && ctx.opId) {
        var listOp = list.operator || '';
        return listOp === ctx.opId;
      }
      if (ctx && ctx.mode === 'group' && ctx.groupId) {
        var group = getGroups().find(function (g) { return g.id === ctx.groupId; });
        var opIds = (group && group.members) ? group.members : [];
        return opIds.indexOf(list.operator || '') !== -1;
      }
      return true;
    }).sort(function (a, b) {
      var ad = (a.recallDate || '').slice(0, 10);
      var bd = (b.recallDate || '').slice(0, 10);
      if (ad !== bd) return ad < bd ? -1 : 1;
      var at = (a.recallTime || '').toString();
      var bt = (b.recallTime || '').toString();
      return at < bt ? -1 : at > bt ? 1 : 0;
    });
  }

  function getCallerSelectContext() {
    try {
      var data = localStorage.getItem(STORAGE_CALLER_SELECT_CONTEXT);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  function saveCallerSelectContext(ctx) {
    if (ctx && ((ctx.mode === 'individual' && ctx.opId) || (ctx.mode === 'group' && ctx.groupId))) {
      localStorage.setItem(STORAGE_CALLER_SELECT_CONTEXT, JSON.stringify(ctx));
    }
  }

  function clearCallerSelectContext() {
    try {
      localStorage.removeItem(STORAGE_CALLER_SELECT_CONTEXT);
    } catch (e) {}
  }

  function generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
  }

  function escapeHtml(str) {
    if (str == null || str === '') return '';
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  var currentFilteredLists = [];
  var currentCallIndex = 0;
  var currentDetailId = null;
  var currentMemoTemplateEditId = null;
  var deleteSearchResultLists = [];

  function getFilterCriteria() {
    var criteria = {};
    function use(id) {
      var el = document.getElementById(id);
      return el && el.checked;
    }
    function val(id) {
      var el = document.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    }
    if (use('filter-use-phone')) criteria.phone = val('filter-phone');
    if (use('filter-use-contains')) criteria.contains = val('filter-contains');
    if (use('filter-use-listname')) criteria.listname = val('filter-listname');
    if (use('filter-use-industry')) criteria.industry = val('filter-industry');
    if (use('filter-use-name')) criteria.name = val('filter-name');
    if (use('filter-use-holiday')) criteria.holiday = val('filter-holiday');
    if (use('filter-use-url')) criteria.url = val('filter-url');
    if (use('filter-use-address')) criteria.address = val('filter-address');
    if (use('filter-use-hours')) criteria.hours = val('filter-hours');
    if (use('filter-use-cutprice')) criteria.cutprice = val('filter-cutprice');
    if (use('filter-use-staff')) criteria.staff = val('filter-staff');
    if (use('filter-use-media')) criteria.media = val('filter-media');
    if (use('filter-use-number')) criteria.number = val('filter-number');
    if (use('filter-use-operator')) criteria.operator = val('filter-operator');
    var researchConfig = getItemCustomizeResearch();
    researchConfig.forEach(function (f) {
      var useCb = document.getElementById('filter-use-research-' + f.id);
      if (useCb && useCb.checked) {
        var inp = document.getElementById('filter-research-' + f.id);
        var v = inp ? String(inp.value || '').trim() : '';
        if (v) criteria['research_' + f.id] = v;
      }
    });
    var callResultListEl = document.getElementById('filter-call-result-list');
    if (callResultListEl) {
      var selected = [];
      callResultListEl.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
        if (cb.value) selected.push(cb.value);
      });
      if (selected.length > 0) criteria.callResultList = selected;
    }
    var recallDateEl = document.getElementById('filter-recall-date');
    if (recallDateEl && recallDateEl.value) criteria.recallDate = recallDateEl.value;
    var recallTimeEl = document.getElementById('filter-recall-time');
    if (recallTimeEl && recallTimeEl.value) criteria.recallTime = recallTimeEl.value;
    var fromEl = document.getElementById('filter-recall-date-from');
    if (fromEl && fromEl.value) criteria.recallDateFrom = fromEl.value;
    var toEl = document.getElementById('filter-recall-date-to');
    if (toEl && toEl.value) criteria.recallDateTo = toEl.value;
    var hasMemoEl = document.getElementById('filter-has-memo');
    if (hasMemoEl && hasMemoEl.checked) criteria.hasMemo = true;
    var updatedFromEl = document.getElementById('filter-updated-date-from');
    if (updatedFromEl && updatedFromEl.value) criteria.updatedDateFrom = updatedFromEl.value;
    var updatedToEl = document.getElementById('filter-updated-date-to');
    if (updatedToEl && updatedToEl.value) criteria.updatedDateTo = updatedToEl.value;
    var dowChecked = [];
    document.querySelectorAll('input[name="filter-dow"]:checked').forEach(function (cb) {
      dowChecked.push(parseInt(cb.value, 10));
    });
    if (dowChecked.length > 0) criteria.updatedDow = dowChecked;
    var callCountMinEl = document.getElementById('filter-call-count-min');
    if (callCountMinEl && callCountMinEl.value !== '') criteria.callCountMin = parseInt(callCountMinEl.value, 10);
    var callCountMaxEl = document.getElementById('filter-call-count-max');
    if (callCountMaxEl && callCountMaxEl.value !== '') criteria.callCountMax = parseInt(callCountMaxEl.value, 10);
    var lastHistoryOpEl = document.getElementById('filter-last-history-op');
    if (lastHistoryOpEl && lastHistoryOpEl.value) criteria.lastHistoryOp = lastHistoryOpEl.value;
    var lastCallMonthEl = document.getElementById('filter-last-call-month');
    if (lastCallMonthEl && lastCallMonthEl.value) criteria.lastCallMonth = lastCallMonthEl.value.trim();
    return criteria;
  }

  function matchList(list, criteria) {
    for (var key in criteria) {
      if (criteria[key] === undefined || criteria[key] === '') continue;
      if (key.indexOf('research_') === 0) {
        var fieldId = key.slice(9);
        var listVal = list[fieldId] == null ? '' : String(list[fieldId]);
        if (listVal.indexOf(criteria[key]) === -1) return false;
        continue;
      }
      if (key === 'hasMemo') {
        if (criteria.hasMemo && !(list.memo && String(list.memo).trim().length > 0)) return false;
        continue;
      }
      if (key === 'recallDateFrom') {
        var listDate = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (!listDate || listDate < criteria.recallDateFrom) return false;
        continue;
      }
      if (key === 'recallDateTo') {
        var listDateTo = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (!listDateTo || listDateTo > criteria.recallDateTo) return false;
        continue;
      }
      if (key === 'recallTime') {
        var listTime = list.recallTime == null ? '' : String(list.recallTime);
        var wantTime = criteria.recallTime;
        if (wantTime.length <= 5 && listTime.indexOf(wantTime) === -1) return false;
        if (wantTime.length > 5 && listTime !== wantTime) return false;
        continue;
      }
      if (key === 'callResultList') {
        var listStatus = String(list.callResult || '').trim();
        if (!listStatus || criteria.callResultList.indexOf(listStatus) === -1) return false;
        continue;
      }
      if (key === 'recallDate') {
        var rd = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (rd !== criteria.recallDate) return false;
        continue;
      }
      if (key === 'updatedDateFrom') {
        var listUpdated = list.updatedAt ? String(list.updatedAt).slice(0, 10) : '';
        if (!listUpdated || listUpdated < criteria.updatedDateFrom) return false;
        continue;
      }
      if (key === 'updatedDateTo') {
        var listUpdatedTo = list.updatedAt ? String(list.updatedAt).slice(0, 10) : '';
        if (!listUpdatedTo || listUpdatedTo > criteria.updatedDateTo) return false;
        continue;
      }
      if (key === 'updatedDow') {
        var updatedAtStr = list.updatedAt ? String(list.updatedAt) : '';
        var datePart = updatedAtStr.slice(0, 10);
        var dow = -1;
        if (datePart && datePart.length >= 10) {
          var d = new Date(datePart.replace(/-/g, '/'));
          if (!isNaN(d.getTime())) dow = d.getDay();
        }
        if (dow === -1 || criteria.updatedDow.indexOf(dow) === -1) return false;
        continue;
      }
      if (key === 'callCountMin') {
        var cnt = list.callCount != null ? parseInt(String(list.callCount).replace(/\D/g, ''), 10) : (list['架電回数'] != null ? parseInt(String(list['架電回数']).replace(/\D/g, ''), 10) : 0);
        if (isNaN(cnt)) cnt = 0;
        if (cnt < criteria.callCountMin) return false;
        continue;
      }
      if (key === 'callCountMax') {
        var cntMax = list.callCount != null ? parseInt(String(list.callCount).replace(/\D/g, ''), 10) : (list['架電回数'] != null ? parseInt(String(list['架電回数']).replace(/\D/g, ''), 10) : 0);
        if (isNaN(cntMax)) cntMax = 0;
        if (cntMax > criteria.callCountMax) return false;
        continue;
      }
      if (key === 'lastHistoryOp') {
        var lastOp = String(list.lastHistoryOp || list['最終履歴OP'] || '').trim();
        if (lastOp !== criteria.lastHistoryOp) return false;
        continue;
      }
      if (key === 'lastCallMonth') {
        var lastMonth = String(list.lastCallMonth || list['最終架電月'] || '').trim();
        if (lastMonth.indexOf(criteria.lastCallMonth) === -1) return false;
        continue;
      }
      var listVal = list[key] == null ? '' : String(list[key]);
      if (listVal.indexOf(criteria[key]) === -1) return false;
    }
    return true;
  }

  function applySortToLists(lists) {
    var sortKeyEl = document.getElementById('filter-sort-key');
    var orderEl = document.querySelector('input[name="filter-sort-order"]:checked');
    var sortKey = sortKeyEl ? sortKeyEl.value.trim() : '';
    var order = orderEl ? orderEl.value : 'asc';
    if (!sortKey) return lists;
    var sorted = lists.slice();
    sorted.sort(function (a, b) {
      var va = a[sortKey] != null ? String(a[sortKey]) : '';
      var vb = b[sortKey] != null ? String(b[sortKey]) : '';
      var cmp = 0;
      if (sortKey === 'recallDate' || sortKey === 'updatedAt' || sortKey === 'createdAt') {
        var da = va ? va.replace(/\//g, '-').slice(0, 10) : '';
        var db = vb ? vb.replace(/\//g, '-').slice(0, 10) : '';
        cmp = da.localeCompare(db);
        if (sortKey === 'recallDate' && cmp === 0) {
          var ta = (a.recallTime || '').toString();
          var tb = (b.recallTime || '').toString();
          cmp = ta.localeCompare(tb);
        }
      } else {
        cmp = va.localeCompare(vb, 'ja');
      }
      return order === 'desc' ? -cmp : cmp;
    });
    return sorted;
  }

  function getAdminDeletePassword() {
    try {
      var p = localStorage.getItem(STORAGE_ADMIN_DELETE_PASSWORD);
      return p != null && p !== '' ? p : DEFAULT_ADMIN_DELETE_PASSWORD;
    } catch (e) {
      return DEFAULT_ADMIN_DELETE_PASSWORD;
    }
  }

  function getDeleteSearchCriteria() {
    function val(id) {
      var el = document.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    }
    var criteria = {};
    var listname = val('delete-search-listname');
    var industry = val('delete-search-industry');
    var phone = val('delete-search-phone');
    var name = val('delete-search-name');
    var operator = val('delete-search-operator');
    var callresult = val('delete-search-callresult');
    if (listname) criteria.listname = listname;
    if (industry) criteria.industry = industry;
    if (phone) criteria.phone = phone;
    if (name) criteria.name = name;
    if (operator) criteria.operator = operator;
    if (callresult) criteria.callResult = callresult;
    return criteria;
  }

  function applyDeleteSearch() {
    var criteria = getDeleteSearchCriteria();
    var lists = getLists();
    if (Object.keys(criteria).length === 0) {
      deleteSearchResultLists = [];
      return 0;
    }
    deleteSearchResultLists = lists.filter(function (list) { return matchList(list, criteria); });
    return deleteSearchResultLists.length;
  }

  function updateDeletePageCounts() {
    var total = getLists().length;
    var totalEl = document.getElementById('delete-total-count');
    var targetEl = document.getElementById('delete-target-count');
    var filteredNumEl = document.getElementById('delete-count-num');
    var searchNumEl = document.getElementById('delete-search-result-count');
    if (totalEl) totalEl.textContent = total;
    if (filteredNumEl) filteredNumEl.textContent = currentFilteredLists.length;
    if (searchNumEl) searchNumEl.textContent = deleteSearchResultLists.length;
    var scope = document.querySelector('input[name="delete-scope"]:checked');
    var scopeVal = scope ? scope.value : 'all';
    var targetCount = scopeVal === 'all' ? total : scopeVal === 'filtered' ? currentFilteredLists.length : deleteSearchResultLists.length;
    if (targetEl) targetEl.textContent = targetCount;
  }

  function fillFilterListnameSelect() {
    var select = document.getElementById('filter-listname');
    if (!select) return;
    var order = getListNameOrder();
    select.innerHTML = '<option value="">指定無し</option>' + order.map(function (name) {
      return '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>';
    }).join('');
  }

  function fillFilterIndustrySelect() {
    var select = document.getElementById('filter-industry');
    if (!select) return;
    var order = getIndustryOrder();
    select.innerHTML = '<option value="">指定無し</option>' + order.map(function (name) {
      return '<option value="' + escapeHtml(name) + '">' + escapeHtml(name) + '</option>';
    }).join('');
  }

  function fillFilterResearchGrid() {
    var grid = document.getElementById('filter-research-grid');
    if (!grid) return;
    var config = getItemCustomizeResearch();
    grid.innerHTML = config.map(function (f) {
      var id = 'filter-research-' + f.id;
      var useId = 'filter-use-research-' + f.id;
      var label = escapeHtml(f.label || f.id);
      if (f.type === 'select') {
        var opts = f.options;
        var list = Array.isArray(opts) ? opts.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (o) { return o.content; }) : (typeof opts === 'string' ? opts.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : []);
        var optHtml = '<option value="">指定無し</option>' + list.map(function (o) { return '<option value="' + escapeHtml(o) + '">' + escapeHtml(o) + '</option>'; }).join('');
        return '<div class="filter-field"><label><input type="checkbox" id="' + useId + '"> ' + label + '</label><select id="' + id + '" aria-label="' + label + '">' + optHtml + '</select></div>';
      }
      return '<div class="filter-field"><label><input type="checkbox" id="' + useId + '"> ' + label + '</label><input type="text" id="' + id + '" aria-label="' + label + '" placeholder="入力で絞り込み"></div>';
    }).join('');
  }

  function fillFilterCallResultList() {
    var container = document.getElementById('filter-call-result-list');
    if (!container) return;
    var list = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    container.innerHTML = '';
    list.forEach(function (item) {
      var content = (item.content || '').trim();
      if (!content) return;
      var label = document.createElement('label');
      label.className = 'filter-call-result-option';
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = content;
      cb.name = 'filter-call-result';
      cb.setAttribute('aria-label', content);
      label.appendChild(cb);
      label.appendChild(document.createTextNode(' ' + content));
      container.appendChild(label);
    });
  }

  function fillFilterOperatorSelects() {
    var ops = getOperators();
    var optHtml = '<option value="">指定無し</option>' + ops.map(function (o) {
      var n = (o.name || o.id || '').toString();
      return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
    }).join('');
    var opSelect = document.getElementById('filter-operator');
    if (opSelect) opSelect.innerHTML = optHtml;
    var lastOpSelect = document.getElementById('filter-last-history-op');
    if (lastOpSelect) lastOpSelect.innerHTML = '<option value="">特定なし</option>' + ops.map(function (o) {
      var n = (o.name || o.id || '').toString();
      return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
    }).join('');
  }

  function applyFilter() {
    var lists = getLists();
    var criteria = getFilterCriteria();
    currentFilteredLists = lists.filter(function (list) {
      return matchList(list, criteria);
    });
    currentFilteredLists = applySortToLists(currentFilteredLists);
    return currentFilteredLists;
  }

  function showToast(message) {
    var el = document.getElementById('import-result');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    setTimeout(function () {
      el.classList.add('hidden');
    }, 3000);
  }

  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(function (page) {
      page.setAttribute('hidden', '');
    });
    document.querySelectorAll('.sidebar-item').forEach(function (item) {
      item.classList.toggle('active', item.getAttribute('data-page') === pageId);
      item.setAttribute('aria-current', item.getAttribute('data-page') === pageId ? 'page' : '');
    });
    var page = document.getElementById('page-' + pageId);
    if (page) {
      page.removeAttribute('hidden');
    }
    if (pageId === 'list-info') {
      fillFilterListnameSelect();
      fillFilterIndustrySelect();
      fillFilterResearchGrid();
      fillFilterCallResultList();
      fillFilterOperatorSelects();
    }
    if (pageId === 'list-results') {
      applyFilter();
      renderListTable();
      updateFilteredCount();
    }
    if (pageId === 'sys-info') {
      renderSysInfoOperators();
      renderSysInfoListBlock();
      renderSysInfoIndustryBlock();
    }
    if (pageId === 'sys-groups') {
      renderGroupList();
    }
    if (pageId === 'caller-select') {
      syncCallerSelectModeUI();
      fillCallerSelectGroupDropdown();
      renderCallerSelectResult();
    }
    if (pageId === 'caller') {
      fillCallerExtractListnameAndIndustryDropdowns();
      syncCallerExtractFromListInfoFilter();
      buildCallerCompanyForm();
      buildCallerResearchForm();
      loadCallerCurrent();
      fillCallStatusSelect();
      fillCallerExtractCallResultList();
      fillCallerMemoTemplateSelect();
      renderCallerExtractResult();
      updateCallerRecallSummary();
      renderCallerRecallList();
    }
    if (pageId === 'recall-list') {
      renderRecallListPage();
    }
    if (pageId === 'sys-item-customize') {
      renderItemCustomizeBasicList();
      renderItemCustomizeResearchList();
      renderCallStatusList();
      renderMemoTemplateList();
    }
    if (pageId === 'csv-import') {
      initImportPage();
    }
    if (pageId === 'csv-export') {
      fillExportFilterDropdowns();
      initExportPage();
    }
    if (pageId === 'analysis-overview' || pageId === 'analysis-personal' || pageId === 'analysis-area' || pageId === 'analysis') {
      fillAnalysisFilterDropdowns();
      setAnalysisDefaultDates();
      if (pageId === 'analysis-overview') renderAnalysisOverview();
      if (pageId === 'analysis-personal') renderAnalysisPersonal();
      if (pageId === 'analysis-area') renderAnalysisArea();
      if (pageId === 'analysis') renderAnalysisList();
    }
    if (pageId === 'delete-lists') {
      updateDeletePageCounts();
    }
  }

  function renderItemCustomizeRow(prefix, field, index, total) {
    var id = field.id || '';
    var label = field.label || '';
    var type = field.type || 'text';
    var options = (typeof field.options === 'string' ? field.options : (field.options || []).join(',')) || '';
    var typeOptions = [
      { value: 'text', label: 'テキスト' },
      { value: 'tel', label: '電話番号' },
      { value: 'url', label: 'URL' },
      { value: 'address', label: '住所' },
      { value: 'address_aerial', label: '住所・航空画像' },
      { value: 'date', label: '日付' },
      { value: 'time', label: '時間' },
      { value: 'email', label: 'メール' },
      { value: 'number', label: '数値' },
      { value: 'textarea', label: '長文' },
      { value: 'checkbox', label: 'チェックボックス' },
      { value: 'select', label: '選択' }
    ];
    var typeSelectHtml = typeOptions.map(function (o) { return '<option value="' + o.value + '"' + (type === o.value ? ' selected' : '') + '>' + o.label + '</option>'; }).join('');
    var optInput = type === 'select' ? '<input type="text" class="item-options" placeholder="選択肢をカンマ区切り" value="' + escapeHtml(options) + '">' : '';
    return '<div class="item-customize-row" data-id="' + escapeHtml(id) + '" data-index="' + index + '">' +
      '<input type="text" class="item-label" value="' + escapeHtml(label) + '" placeholder="項目名">' +
      '<select class="item-type">' + typeSelectHtml + '</select>' +
      optInput +
      '<div class="item-order">' +
      '<button type="button" class="btn btn-secondary btn-sm btn-order" data-action="up" aria-label="上へ">↑</button>' +
      '<button type="button" class="btn btn-secondary btn-sm btn-order" data-action="down" aria-label="下へ">↓</button>' +
      '<button type="button" class="btn btn-danger btn-sm btn-remove" aria-label="削除">削除</button>' +
      '</div></div>';
  }

  function renderItemCustomizeBasicList() {
    var listEl = document.getElementById('item-customize-basic-list');
    if (!listEl) return;
    var config = getItemCustomizeBasic();
    listEl.innerHTML = config.map(function (field, i) {
      return renderItemCustomizeRow('basic', field, i, config.length);
    }).join('');
    listEl.querySelectorAll('.item-type').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var row = this.closest('.item-customize-row');
        if (!row) return;
        var isSelect = this.value === 'select';
        var next = row.querySelector('.item-options');
        if (isSelect && !next) {
          var opt = document.createElement('input');
          opt.type = 'text';
          opt.className = 'item-options';
          opt.placeholder = '選択肢をカンマ区切り';
          row.insertBefore(opt, row.querySelector('.item-order'));
        } else if (!isSelect && next) next.remove();
      });
    });
  }

  function getItemCustomizeResearchSelectedIndex() {
    var sel = document.getElementById('item-customize-research-item-select');
    if (!sel) return -1;
    var v = sel.value;
    return v === '' ? -1 : parseInt(v, 10);
  }

  function renderItemCustomizeResearchSelected() {
    var config = getItemCustomizeResearch();
    var idx = getItemCustomizeResearchSelectedIndex();
    var titleInput = document.getElementById('item-customize-research-title-input');
    var titleBtn = document.getElementById('item-customize-research-title-btn');
    var tbody = document.getElementById('item-customize-research-options-tbody');
    var tableWrap = document.querySelector('.item-customize-research-table-wrap');
    var optionsTable = document.getElementById('item-customize-research-options-table');
    var emptyMsg = document.getElementById('item-customize-research-options-empty');
    var nonSelectMsg = document.getElementById('item-customize-research-non-select-msg');
    var deleteBtn = document.getElementById('item-customize-research-option-delete');
    var checkAll = document.getElementById('item-customize-research-options-check-all');
    if (!titleInput || !tbody) return;
    if (idx < 0 || idx >= config.length) {
      titleInput.value = '';
      titleInput.disabled = true;
      if (titleBtn) titleBtn.disabled = true;
      tbody.innerHTML = '';
      if (tableWrap) tableWrap.classList.add('hidden');
      if (optionsTable) optionsTable.classList.add('hidden');
      if (emptyMsg) emptyMsg.classList.add('hidden');
      if (nonSelectMsg) { nonSelectMsg.classList.remove('hidden'); nonSelectMsg.textContent = 'リサーチ項目を選択してください。'; }
      return;
    }
    var item = config[idx];
    titleInput.value = item.label || '';
    titleInput.disabled = false;
    if (titleBtn) titleBtn.disabled = false;
    if (item.type !== 'select') {
      tbody.innerHTML = '';
      if (tableWrap) tableWrap.classList.add('hidden');
      if (optionsTable) optionsTable.classList.add('hidden');
      if (emptyMsg) emptyMsg.classList.add('hidden');
      if (nonSelectMsg) { nonSelectMsg.classList.remove('hidden'); nonSelectMsg.textContent = 'この項目は選択肢型ではありません。'; }
      if (deleteBtn) deleteBtn.disabled = true;
      return;
    }
    if (tableWrap) tableWrap.classList.remove('hidden');
    if (optionsTable) optionsTable.classList.remove('hidden');
    if (nonSelectMsg) nonSelectMsg.classList.add('hidden');
    var opts = Array.isArray(item.options) ? item.options : [];
    tbody.innerHTML = opts.map(function (opt, i) {
      return '<tr data-option-index="' + i + '">' +
        '<td class="col-check"><input type="checkbox" class="item-customize-research-option-cb" aria-label="選択" data-option-index="' + i + '"></td>' +
        '<td class="col-id">' + (opt.id || '') + '</td>' +
        '<td class="col-content"><input type="text" class="item-customize-research-opt-content" value="' + escapeHtml(opt.content || '') + '" data-option-index="' + i + '"></td>' +
        '<td class="col-order"><input type="number" class="item-customize-research-opt-order" value="' + (opt.order != null ? opt.order : i + 1) + '" min="1" data-option-index="' + i + '"></td>' +
        '</tr>';
    }).join('');
    if (emptyMsg) emptyMsg.classList.toggle('hidden', opts.length > 0);
    if (deleteBtn) deleteBtn.disabled = true;
    if (checkAll) checkAll.checked = false;
    tbody.querySelectorAll('.item-customize-research-option-cb').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var any = tbody.querySelectorAll('.item-customize-research-option-cb:checked').length > 0;
        if (deleteBtn) deleteBtn.disabled = !any;
      });
    });
    var moveUpBtn = document.getElementById('item-customize-research-item-move-up');
    var moveDownBtn = document.getElementById('item-customize-research-item-move-down');
    var itemDeleteBtn = document.getElementById('item-customize-research-item-delete');
    if (moveUpBtn) moveUpBtn.disabled = idx <= 0;
    if (moveDownBtn) moveDownBtn.disabled = idx < 0 || idx >= config.length - 1;
    if (itemDeleteBtn) itemDeleteBtn.disabled = idx < 0;
  }

  function renderItemCustomizeResearchList() {
    var selectEl = document.getElementById('item-customize-research-item-select');
    if (!selectEl) return;
    var config = getItemCustomizeResearch();
    selectEl.innerHTML = config.map(function (item, i) {
      return '<option value="' + i + '">' + escapeHtml(item.label || '項目' + (i + 1)) + '</option>';
    }).join('');
    selectEl.value = config.length > 0 ? '0' : '';
    var presetEl = document.getElementById('item-customize-research-add-preset');
    if (presetEl) {
      presetEl.innerHTML = '<option value="new">新規項目</option>' +
        DEFAULT_ITEM_CUSTOMIZE_RESEARCH.map(function (item, i) {
          return '<option value="' + i + '">' + escapeHtml(item.label || '項目' + (i + 1)) + '</option>';
        }).join('');
    }
    renderItemCustomizeResearchSelected();
  }

  function renderMemoTemplateList() {
    var tbody = document.getElementById('item-customize-memo-tbody');
    var emptyEl = document.getElementById('item-customize-memo-empty');
    if (!tbody) return;
    var list = getMemoTemplates();
    if (list.length === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = list.map(function (t) {
      var preview = (t.content || '').slice(0, 80);
      if ((t.content || '').length > 80) preview += '…';
      return '<tr data-memo-template-id="' + escapeHtml(t.id) + '">' +
        '<td class="col-title">' + escapeHtml(t.title || '') + '</td>' +
        '<td class="col-tag">' + escapeHtml(t.tag || '') + '</td>' +
        '<td class="col-content-preview">' + escapeHtml(preview) + '</td>' +
        '<td class="col-op">' +
        '<button type="button" class="btn btn-secondary btn-sm memo-template-edit" data-id="' + escapeHtml(t.id) + '" aria-label="編集">編集</button> ' +
        '<button type="button" class="btn btn-danger btn-sm memo-template-delete" data-id="' + escapeHtml(t.id) + '" aria-label="削除">削除</button>' +
        '</td></tr>';
    }).join('');
    tbody.querySelectorAll('.memo-template-edit').forEach(function (btn) {
      btn.addEventListener('click', openMemoTemplateEditModal);
    });
    tbody.querySelectorAll('.memo-template-delete').forEach(function (btn) {
      btn.addEventListener('click', deleteMemoTemplateById);
    });
  }

  function openMemoTemplateEditModal(e) {
    var id = e.target.getAttribute('data-id');
    var list = getMemoTemplates();
    var t = list.find(function (x) { return x.id === id; });
    if (!t) return;
    currentMemoTemplateEditId = id;
    document.getElementById('modal-memo-template-title').textContent = 'テンプレートを編集';
    document.getElementById('memo-template-title-input').value = t.title || '';
    document.getElementById('memo-template-tag-input').value = t.tag || '';
    document.getElementById('memo-template-content-input').value = t.content || '';
    var modal = document.getElementById('modal-memo-template');
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }

  function openMemoTemplateAddModal() {
    currentMemoTemplateEditId = null;
    document.getElementById('modal-memo-template-title').textContent = 'テンプレートを追加';
    document.getElementById('memo-template-title-input').value = '';
    document.getElementById('memo-template-tag-input').value = '';
    document.getElementById('memo-template-content-input').value = '';
    var modal = document.getElementById('modal-memo-template');
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeMemoTemplateModal() {
    var modal = document.getElementById('modal-memo-template');
    if (modal) {
      modal.classList.add('hidden');
      modal.setAttribute('aria-hidden', 'true');
    }
  }

  function saveMemoTemplateFromModal() {
    var title = document.getElementById('memo-template-title-input').value.trim();
    var tag = document.getElementById('memo-template-tag-input').value.trim();
    var content = document.getElementById('memo-template-content-input').value;
    var list = getMemoTemplates();
    if (currentMemoTemplateEditId !== null) {
      var idx = list.findIndex(function (x) { return x.id === currentMemoTemplateEditId; });
      if (idx >= 0) {
        list[idx].title = title || '無題';
        list[idx].tag = tag;
        list[idx].content = content;
        saveMemoTemplates(list);
      }
    } else {
      list.push({
        id: 'memo_tpl_' + Date.now(),
        title: title || '無題',
        tag: tag,
        content: content
      });
      saveMemoTemplates(list);
    }
    closeMemoTemplateModal();
    renderMemoTemplateList();
  }

  function deleteMemoTemplateById(e) {
    var id = e.target.getAttribute('data-id');
    if (!id) return;
    var list = getMemoTemplates().filter(function (x) { return x.id !== id; });
    saveMemoTemplates(list);
    renderMemoTemplateList();
  }

  function renderCallStatusList() {
    var tbody = document.getElementById('item-customize-status-tbody');
    var emptyEl = document.getElementById('item-customize-status-empty');
    var deleteBtn = document.getElementById('call-status-delete-btn');
    var checkAll = document.getElementById('call-status-check-all');
    if (!tbody) return;
    var list = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    if (list.length === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (deleteBtn) deleteBtn.disabled = true;
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = list.map(function (item, i) {
      return '<tr data-status-id="' + escapeHtml(item.id) + '">' +
        '<td class="col-check"><input type="checkbox" class="call-status-row-cb" data-id="' + escapeHtml(item.id) + '" aria-label="選択"></td>' +
        '<td class="col-id">' + escapeHtml(item.id) + '</td>' +
        '<td class="col-content"><input type="text" class="call-status-content" value="' + escapeHtml(item.content || '') + '" data-id="' + escapeHtml(item.id) + '" placeholder="内容"></td>' +
        '<td class="col-order"><input type="number" class="call-status-order" value="' + (item.order != null ? item.order : i + 1) + '" min="1" data-id="' + escapeHtml(item.id) + '"></td>' +
        '</tr>';
    }).join('');
    if (deleteBtn) deleteBtn.disabled = true;
    if (checkAll) checkAll.checked = false;
    tbody.querySelectorAll('.call-status-row-cb').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var any = tbody.querySelectorAll('.call-status-row-cb:checked').length > 0;
        if (deleteBtn) deleteBtn.disabled = !any;
      });
    });
  }

  function collectItemCustomizeRows(listEl, prefix) {
    if (!listEl) return [];
    var rows = listEl.querySelectorAll('.item-customize-row');
    var config = [];
    rows.forEach(function (row, i) {
      var labelEl = row.querySelector('.item-label');
      var typeEl = row.querySelector('.item-type');
      var optEl = row.querySelector('.item-options');
      var id = row.getAttribute('data-id') || (prefix + '_' + (i + 1));
      config.push({
        id: id,
        label: labelEl ? labelEl.value.trim() || '項目' + (i + 1) : '項目' + (i + 1),
        type: typeEl ? typeEl.value : 'text',
        options: typeEl && typeEl.value === 'select' && optEl ? optEl.value.trim() : ''
      });
    });
    return config;
  }

  var LIST_DISPLAY_COLUMNS = ['name', 'phone', 'listname', 'industry', 'createdAt', 'updatedAt'];

  function renderListTable() {
    var tbody = document.getElementById('list-tbody');
    var emptyMsg = document.getElementById('empty-message');
    var tableWrap = document.getElementById('list-table-wrap');
    if (!tbody) return;
    var list = currentFilteredLists.length ? currentFilteredLists : applyFilter();
    if (list.length === 0) {
      tbody.innerHTML = '';
      if (tableWrap) tableWrap.classList.add('hidden');
      if (emptyMsg) emptyMsg.classList.remove('hidden');
      return;
    }
    if (tableWrap) tableWrap.classList.remove('hidden');
    if (emptyMsg) emptyMsg.classList.add('hidden');
    tbody.innerHTML = list.map(function (row) {
      var cells = LIST_DISPLAY_COLUMNS.map(function (c) {
        var val = row[c] || '';
        if (c === 'createdAt' || c === 'updatedAt') {
          val = val ? val.slice(0, 10) : '';
        }
        return '<td>' + escapeHtml(val) + '</td>';
      }).join('');
      return '<tr data-list-id="' + escapeHtml(row.id) + '">' + cells + '<td class="col-detail"><button type="button" class="btn btn-primary btn-detail" data-detail-id="' + escapeHtml(row.id) + '">詳細</button></td></tr>';
    }).join('');
    tbody.querySelectorAll('tr[data-list-id]').forEach(function (tr) {
      tr.addEventListener('click', function (e) {
        if (e.target.classList.contains('btn-detail') || e.target.closest('.btn-detail')) {
          return;
        }
        var id = tr.getAttribute('data-list-id');
        if (id) openDetailModal(id);
      });
    });
    tbody.querySelectorAll('.btn-detail').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-detail-id');
        if (id) openDetailFullPage(id);
      });
    });
  }

  function updateFilteredCount() {
    var num = document.getElementById('filtered-count-num');
    var delNum = document.getElementById('delete-count-num');
    var count = currentFilteredLists.length;
    if (num) num.textContent = count;
    if (delNum) delNum.textContent = count;
  }

  function buildDetailFieldHtml(prefix, field) {
    var id = prefix + '-' + field.id;
    var name = field.id;
    if (field.type === 'checkbox') {
      return '<div class="caller-form-field"><label><input type="checkbox" id="' + id + '" name="' + name + '"> ' + escapeHtml(field.label) + '</label></div>';
    }
    if (field.type === 'select') {
      var opts = field.options;
      var list = Array.isArray(opts) ? opts.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (o) { return o.content; }) : (typeof opts === 'string' ? opts.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : []);
      var optHtml = '<option value="">選択してください</option>' + list.map(function (o) { return '<option value="' + escapeHtml(o) + '">' + escapeHtml(o) + '</option>'; }).join('');
      return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><select id="' + id + '" name="' + name + '">' + optHtml + '</select></div>';
    }
    if (field.type === 'textarea') {
      return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><textarea id="' + id + '" name="' + name + '" rows="2"></textarea></div>';
    }
    var inputType = 'text';
    if (field.type === 'url' || field.type === 'tel' || field.type === 'email' || field.type === 'number' || field.type === 'date' || field.type === 'time') {
      inputType = field.type;
    }
    var placeholder = field.type === 'address_aerial' ? '住所・画像URL' : '';
    return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><input type="' + inputType + '" id="' + id + '" name="' + name + '"' + (placeholder ? ' placeholder="' + escapeHtml(placeholder) + '"' : '') + '></div>';
  }

  function buildDetailModalForms() {
    var basicForm = document.getElementById('basic-form');
    var researchForm = document.getElementById('research-form');
    var callStatusForm = document.getElementById('call-status-form');
    if (!basicForm || !researchForm || !callStatusForm) return;
    var basicConfig = getItemCustomizeBasic();
    var researchConfig = getItemCustomizeResearch();
    var statusOpts = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    basicForm.innerHTML = basicConfig.map(function (f) { return buildDetailFieldHtml('detail-basic', f); }).join('');
    researchForm.innerHTML = researchConfig.map(function (f) { return buildDetailFieldHtml('detail-research', f); }).join('');
    var statusHtml = '<div class="caller-form-field"><label for="detail-status-callResult">架電結果</label><select id="detail-status-callResult" name="callResult"><option value="">選択してください</option>' +
      statusOpts.map(function (o) {
        var c = (o.content || '').trim();
        return c ? '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>' : '';
      }).filter(Boolean).join('') +
      '</select></div>' +
      '<div class="caller-form-field"><label for="detail-status-recallDate">再コール日</label><input type="date" id="detail-status-recallDate" name="recallDate"></div>' +
      '<div class="caller-form-field"><label for="detail-status-recallTime">再コール時間</label><input type="time" id="detail-status-recallTime" name="recallTime"></div>';
    callStatusForm.innerHTML = statusHtml;
  }

  function populateDetailModalForms(list) {
    var basicConfig = getItemCustomizeBasic();
    var researchConfig = getItemCustomizeResearch();
    function setValue(prefix, field, value) {
      var el = document.getElementById(prefix + '-' + field.id);
      if (!el) return;
      if (field.type === 'checkbox') el.checked = !!value;
      else el.value = value != null ? value : '';
    }
    basicConfig.forEach(function (f) { setValue('detail-basic', f, list[f.id]); });
    researchConfig.forEach(function (f) { setValue('detail-research', f, list[f.id]); });
    var callResultEl = document.getElementById('detail-status-callResult');
    var recallDateEl = document.getElementById('detail-status-recallDate');
    var recallTimeEl = document.getElementById('detail-status-recallTime');
    if (callResultEl) callResultEl.value = list.callResult || '';
    if (recallDateEl) recallDateEl.value = list.recallDate || '';
    if (recallTimeEl) {
      var rt = list.recallTime;
      recallTimeEl.value = (rt != null && String(rt).trim()) ? String(rt).replace(/^(\d{1,2}):(\d{1,2})$/, function (m, h, min) { return (h.length === 1 ? '0' : '') + h + ':' + (min.length === 1 ? '0' : '') + min; }) : '';
    }
  }

  function saveDetailModalFormsToList(list) {
    var basicConfig = getItemCustomizeBasic();
    var researchConfig = getItemCustomizeResearch();
    function getValue(prefix, field) {
      var el = document.getElementById(prefix + '-' + field.id);
      if (!el) return '';
      if (field.type === 'checkbox') return el.checked ? '1' : '';
      return el.value || '';
    }
    basicConfig.forEach(function (f) { list[f.id] = getValue('detail-basic', f); });
    researchConfig.forEach(function (f) { list[f.id] = getValue('detail-research', f); });
    var callResultEl = document.getElementById('detail-status-callResult');
    var recallDateEl = document.getElementById('detail-status-recallDate');
    var recallTimeEl = document.getElementById('detail-status-recallTime');
    if (callResultEl) list.callResult = callResultEl.value || '';
    if (recallDateEl) list.recallDate = recallDateEl.value || '';
    if (recallTimeEl) list.recallTime = recallTimeEl.value || '';
  }

  function renderDetailCallHistoryTable(list) {
    var tbody = document.getElementById('call-history-tbody');
    if (!tbody) return;
    var history = (list.callHistory || []).slice();
    tbody.innerHTML = history.map(function (h, i) {
      var recallStr = [h.recallDate, h.recallTime].filter(Boolean).join(' ') || '—';
      var comment = h.comment != null ? escapeHtml(h.comment) : '';
      return '<tr><td></td><td>' + escapeHtml(h.date || '') + '</td><td>' + escapeHtml(h.time || '') + '</td><td>' + escapeHtml(h.operator || '') + '</td><td>' + escapeHtml(h.result || '') + '</td><td>' + escapeHtml(recallStr) + '</td><td>' + comment + '</td><td></td></tr>';
    }).join('');
  }

  function openDetailModal(listId) {
    currentDetailId = listId;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === listId; });
    if (!list) return;
    var modal = document.getElementById('detail-modal');
    if (!modal) return;
    buildDetailModalForms();
    populateDetailModalForms(list);
    document.getElementById('detail-updated').textContent = list.updatedAt || '';
    document.getElementById('detail-listname').textContent = list.listname || '';
    document.getElementById('detail-industry').textContent = list.industry || '';
    document.getElementById('detail-memo').value = list.memo || '';
    renderDetailCallHistoryTable(list);
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
  }

  function closeDetailModal() {
    if (currentDetailId) {
      var lists = getLists();
      var list = lists.find(function (l) { return l.id === currentDetailId; });
      if (list) {
        saveDetailModalFormsToList(list);
        list.memo = document.getElementById('detail-memo').value || '';
        list.updatedAt = new Date().toLocaleDateString('ja-JP');
        saveLists(lists);
      }
      currentDetailId = null;
    }
    var modal = document.getElementById('detail-modal');
    if (modal) {
      modal.setAttribute('aria-hidden', 'true');
      modal.style.display = 'none';
    }
  }

  var currentDetailFullId = null;

  function openDetailFullPage(listId) {
    currentDetailFullId = listId;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === listId; });
    if (!list) return;
    buildDetailFullForms();
    fillDetailFullStatusSelect();
    fillDetailFullRecallTimeSelects();
    populateDetailFullForms(list);
    document.getElementById('detail-full-memo').value = list.memo || '';
    var phoneDisplay = document.getElementById('detail-full-phone-display');
    if (phoneDisplay) phoneDisplay.textContent = list.phone || '—';
    var statusSel = document.getElementById('detail-full-status-select');
    if (statusSel) statusSel.value = list.callResult || '';
    var recallDateEl = document.getElementById('detail-full-recall-date');
    if (recallDateEl) recallDateEl.value = list.recallDate || '';
    setDetailFullRecallTimeValue(list.recallTime || '');
    renderDetailFullCallHistory(list);
    showPage('list-detail');
  }

  function buildDetailFullForms() {
    var basicFields = getItemCustomizeBasic();
    var researchFields = getItemCustomizeResearch();
    var basicBlock1 = document.getElementById('detail-full-basic-block-1');
    var basicBlock2 = document.getElementById('detail-full-basic-block-2');
    if (basicBlock1) basicBlock1.innerHTML = basicFields.filter(function (f, i) { return i < Math.ceil(basicFields.length / 2); }).map(function (f) { return buildDetailFieldHtml('detail-full-basic', f); }).join('');
    if (basicBlock2) basicBlock2.innerHTML = basicFields.filter(function (f, i) { return i >= Math.ceil(basicFields.length / 2); }).map(function (f) { return buildDetailFieldHtml('detail-full-basic', f); }).join('');
    var researchBlock1 = document.getElementById('detail-full-research-block-1');
    var researchBlock2 = document.getElementById('detail-full-research-block-2');
    if (researchBlock1) researchBlock1.innerHTML = researchFields.filter(function (f, i) { return i < Math.ceil(researchFields.length / 2); }).map(function (f) { return buildDetailFieldHtml('detail-full-research', f); }).join('');
    if (researchBlock2) researchBlock2.innerHTML = researchFields.filter(function (f, i) { return i >= Math.ceil(researchFields.length / 2); }).map(function (f) { return buildDetailFieldHtml('detail-full-research', f); }).join('');
  }

  function fillDetailFullStatusSelect() {
    var sel = document.getElementById('detail-full-status-select');
    if (!sel) return;
    var list = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    sel.innerHTML = '<option value="">選択してください</option>' + list.map(function (o) {
      var content = (o.content || '').trim();
      if (!content) return '';
      return '<option value="' + escapeHtml(content) + '">' + escapeHtml(content) + '</option>';
    }).filter(Boolean).join('');
  }

  function fillDetailFullRecallTimeSelects() {
    var hourSel = document.getElementById('detail-full-recall-hour');
    var minuteSel = document.getElementById('detail-full-recall-minute');
    if (!hourSel || !minuteSel) return;
    var hourOpts = ['<option value="">—</option>'];
    for (var h = 0; h <= 24; h++) {
      hourOpts.push('<option value="' + h + '">' + h + '</option>');
    }
    hourSel.innerHTML = hourOpts.join('');
    var minuteOpts = ['<option value="">—</option>'];
    for (var m = 0; m < 60; m += 5) {
      minuteOpts.push('<option value="' + m + '">' + (m < 10 ? '0' : '') + m + '</option>');
    }
    minuteSel.innerHTML = minuteOpts.join('');
  }

  function getDetailFullRecallTimeValue() {
    var hourEl = document.getElementById('detail-full-recall-hour');
    var minuteEl = document.getElementById('detail-full-recall-minute');
    if (!hourEl || !minuteEl) return '';
    var h = hourEl.value;
    var m = minuteEl.value;
    if (h === '' || m === '') return '';
    var hour = parseInt(h, 10);
    var min = parseInt(m, 10);
    return (hour < 10 ? '0' : '') + hour + ':' + (min < 10 ? '0' : '') + min;
  }

  function setDetailFullRecallTimeValue(value) {
    var hourEl = document.getElementById('detail-full-recall-hour');
    var minuteEl = document.getElementById('detail-full-recall-minute');
    if (!hourEl || !minuteEl) return;
    if (!value || typeof value !== 'string') {
      hourEl.value = '';
      minuteEl.value = '';
      return;
    }
    var parts = value.trim().split(/[:\s]+/);
    var h = parts[0] != null ? parseInt(parts[0], 10) : NaN;
    var m = parts[1] != null ? parseInt(parts[1], 10) : 0;
    var m5 = Math.round(m / 5) * 5;
    if (m5 >= 60) m5 = 55;
    if (m5 < 0) m5 = 0;
    if (!isNaN(h) && h >= 0 && h <= 24) hourEl.value = String(h);
    else hourEl.value = '';
    minuteEl.value = String(m5);
  }

  function applyDetailFullRecallPreset(preset) {
    var dateEl = document.getElementById('detail-full-recall-date');
    if (preset === 'clear') {
      if (dateEl) dateEl.value = '';
      setDetailFullRecallTimeValue('');
      return;
    }
    if (preset === '30m' || preset === '1h' || preset === '2h') {
      var target = new Date();
      var add = preset === '30m' ? 30 : preset === '1h' ? 60 : 120;
      target.setMinutes(target.getMinutes() + add);
      if (dateEl) {
        var y = target.getFullYear();
        var mo = target.getMonth() + 1;
        var day = target.getDate();
        dateEl.value = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (day < 10 ? '0' : '') + day;
      }
      var h = target.getHours();
      var m = target.getMinutes();
      var m5 = Math.round(m / 5) * 5;
      if (m5 >= 60) { m5 = 0; h += 1; }
      if (h >= 24) { h = 0; }
      setDetailFullRecallTimeValue(h + ':' + m5);
      return;
    }
    var d = new Date();
    var y = d.getFullYear();
    var mo = d.getMonth() + 1;
    var day = d.getDate();
    var today = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (day < 10 ? '0' : '') + day;
    if (dateEl) dateEl.value = today;
    setDetailFullRecallTimeValue(preset);
  }

  function populateDetailFullForms(list) {
    var basicFields = getItemCustomizeBasic();
    var researchFields = getItemCustomizeResearch();
    basicFields.forEach(function (field) {
      var el = document.getElementById('detail-full-basic-' + field.id);
      if (!el) return;
      var val = list[field.id] != null ? list[field.id] : list['basic_' + field.id];
      if (field.type === 'checkbox') {
        el.checked = val === 'true' || val === true;
      } else {
        el.value = val != null ? String(val) : '';
      }
    });
    researchFields.forEach(function (field) {
      var el = document.getElementById('detail-full-research-' + field.id);
      if (!el) return;
      var val = list[field.id] != null ? list[field.id] : list['research_' + field.id];
      if (field.type === 'checkbox') {
        el.checked = val === 'true' || val === true;
      } else {
        el.value = val != null ? String(val) : '';
      }
    });
  }

  function saveDetailFullForms() {
    if (!currentDetailFullId) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    var basicFields = getItemCustomizeBasic();
    var researchFields = getItemCustomizeResearch();
    basicFields.forEach(function (field) {
      var el = document.getElementById('detail-full-basic-' + field.id);
      if (!el) return;
      if (field.type === 'checkbox') {
        list[field.id] = el.checked ? 'true' : 'false';
      } else {
        list[field.id] = el.value || '';
      }
    });
    researchFields.forEach(function (field) {
      var el = document.getElementById('detail-full-research-' + field.id);
      if (!el) return;
      if (field.type === 'checkbox') {
        list[field.id] = el.checked ? 'true' : 'false';
      } else {
        list[field.id] = el.value || '';
      }
    });
    var statusSel = document.getElementById('detail-full-status-select');
    if (statusSel) list.callResult = statusSel.value || '';
    var recallDateEl = document.getElementById('detail-full-recall-date');
    if (recallDateEl) list.recallDate = recallDateEl.value || '';
    list.recallTime = getDetailFullRecallTimeValue() || '';
    list.memo = document.getElementById('detail-full-memo').value || '';
    list.updatedAt = new Date().toLocaleDateString('ja-JP');
    saveLists(lists);
    showToast('保存しました');
  }

  function renderDetailFullCallHistory(list) {
    var tbody = document.getElementById('detail-full-call-history-tbody');
    if (!tbody) return;
    var history = list.callHistory || [];
    if (history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #999;">履歴がありません</td></tr>';
      return;
    }
    tbody.innerHTML = history.map(function (h, idx) {
      return '<tr><td>' + (idx + 1) + '</td><td>' + escapeHtml(h.date || '') + '</td><td>' + escapeHtml(h.time || '') + '</td><td>' + escapeHtml(h.operator || '') + '</td><td>' + escapeHtml(h.result || '') + '</td><td>' + escapeHtml(h.recallDate || '') + ' ' + escapeHtml(h.recallTime || '') + '</td><td>' + escapeHtml(h.comment || '') + '</td></tr>';
    }).join('');
  }

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = document.getElementById('login-id').value.trim();
    document.getElementById('login-overlay').classList.add('hidden');
    document.querySelector('.topbar').classList.remove('hidden');
    document.querySelector('.app').classList.remove('hidden');
    var topbarUser = document.getElementById('topbar-user');
    if (topbarUser) topbarUser.textContent = id || 'ユーザー';
    fillFilterListnameSelect();
    fillFilterIndustrySelect();
    applyFilter();
    renderListTable();
    updateFilteredCount();
  });

  document.getElementById('admin-login-btn').addEventListener('click', function () {
    var id = document.getElementById('admin-login-id').value.trim();
    document.getElementById('login-overlay').classList.add('hidden');
    document.querySelector('.topbar').classList.remove('hidden');
    document.querySelector('.app').classList.remove('hidden');
    var topbarUser = document.getElementById('topbar-user');
    if (topbarUser) topbarUser.textContent = id || '管理者';
    fillFilterListnameSelect();
    fillFilterIndustrySelect();
    applyFilter();
    renderListTable();
    updateFilteredCount();
  });

  document.querySelectorAll('.login-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.login-tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      document.getElementById('login-form').classList.toggle('hidden', tab.getAttribute('data-tab') !== 'user');
      document.getElementById('admin-login-form').classList.toggle('hidden', tab.getAttribute('data-tab') !== 'admin');
    });
  });

  document.getElementById('topbar-logout').addEventListener('click', function () {
    document.getElementById('login-overlay').classList.remove('hidden');
    document.querySelector('.topbar').classList.add('hidden');
    document.querySelector('.app').classList.add('hidden');
  });

  document.querySelectorAll('.sidebar-group-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.closest('.sidebar-group');
      if (group) group.classList.toggle('open');
    });
  });

  document.querySelectorAll('.sidebar-item').forEach(function (item) {
    item.addEventListener('click', function () {
      var pageId = item.getAttribute('data-page');
      if (pageId) showPage(pageId);
    });
  });

  (function initItemCustomize() {
    var basicList = document.getElementById('item-customize-basic-list');
    var basicAdd = document.getElementById('item-customize-basic-add');
    var basicForm = document.getElementById('form-item-customize-basic');

    if (basicAdd) {
      basicAdd.addEventListener('click', function () {
        var config = getItemCustomizeBasic();
        config.push({ id: 'basic_new_' + Date.now(), label: '新規項目', type: 'text', options: '' });
        saveItemCustomizeBasic(config);
        renderItemCustomizeBasicList();
      });
    }
    if (basicForm) {
      basicForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var config = collectItemCustomizeRows(basicList, 'basic');
        saveItemCustomizeBasic(config);
        renderItemCustomizeBasicList();
      });
    }

    function handleRowAction(listEl, getConfig, saveConfig, renderList, action, row) {
      var config = getConfig().slice();
      var rows = listEl ? listEl.querySelectorAll('.item-customize-row') : [];
      var idx = -1;
      for (var i = 0; i < rows.length; i++) { if (rows[i] === row) { idx = i; break; } }
      if (idx < 0) return;
      if (action === 'up' && idx > 0) {
        var t = config[idx]; config[idx] = config[idx - 1]; config[idx - 1] = t;
      } else if (action === 'down' && idx < config.length - 1) {
        var t = config[idx]; config[idx] = config[idx + 1]; config[idx + 1] = t;
      } else if (action === 'remove') {
        config.splice(idx, 1);
      }
      saveConfig(config);
      renderList();
    }

    if (basicList) {
      basicList.addEventListener('click', function (e) {
        var btn = e.target.closest('.btn-order, .btn-remove');
        if (!btn) return;
        var row = btn.closest('.item-customize-row');
        if (!row) return;
        var action = btn.getAttribute('data-action') || (btn.classList.contains('btn-remove') ? 'remove' : null);
        if (!action) return;
        handleRowAction(basicList, getItemCustomizeBasic, saveItemCustomizeBasic, renderItemCustomizeBasicList, action, row);
      });
    }

    var researchSelect = document.getElementById('item-customize-research-item-select');
    var researchTitleBtn = document.getElementById('item-customize-research-title-btn');
    var researchTitleInput = document.getElementById('item-customize-research-title-input');
    var researchOptionAdd = document.getElementById('item-customize-research-option-add');
    var researchOptionUpdate = document.getElementById('item-customize-research-option-update');
    var researchOptionDelete = document.getElementById('item-customize-research-option-delete');
    var researchOptionsCheckAll = document.getElementById('item-customize-research-options-check-all');
    var researchOptionsTbody = document.getElementById('item-customize-research-options-tbody');
    var researchAddItem = document.getElementById('item-customize-research-add-item');

    if (researchSelect) {
      researchSelect.addEventListener('change', renderItemCustomizeResearchSelected);
    }
    if (researchTitleBtn && researchTitleInput) {
      researchTitleBtn.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length) return;
        config[idx].label = researchTitleInput.value.trim() || config[idx].label || '項目';
        saveItemCustomizeResearch(config);
        var opt = researchSelect.options[idx];
        if (opt) opt.text = config[idx].label;
      });
    }
    if (researchOptionAdd) {
      researchOptionAdd.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length) return;
        var item = config[idx];
        if (item.type !== 'select') return;
        if (!Array.isArray(item.options)) item.options = [];
        var maxId = 0;
        var maxOrder = 0;
        item.options.forEach(function (o) {
          if (o.id != null && o.id > maxId) maxId = o.id;
          if (o.order != null && o.order > maxOrder) maxOrder = o.order;
        });
        item.options.push({ id: maxId + 1, content: '', order: maxOrder + 1 });
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchSelected();
      });
    }
    if (researchOptionUpdate) {
      researchOptionUpdate.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length) return;
        var item = config[idx];
        if (item.type !== 'select' || !researchOptionsTbody) return;
        var rows = researchOptionsTbody.querySelectorAll('tr');
        var opts = [];
        rows.forEach(function (row, i) {
          var contentEl = row.querySelector('.item-customize-research-opt-content');
          var orderEl = row.querySelector('.item-customize-research-opt-order');
          var optIndex = parseInt(row.getAttribute('data-option-index'), 10);
          var existing = item.options[optIndex];
          opts.push({
            id: existing ? existing.id : i + 1,
            content: contentEl ? contentEl.value.trim() : '',
            order: orderEl ? parseInt(orderEl.value, 10) || (i + 1) : i + 1
          });
        });
        item.options = opts.sort(function (a, b) { return a.order - b.order; });
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchSelected();
      });
    }
    if (researchOptionDelete && researchOptionsTbody) {
      researchOptionDelete.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length) return;
        var item = config[idx];
        if (item.type !== 'select' || !Array.isArray(item.options)) return;
        var checked = researchOptionsTbody.querySelectorAll('.item-customize-research-option-cb:checked');
        var toRemove = [];
        checked.forEach(function (cb) {
          toRemove.push(parseInt(cb.getAttribute('data-option-index'), 10));
        });
        if (toRemove.length === 0) return;
        item.options = item.options.filter(function (_, i) { return toRemove.indexOf(i) === -1; });
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchSelected();
      });
    }
    if (researchOptionsCheckAll && researchOptionsTbody) {
      researchOptionsCheckAll.addEventListener('change', function () {
        var checked = this.checked;
        researchOptionsTbody.querySelectorAll('.item-customize-research-option-cb').forEach(function (cb) { cb.checked = checked; });
        var deleteBtn = document.getElementById('item-customize-research-option-delete');
        if (deleteBtn) deleteBtn.disabled = !checked;
      });
    }
    if (researchOptionsTbody) {
      researchOptionsTbody.addEventListener('change', function (e) {
        if (!e.target.classList.contains('item-customize-research-option-cb')) return;
        var any = researchOptionsTbody.querySelectorAll('.item-customize-research-option-cb:checked').length > 0;
        var deleteBtn = document.getElementById('item-customize-research-option-delete');
        if (deleteBtn) deleteBtn.disabled = !any;
      });
    }
    if (researchAddItem) {
      researchAddItem.addEventListener('click', function () {
        var presetEl = document.getElementById('item-customize-research-add-preset');
        var presetVal = presetEl ? presetEl.value : 'new';
        var config = getItemCustomizeResearch();
        var newItem;
        if (presetVal === 'new') {
          newItem = { id: 'research_new_' + Date.now(), label: '新規項目', type: 'select', options: [] };
        } else {
          var presetIdx = parseInt(presetVal, 10);
          var preset = DEFAULT_ITEM_CUSTOMIZE_RESEARCH[presetIdx];
          if (!preset) return;
          newItem = {
            id: (preset.id || 'research') + '_' + Date.now(),
            label: preset.label || '項目',
            type: preset.type || 'text',
            options: Array.isArray(preset.options) ? JSON.parse(JSON.stringify(preset.options)) : []
          };
        }
        config.push(newItem);
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchList();
        if (researchSelect) researchSelect.value = String(config.length - 1);
        renderItemCustomizeResearchSelected();
      });
    }
    var researchItemMoveUp = document.getElementById('item-customize-research-item-move-up');
    var researchItemMoveDown = document.getElementById('item-customize-research-item-move-down');
    var researchItemDelete = document.getElementById('item-customize-research-item-delete');
    if (researchItemMoveUp) {
      researchItemMoveUp.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx <= 0 || idx >= config.length) return;
        var t = config[idx]; config[idx] = config[idx - 1]; config[idx - 1] = t;
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchList();
        if (researchSelect) researchSelect.value = String(idx - 1);
        renderItemCustomizeResearchSelected();
      });
    }
    if (researchItemMoveDown) {
      researchItemMoveDown.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length - 1) return;
        var t = config[idx]; config[idx] = config[idx + 1]; config[idx + 1] = t;
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchList();
        if (researchSelect) researchSelect.value = String(idx + 1);
        renderItemCustomizeResearchSelected();
      });
    }
    if (researchItemDelete) {
      researchItemDelete.addEventListener('click', function () {
        var idx = getItemCustomizeResearchSelectedIndex();
        var config = getItemCustomizeResearch();
        if (idx < 0 || idx >= config.length) return;
        config.splice(idx, 1);
        saveItemCustomizeResearch(config);
        renderItemCustomizeResearchList();
        if (researchSelect) researchSelect.value = config.length > 0 ? String(Math.min(idx, config.length - 1)) : '';
        renderItemCustomizeResearchSelected();
      });
    }
    var memoTemplateAddBtn = document.getElementById('memo-template-add-btn');
    if (memoTemplateAddBtn) {
      memoTemplateAddBtn.addEventListener('click', openMemoTemplateAddModal);
    }
    var modalMemoTemplateSave = document.getElementById('modal-memo-template-save');
    if (modalMemoTemplateSave) {
      modalMemoTemplateSave.addEventListener('click', saveMemoTemplateFromModal);
    }
    var modalMemoTemplate = document.getElementById('modal-memo-template');
    if (modalMemoTemplate) {
      modalMemoTemplate.querySelectorAll('.modal-close, .modal-cancel').forEach(function (el) {
        el.addEventListener('click', closeMemoTemplateModal);
      });
      modalMemoTemplate.querySelectorAll('.modal-backdrop').forEach(function (el) {
        el.addEventListener('click', closeMemoTemplateModal);
      });
    }
    var callStatusDeleteBtn = document.getElementById('call-status-delete-btn');
    var callStatusUpdateBtn = document.getElementById('call-status-update-btn');
    var callStatusAddBtn = document.getElementById('call-status-add-btn');
    var callStatusCheckAll = document.getElementById('call-status-check-all');
    if (callStatusCheckAll) {
      callStatusCheckAll.addEventListener('change', function () {
        var tbody = document.getElementById('item-customize-status-tbody');
        var deleteBtn = document.getElementById('call-status-delete-btn');
        if (!tbody || !deleteBtn) return;
        var checked = this.checked;
        tbody.querySelectorAll('.call-status-row-cb').forEach(function (cb) { cb.checked = checked; });
        deleteBtn.disabled = !checked;
      });
    }
    if (callStatusDeleteBtn) {
      callStatusDeleteBtn.addEventListener('click', function () {
        var tbody = document.getElementById('item-customize-status-tbody');
        if (!tbody) return;
        var checked = tbody.querySelectorAll('.call-status-row-cb:checked');
        var toRemove = [];
        checked.forEach(function (cb) { toRemove.push(cb.getAttribute('data-id')); });
        if (toRemove.length === 0) return;
        var list = getCallStatusOptions().filter(function (x) { return toRemove.indexOf(x.id) === -1; });
        saveCallStatusOptions(list);
        renderCallStatusList();
        fillCallStatusSelect();
        fillCallerExtractCallResultList();
      });
    }
    if (callStatusUpdateBtn) {
      callStatusUpdateBtn.addEventListener('click', function () {
        var tbody = document.getElementById('item-customize-status-tbody');
        if (!tbody) return;
        var rows = tbody.querySelectorAll('tr[data-status-id]');
        var list = [];
        rows.forEach(function (row) {
          var id = row.getAttribute('data-status-id');
          var contentEl = row.querySelector('.call-status-content');
          var orderEl = row.querySelector('.call-status-order');
          list.push({
            id: id,
            content: contentEl ? contentEl.value.trim() : '',
            order: orderEl ? parseInt(orderEl.value, 10) || 1 : 1
          });
        });
        list = list.sort(function (a, b) { return a.order - b.order; });
        saveCallStatusOptions(list);
        renderCallStatusList();
        fillCallStatusSelect();
        fillCallerExtractCallResultList();
      });
    }
    if (callStatusAddBtn) {
      callStatusAddBtn.addEventListener('click', function () {
        var list = getCallStatusOptions();
        var maxOrder = 0;
        list.forEach(function (x) { if ((x.order || 0) > maxOrder) maxOrder = x.order; });
        list.push({ id: 'status_' + Date.now(), content: '', order: maxOrder + 1 });
        saveCallStatusOptions(list);
        renderCallStatusList();
      });
    }
  })();

  (function initSidebarHover() {
    var sidebar = document.getElementById('sidebar');
    var hoverZone = document.getElementById('sidebar-hover-zone');
    if (!sidebar) return;
    var collapseTimer = null;
    function expand() {
      if (collapseTimer) clearTimeout(collapseTimer);
      collapseTimer = null;
      sidebar.classList.remove('sidebar-collapsed');
    }
    function scheduleCollapse() {
      collapseTimer = setTimeout(function () {
        sidebar.classList.add('sidebar-collapsed');
        collapseTimer = null;
      }, 300);
    }
    sidebar.addEventListener('mouseenter', expand);
    sidebar.addEventListener('mouseleave', scheduleCollapse);
    if (hoverZone) {
      hoverZone.addEventListener('mouseenter', expand);
      hoverZone.addEventListener('mouseleave', scheduleCollapse);
    }
  })();

  var filterToggle = document.getElementById('filter-toggle');
  if (filterToggle) {
    filterToggle.addEventListener('click', function () {
      var wrap = document.getElementById('filter-form-wrap');
      this.classList.toggle('collapsed');
      if (wrap) wrap.style.display = wrap.style.display === 'none' ? '' : 'none';
    });
  }

  function saveListInfoFilterState() {
    function cb(id) {
      var el = document.getElementById(id);
      return el ? el.checked : false;
    }
    function val(id) {
      var el = document.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    }
    var state = {
      usePhone: cb('filter-use-phone'),
      useListname: cb('filter-use-listname'),
      useIndustry: cb('filter-use-industry'),
      useName: cb('filter-use-name'),
      useHoliday: cb('filter-use-holiday'),
      useUrl: cb('filter-use-url'),
      useAddress: cb('filter-use-address'),
      useHours: cb('filter-use-hours'),
      useCutprice: cb('filter-use-cutprice'),
      useStaff: cb('filter-use-staff'),
      useMedia: cb('filter-use-media'),
      useNumber: cb('filter-use-number'),
      useOperator: cb('filter-use-operator'),
      phone: val('filter-phone'),
      listname: val('filter-listname'),
      industry: val('filter-industry'),
      name: val('filter-name'),
      holiday: val('filter-holiday'),
      url: val('filter-url'),
      address: val('filter-address'),
      hours: val('filter-hours'),
      cutprice: val('filter-cutprice'),
      staff: val('filter-staff'),
      media: val('filter-media'),
      number: val('filter-number'),
      operator: val('filter-operator')
    };
    try {
      localStorage.setItem(STORAGE_LIST_INFO_FILTER_STATE, JSON.stringify(state));
    } catch (e) {}
  }

  function syncCallerExtractFromListInfoFilter() {
    var state = null;
    try {
      var data = localStorage.getItem(STORAGE_LIST_INFO_FILTER_STATE);
      state = data ? JSON.parse(data) : null;
    } catch (e) {}
    if (!state) return;
    function setCb(id, checked) {
      var el = document.getElementById(id);
      if (el) el.checked = !!checked;
    }
    function setVal(id, v) {
      var el = document.getElementById(id);
      if (el) el.value = v != null ? String(v) : '';
    }
    setCb('caller-extract-use-phone', state.usePhone);
    setVal('caller-extract-phone', state.phone);
    setCb('caller-extract-use-listname', state.useListname);
    if (state.listname) {
      var listEl = document.getElementById('caller-extract-listname-list');
      if (listEl) {
        listEl.querySelectorAll('input[name="caller-extract-listname-cb"]').forEach(function (cb) { cb.checked = cb.value === state.listname; });
      }
    }
    setCb('caller-extract-use-industry', state.useIndustry);
    setVal('caller-extract-industry', state.industry);
    setCb('caller-extract-use-name', state.useName);
    setVal('caller-extract-name', state.name);
    setCb('caller-extract-use-holiday', state.useHoliday);
    setVal('caller-extract-holiday', state.holiday);
    setCb('caller-extract-use-url', state.useUrl);
    setVal('caller-extract-url', state.url);
    setCb('caller-extract-use-address', state.useAddress);
    setVal('caller-extract-address', state.address);
    setCb('caller-extract-use-hours', state.useHours);
    setVal('caller-extract-hours', state.hours);
    setCb('caller-extract-use-cutprice', state.useCutprice);
    setVal('caller-extract-cutprice', state.cutprice);
    setCb('caller-extract-use-staff', state.useStaff);
    setVal('caller-extract-staff', state.staff);
    setCb('caller-extract-use-media', state.useMedia);
    setVal('caller-extract-media', state.media);
    setCb('caller-extract-use-number', state.useNumber);
    setVal('caller-extract-number', state.number);
    setCb('caller-extract-use-operator', state.useOperator);
    if (state.operator) {
      var ops = getOperators();
      var op = ops.find(function (o) { return (o.name || '').indexOf(state.operator) !== -1; });
      if (op) {
        setVal('caller-operator-value', op.id);
        var nameEl = document.getElementById('caller-operator-selected-name');
        if (nameEl) nameEl.textContent = op.name;
        var selEl = document.getElementById('caller-operator-selected');
        if (selEl) selEl.classList.remove('hidden');
        var searchEl = document.getElementById('caller-operator-search');
        if (searchEl) searchEl.value = '';
      }
    }
    updateCallerExtractListnameTrigger();
  }

  document.getElementById('filter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    applyFilter();
    saveListInfoFilterState();
    showPage('list-results');
  });

  document.getElementById('filter-reset').addEventListener('click', function () {
    document.querySelectorAll('#filter-form input[type="checkbox"]').forEach(function (cb) { cb.checked = false; });
    document.querySelectorAll('#filter-form input[type="text"]').forEach(function (inp) { inp.value = ''; });
    document.querySelectorAll('#filter-form input[type="date"]').forEach(function (inp) { inp.value = ''; });
    document.querySelectorAll('#filter-form input[type="time"]').forEach(function (inp) { inp.value = ''; });
    document.querySelectorAll('#filter-form input[type="number"]').forEach(function (inp) { inp.value = ''; });
    var listnameSelect = document.getElementById('filter-listname');
    if (listnameSelect) listnameSelect.value = '';
    var industrySelect = document.getElementById('filter-industry');
    if (industrySelect) industrySelect.value = '';
    var operatorSelect = document.getElementById('filter-operator');
    if (operatorSelect) operatorSelect.value = '';
    var lastHistoryOpSelect = document.getElementById('filter-last-history-op');
    if (lastHistoryOpSelect) lastHistoryOpSelect.value = '';
    document.querySelectorAll('#filter-research-grid select').forEach(function (sel) { sel.value = ''; });
    var sortKeyEl = document.getElementById('filter-sort-key');
    if (sortKeyEl) sortKeyEl.value = '';
    var orderRadios = document.querySelectorAll('input[name="filter-sort-order"]');
    orderRadios.forEach(function (r) { r.checked = r.value === 'asc'; });
    applyFilter();
  });

  document.getElementById('back-to-search-btn').addEventListener('click', function () {
    showPage('list-info');
  });

  document.getElementById('back-to-results-btn').addEventListener('click', function () {
    showPage('list-results');
  });

  document.getElementById('detail-full-save-btn').addEventListener('click', function () {
    saveDetailFullForms();
  });

  document.getElementById('detail-full-copy').addEventListener('click', function () {
    if (!currentDetailFullId) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    var text = '名前: ' + (list.name || '') + '\n電話番号: ' + (list.phone || '') + '\n住所: ' + (list.address || '');
    navigator.clipboard.writeText(text).then(function () {
      showToast('クリップボードにコピーしました');
    }).catch(function () {
      showToast('コピーに失敗しました');
    });
  });

  document.getElementById('detail-full-dnc').addEventListener('click', function () {
    if (!currentDetailFullId) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    if (!confirm('「' + (list.name || list.phone) + '」を架電禁止に追加しますか？')) return;
    var dnc = getDncList();
    if (dnc.some(function (d) { return d.phone === list.phone; })) {
      showToast('すでに架電禁止リストに登録されています');
      return;
    }
    dnc.push({ id: generateId(), phone: list.phone, name: list.name, addedAt: new Date().toISOString() });
    saveDncList(dnc);
    list.doNotCall = 'true';
    saveLists(lists);
    showToast('架電禁止リストに追加しました');
  });

  document.getElementById('detail-full-delete').addEventListener('click', function () {
    if (!currentDetailFullId) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    if (!confirm('「' + (list.name || list.phone) + '」を削除しますか？')) return;
    var filtered = lists.filter(function (l) { return l.id !== currentDetailFullId; });
    saveLists(filtered);
    currentDetailFullId = null;
    showToast('削除しました');
    showPage('list-results');
    applyFilter();
    renderListTable();
    updateFilteredCount();
  });

  document.getElementById('detail-full-memo-add-date').addEventListener('click', function () {
    var memo = document.getElementById('detail-full-memo');
    if (!memo) return;
    var date = new Date().toLocaleDateString('ja-JP');
    memo.value += (memo.value ? '\n' : '') + date + ' ';
    memo.focus();
  });

  document.getElementById('detail-full-memo-add-operator').addEventListener('click', function () {
    var memo = document.getElementById('detail-full-memo');
    if (!memo) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    var op = list.operator || '';
    memo.value += (memo.value ? '\n' : '') + op + ' ';
    memo.focus();
  });

  document.getElementById('detail-full-memo-clear').addEventListener('click', function () {
    if (!confirm('メモをクリアしますか？')) return;
    document.getElementById('detail-full-memo').value = '';
  });

  document.getElementById('detail-full-basic-block-prev').addEventListener('click', function () {
    var block1 = document.getElementById('detail-full-basic-block-1');
    var block2 = document.getElementById('detail-full-basic-block-2');
    if (block1 && block2) {
      if (!block1.classList.contains('hidden')) {
        block1.classList.add('hidden');
        block2.classList.remove('hidden');
      } else {
        block1.classList.remove('hidden');
        block2.classList.add('hidden');
      }
    }
  });

  document.getElementById('detail-full-basic-block-next').addEventListener('click', function () {
    var block1 = document.getElementById('detail-full-basic-block-1');
    var block2 = document.getElementById('detail-full-basic-block-2');
    if (block1 && block2) {
      if (!block1.classList.contains('hidden')) {
        block1.classList.add('hidden');
        block2.classList.remove('hidden');
      } else {
        block1.classList.remove('hidden');
        block2.classList.add('hidden');
      }
    }
  });

  document.getElementById('detail-full-research-block-prev').addEventListener('click', function () {
    var block1 = document.getElementById('detail-full-research-block-1');
    var block2 = document.getElementById('detail-full-research-block-2');
    if (block1 && block2) {
      if (!block1.classList.contains('hidden')) {
        block1.classList.add('hidden');
        block2.classList.remove('hidden');
      } else {
        block1.classList.remove('hidden');
        block2.classList.add('hidden');
      }
    }
  });

  document.getElementById('detail-full-research-block-next').addEventListener('click', function () {
    var block1 = document.getElementById('detail-full-research-block-1');
    var block2 = document.getElementById('detail-full-research-block-2');
    if (block1 && block2) {
      if (!block1.classList.contains('hidden')) {
        block1.classList.add('hidden');
        block2.classList.remove('hidden');
      } else {
        block1.classList.remove('hidden');
        block2.classList.add('hidden');
      }
    }
  });

  document.getElementById('detail-full-register-result-btn').addEventListener('click', function () {
    if (!currentDetailFullId) return;
    saveDetailFullForms();
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === currentDetailFullId; });
    if (!list) return;
    if (!list.callHistory) list.callHistory = [];
    var status = document.getElementById('detail-full-status-select').value;
    var recallDate = document.getElementById('detail-full-recall-date').value;
    var recallTime = getDetailFullRecallTimeValue();
    var topbarUser = document.getElementById('topbar-user');
    list.callHistory.push({
      date: new Date().toLocaleDateString('ja-JP'),
      time: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
      operator: topbarUser ? topbarUser.textContent : '',
      result: status,
      recallDate: recallDate,
      recallTime: recallTime,
      comment: ''
    });
    list.callResult = status;
    list.recallDate = recallDate;
    list.recallTime = recallTime;
    list.updatedAt = new Date().toLocaleDateString('ja-JP');
    saveLists(lists);
    renderDetailFullCallHistory(list);
    showToast('架電結果を登録しました');
  });

  document.querySelectorAll('.detail-full-recall-preset-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = btn.getAttribute('data-recall-preset');
      if (preset) applyDetailFullRecallPreset(preset);
    });
  });

  function splitCsvRows(text) {
    var rows = [];
    var cur = '';
    var inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (c === '"') {
        inQuotes = !inQuotes;
        cur += c;
      } else if ((c === '\n' || c === '\r') && !inQuotes) {
        if (cur.trim().length) rows.push(cur);
        cur = '';
        if (c === '\r' && text[i + 1] === '\n') i++;
      } else {
        cur += c;
      }
    }
    if (cur.trim().length) rows.push(cur);
    return rows;
  }

  function parseCsvLine(line) {
    var result = [];
    var cur = '';
    var inQuotes = false;
    for (var i = 0; i < line.length; i++) {
      var c = line[i];
      if (c === '"') {
        inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        result.push(cur);
        cur = '';
      } else if ((c === '\n' || c === '\r') && !inQuotes) {
        result.push(cur);
        cur = '';
        break;
      } else {
        cur += c;
      }
    }
    result.push(cur);
    return result;
  }

  function parseCsv(text) {
    if (text.length && text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    var lines = splitCsvRows(text);
    if (lines.length < 2) return [];
    var headers = parseCsvLine(lines[0]);
    var rows = [];
    for (var i = 1; i < lines.length; i++) {
      var cells = parseCsvLine(lines[i]);
      var row = { id: generateId(), callHistory: [] };
      headers.forEach(function (h, j) {
        var val = cells[j] != null ? cells[j] : '';
        row[h] = val;
        var headerNorm = h.replace(/^\uFEFF/, '').trim();
        var key = CSV_HEADER_TO_KEY[headerNorm] || CSV_HEADER_TO_KEY[h];
        if (key) row[key] = val;
      });
      if (!row.updatedAt && row['更新日']) row.updatedAt = row['更新日'];
      if (row.updatedAt === undefined || row.updatedAt === '') row.updatedAt = '';
      rows.push(row);
    }
    return rows;
  }

  var importPendingRows = [];

  function showImportStep(step) {
    [1, 2, 3].forEach(function (s) {
      var content = document.getElementById('import-step' + s + '-content');
      var stepEl = document.getElementById('import-step-' + s);
      if (content) content.classList.toggle('hidden', s !== step);
      if (stepEl) stepEl.classList.toggle('import-step-current', s === step);
    });
    if (step === 2) {
      var confirmNum = document.getElementById('import-confirm-num');
      if (confirmNum) confirmNum.textContent = importPendingRows.length;
    }
    if (step === 3) {
      var msg = document.getElementById('import-complete-message');
      if (msg) msg.textContent = importPendingRows.length + ' 件をインポートしました。';
    }
  }

  function initImportPage() {
    importPendingRows = [];
    var fileDisplay = document.getElementById('csv-file-display');
    var fileInput = document.getElementById('csv-input');
    if (fileDisplay) fileDisplay.value = '';
    if (fileInput) fileInput.value = '';
    showImportStep(1);
  }

  function importCsvFile(file) {
    if (!file || (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv')) {
      showToast('CSVファイルを選択してください');
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      var rows = parseCsv(reader.result);
      importPendingRows = rows;
      showImportStep(2);
    };
    reader.readAsText(file, 'UTF-8');
  }

  document.getElementById('csv-trigger').addEventListener('click', function () {
    document.getElementById('csv-input').click();
  });

  document.getElementById('csv-input').addEventListener('change', function () {
    var file = this.files[0];
    var display = document.getElementById('csv-file-display');
    if (file) {
      if (display) display.value = file.name;
    } else {
      if (display) display.value = '';
    }
  });

  document.getElementById('csv-upload-btn').addEventListener('click', function () {
    var fileInput = document.getElementById('csv-input');
    var file = fileInput && fileInput.files[0];
    if (!file) {
      showToast('CSVファイルを選択してください');
      return;
    }
    importCsvFile(file);
  });

  (function () {
    var area = document.getElementById('csv-import-area');
    if (!area) return;
    var dragCount = 0;
    area.addEventListener('dragenter', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer.types.indexOf('Files') === -1) return;
      dragCount += 1;
      area.classList.add('drag-over');
      e.dataTransfer.dropEffect = 'copy';
    });
    area.addEventListener('dragover', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer.types.indexOf('Files') === -1) return;
      area.classList.add('drag-over');
      e.dataTransfer.dropEffect = 'copy';
    });
    area.addEventListener('dragleave', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (!area.contains(e.relatedTarget)) {
        dragCount = 0;
        area.classList.remove('drag-over');
      }
    });
    area.addEventListener('drop', function (e) {
      e.preventDefault();
      e.stopPropagation();
      dragCount = 0;
      area.classList.remove('drag-over');
      var files = e.dataTransfer.files;
      if (!files || files.length === 0) return;
      var file = files[0];
      if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
        showToast('CSVファイルのみドロップできます');
        return;
      }
      var display = document.getElementById('csv-file-display');
      if (display) display.value = file.name;
      importCsvFile(file);
    });
  })();

  document.getElementById('import-confirm-back').addEventListener('click', function () {
    initImportPage();
  });

  document.getElementById('import-execute-btn').addEventListener('click', function () {
    if (importPendingRows.length === 0) {
      showToast('インポートするデータがありません');
      return;
    }
    var lists = getLists();
    lists = lists.concat(importPendingRows);
    saveLists(lists);
    showImportStep(3);
    showToast('インポートしました: ' + importPendingRows.length + ' 件');
    applyFilter();
    renderListTable();
    updateFilteredCount();
    renderCallerExtractResult();
  });

  document.getElementById('import-complete-back').addEventListener('click', function () {
    initImportPage();
  });

  document.getElementById('template-download').addEventListener('click', function (e) {
    e.preventDefault();
    var headers = LIST_COLUMNS.join(',');
    var blob = new Blob(['\uFEFF' + headers + '\n'], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'list-template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('テンプレートCSVをダウンロードしました');
  });

  var exportFilteredLists = [];

  function fillExportFilterDropdowns() {
    var listnames = getListNameOrder();
    var industries = getIndustryOrder();
    var ops = getOperators();
    var listnameSel = document.getElementById('export-filter-listname');
    var industrySel = document.getElementById('export-filter-industry');
    var opSel = document.getElementById('export-filter-operator');
    if (listnameSel) listnameSel.innerHTML = '<option value="">指定無し</option>' + listnames.map(function (n) { return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>'; }).join('');
    if (industrySel) industrySel.innerHTML = '<option value="">指定無し</option>' + industries.map(function (n) { return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>'; }).join('');
    if (opSel) opSel.innerHTML = '<option value="">指定無し</option>' + ops.map(function (o) { var n = (o.name || o.id || '').toString(); return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>'; }).join('');
  }

  function applyExportFilter() {
    var lists = getLists();
    var useListname = document.getElementById('export-use-listname') && document.getElementById('export-use-listname').checked;
    var useIndustry = document.getElementById('export-use-industry') && document.getElementById('export-use-industry').checked;
    var usePhone = document.getElementById('export-use-phone') && document.getElementById('export-use-phone').checked;
    var useOperator = document.getElementById('export-use-operator') && document.getElementById('export-use-operator').checked;
    var listnameVal = document.getElementById('export-filter-listname') ? document.getElementById('export-filter-listname').value : '';
    var industryVal = document.getElementById('export-filter-industry') ? document.getElementById('export-filter-industry').value : '';
    var phoneVal = document.getElementById('export-filter-phone') ? document.getElementById('export-filter-phone').value.trim() : '';
    var operatorVal = document.getElementById('export-filter-operator') ? document.getElementById('export-filter-operator').value : '';
    if (!useListname && !useIndustry && !usePhone && !useOperator) {
      exportFilteredLists = lists.slice();
      return;
    }
    exportFilteredLists = lists.filter(function (list) {
      if (useListname && listnameVal && list.listname !== listnameVal) return false;
      if (useIndustry && industryVal && list.industry !== industryVal) return false;
      if (usePhone && phoneVal && (!list.phone || String(list.phone).indexOf(phoneVal) === -1)) return false;
      if (useOperator && operatorVal && list.operator !== operatorVal) return false;
      return true;
    });
  }

  function renderExportBreakdown() {
    var byListname = {};
    var byIndustry = {};
    exportFilteredLists.forEach(function (list) {
      var ln = list.listname || '（未設定）';
      var ind = list.industry || '（未設定）';
      byListname[ln] = (byListname[ln] || 0) + 1;
      byIndustry[ind] = (byIndustry[ind] || 0) + 1;
    });
    var listnameUl = document.getElementById('export-breakdown-listname');
    var industryUl = document.getElementById('export-breakdown-industry');
    if (listnameUl) listnameUl.innerHTML = Object.keys(byListname).sort().map(function (k) { return '<li>' + escapeHtml(k) + ' (' + byListname[k] + '件)</li>'; }).join('');
    if (industryUl) industryUl.innerHTML = Object.keys(byIndustry).sort().map(function (k) { return '<li>' + escapeHtml(k) + ' (' + byIndustry[k] + '件)</li>'; }).join('');
    var totalEl = document.getElementById('export-total-num');
    if (totalEl) totalEl.textContent = exportFilteredLists.length;
  }

  function showExportStep(step) {
    [1, 2, 3].forEach(function (s) {
      var content = document.getElementById('export-step' + s + '-content');
      var stepEl = document.getElementById('export-step-' + s);
      if (content) content.classList.toggle('hidden', s !== step);
      if (stepEl) stepEl.classList.toggle('export-step-current', s === step);
    });
    if (step === 2) {
      var confirmNum = document.getElementById('export-confirm-num');
      if (confirmNum) confirmNum.textContent = exportFilteredLists.length;
    }
    if (step === 3) {
      var msg = document.getElementById('export-complete-message');
      if (msg) msg.textContent = exportFilteredLists.length + ' 件をエクスポートしました。';
    }
  }

  function initExportPage() {
    applyExportFilter();
    renderExportBreakdown();
    showExportStep(1);
  }

  document.getElementById('export-filter-reset').addEventListener('click', function () {
    document.getElementById('export-use-listname').checked = false;
    document.getElementById('export-use-industry').checked = false;
    document.getElementById('export-use-phone').checked = false;
    document.getElementById('export-use-operator').checked = false;
    var listnameSel = document.getElementById('export-filter-listname');
    var industrySel = document.getElementById('export-filter-industry');
    var phoneInp = document.getElementById('export-filter-phone');
    var opSel = document.getElementById('export-filter-operator');
    if (listnameSel) listnameSel.value = '';
    if (industrySel) industrySel.value = '';
    if (phoneInp) phoneInp.value = '';
    if (opSel) opSel.value = '';
    initExportPage();
  });

  document.getElementById('export-apply-filter').addEventListener('click', function () {
    applyExportFilter();
    renderExportBreakdown();
    showToast('リストを更新しました: ' + exportFilteredLists.length + ' 件');
  });

  document.getElementById('export-to-confirm').addEventListener('click', function () {
    applyExportFilter();
    if (exportFilteredLists.length === 0) {
      showToast('エクスポート対象が0件です。条件を変更してください。');
      return;
    }
    showExportStep(2);
  });

  document.getElementById('export-confirm-back').addEventListener('click', function () {
    showExportStep(1);
  });

  document.getElementById('export-execute-btn').addEventListener('click', function () {
    if (exportFilteredLists.length === 0) {
      showToast('エクスポートするデータがありません');
      return;
    }
    var headers = LIST_COLUMNS.join(',');
    var rows = exportFilteredLists.map(function (row) {
      return LIST_COLUMNS.map(function (c) {
        var v = row[c];
        if (v == null) return '';
        var s = String(v);
        if (s.indexOf(',') !== -1 || s.indexOf('"') !== -1) return '"' + s.replace(/"/g, '""') + '"';
        return s;
      }).join(',');
    }).join('\n');
    var blob = new Blob(['\uFEFF' + headers + '\n' + rows], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'list-export.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showExportStep(3);
    showToast('CSVファイルを出力しました: ' + exportFilteredLists.length + ' 件');
  });

  document.getElementById('export-complete-back').addEventListener('click', function () {
    showExportStep(1);
  });

  var pendingDeleteScope = null;

  document.getElementById('delete-btn').addEventListener('click', function () {
    var scope = document.querySelector('input[name="delete-scope"]:checked');
    var scopeVal = scope ? scope.value : 'all';
    var targetCount = scopeVal === 'all' ? getLists().length : scopeVal === 'filtered' ? currentFilteredLists.length : deleteSearchResultLists.length;
    if (targetCount === 0 && scopeVal !== 'all') {
      showToast(scopeVal === 'search' ? '検索を実行するか、検索条件を入力してください。' : '絞り込み結果が0件です。');
      return;
    }
    if (!confirm('本当に ' + targetCount + ' 件を削除してよろしいですか？')) return;
    pendingDeleteScope = scopeVal;
    var modal = document.getElementById('modal-delete-admin-password');
    var input = document.getElementById('delete-admin-password-input');
    var errEl = document.getElementById('delete-password-error');
    if (input) input.value = '';
    if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
    if (modal) { modal.classList.remove('hidden'); modal.setAttribute('aria-hidden', 'false'); }
    if (input) input.focus();
  });

  document.getElementById('delete-confirm-with-password').addEventListener('click', function () {
    var input = document.getElementById('delete-admin-password-input');
    var errEl = document.getElementById('delete-password-error');
    var entered = input ? input.value : '';
    var expected = getAdminDeletePassword();
    if (entered !== expected) {
      if (errEl) { errEl.textContent = 'パスワードが正しくありません。'; errEl.classList.remove('hidden'); }
      return;
    }
    if (errEl) errEl.classList.add('hidden');
    var scopeVal = pendingDeleteScope || 'all';
    var lists = getLists();
    var toRemove = scopeVal === 'filtered' ? currentFilteredLists : scopeVal === 'search' ? deleteSearchResultLists : lists;
    var ids = toRemove.map(function (l) { return l.id; });
    lists = lists.filter(function (l) { return ids.indexOf(l.id) === -1; });
    saveLists(lists);
    currentFilteredLists = applyFilter();
    deleteSearchResultLists = deleteSearchResultLists.filter(function (l) { return ids.indexOf(l.id) === -1; });
    renderListTable();
    updateFilteredCount();
    updateDeletePageCounts();
    var modal = document.getElementById('modal-delete-admin-password');
    if (modal) { modal.classList.add('hidden'); modal.setAttribute('aria-hidden', 'true'); }
    pendingDeleteScope = null;
    var resultEl = document.getElementById('delete-result');
    if (resultEl) { resultEl.textContent = toRemove.length + ' 件削除しました'; resultEl.classList.remove('hidden'); }
  });

  var deletePasswordModal = document.getElementById('modal-delete-admin-password');
  if (deletePasswordModal) {
    deletePasswordModal.querySelectorAll('.modal-close, .modal-cancel').forEach(function (el) {
      el.addEventListener('click', function () {
        deletePasswordModal.classList.add('hidden');
        deletePasswordModal.setAttribute('aria-hidden', 'true');
        pendingDeleteScope = null;
      });
    });
    deletePasswordModal.querySelectorAll('.modal-backdrop').forEach(function (el) {
      el.addEventListener('click', function () {
        deletePasswordModal.classList.add('hidden');
        deletePasswordModal.setAttribute('aria-hidden', 'true');
        pendingDeleteScope = null;
      });
    });
  }

  document.getElementById('delete-search-btn').addEventListener('click', function () {
    applyDeleteSearch();
    updateDeletePageCounts();
    var searchRadio = document.querySelector('input[name="delete-scope"][value="search"]');
    if (deleteSearchResultLists.length > 0 && searchRadio) searchRadio.checked = true;
    updateDeletePageCounts();
  });

  document.querySelectorAll('input[name="delete-scope"]').forEach(function (radio) {
    radio.addEventListener('change', updateDeletePageCounts);
  });

  function renderDncTable() {
    var dnc = getDncList();
    var tbody = document.getElementById('dnc-tbody');
    var emptyEl = document.getElementById('dnc-empty');
    if (!tbody) return;
    if (dnc.length === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = dnc.map(function (item) {
      return '<tr><td>' + escapeHtml(item.phone) + '</td><td>' + escapeHtml(item.memo) + '</td><td>' + escapeHtml(item.date) + '</td><td><button type="button" class="btn btn-danger btn-sm dnc-delete" data-phone="' + escapeHtml(item.phone) + '">削除</button></td></tr>';
    }).join('');
    tbody.querySelectorAll('.dnc-delete').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var phone = btn.getAttribute('data-phone');
        var arr = getDncList().filter(function (x) { return x.phone !== phone; });
        saveDncList(arr);
        renderDncTable();
      });
    });
  }

  document.getElementById('dnc-add-btn').addEventListener('click', function () {
    var phone = document.getElementById('dnc-phone-input').value.trim();
    var memo = document.getElementById('dnc-memo-input').value.trim();
    if (!phone) return;
    var arr = getDncList();
    arr.push({ phone: phone, memo: memo, date: new Date().toLocaleDateString('ja-JP') });
    saveDncList(arr);
    document.getElementById('dnc-phone-input').value = '';
    document.getElementById('dnc-memo-input').value = '';
    renderDncTable();
  });

  function seedDefaultOperatorsIfEmpty() {
    var ops = getOperators();
    if (ops.length > 0) return;
    var seed = DEFAULT_OPERATOR_NAMES.map(function (n) {
      return { id: generateId(), name: n };
    });
    saveOperators(seed);
  }

  function renderSysInfoListBlock() {
    var lists = getLists();
    var byName = {};
    lists.forEach(function (row) {
      var ln = String(row.listname || '').trim();
      if (!ln) return;
      byName[ln] = (byName[ln] || 0) + 1;
    });
    var order = getListNameOrder();
    if (order.length === 0) {
      order = Object.keys(byName).sort(function (a, b) { return a.localeCompare(b, 'ja'); });
      if (order.length > 0) saveListNameOrder(order);
    } else {
      var added = [];
      Object.keys(byName).forEach(function (name) {
        if (order.indexOf(name) === -1) added.push(name);
      });
      added.sort(function (a, b) { return a.localeCompare(b, 'ja'); });
      if (added.length > 0) {
        order = order.concat(added);
        saveListNameOrder(order);
      }
    }
    var rows = order.map(function (name, i) {
      return { order: i + 1, name: name, count: byName[name] || 0 };
    });
    var tbody = document.getElementById('sys-info-list-tbody');
    var emptyEl = document.getElementById('sys-info-list-empty');
    if (!tbody) return;
    if (rows.length === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = rows.map(function (r, i) {
      return '<tr draggable="true" data-listname="' + escapeHtml(r.name) + '" data-index="' + i + '" class="sys-info-list-row">' +
        '<td class="sys-info-list-order">' + escapeHtml(String(r.order)) + '</td>' +
        '<td>' + escapeHtml(r.name) + '</td>' +
        '<td>' + escapeHtml(String(r.count)) + '</td>' +
        '<td><button type="button" class="btn btn-danger btn-sm sys-info-list-delete-btn" data-listname="' + escapeHtml(r.name) + '">削除</button></td></tr>';
    }).join('');

    tbody.querySelectorAll('.sys-info-list-delete-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var name = btn.getAttribute('data-listname');
        if (!name || !confirm('「' + name + '」を並び順から削除しますか？')) return;
        var order = getListNameOrder().filter(function (n) { return n !== name; });
        saveListNameOrder(order);
        renderSysInfoListBlock();
        showToast('削除しました');
      });
    });

    var dragSrcIndex = null;
    tbody.querySelectorAll('.sys-info-list-row').forEach(function (tr) {
      tr.setAttribute('draggable', 'true');
      tr.addEventListener('dragstart', function (e) {
        dragSrcIndex = parseInt(tr.getAttribute('data-index'), 10);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(dragSrcIndex));
        tr.classList.add('sys-info-list-dragging');
      });
      tr.addEventListener('dragend', function () {
        tr.classList.remove('sys-info-list-dragging');
        dragSrcIndex = null;
      });
      tr.addEventListener('dragover', function (e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        var toIndex = parseInt(tr.getAttribute('data-index'), 10);
        if (dragSrcIndex !== null && dragSrcIndex !== toIndex) tr.classList.add('sys-info-list-drag-over');
      });
      tr.addEventListener('dragleave', function () {
        tr.classList.remove('sys-info-list-drag-over');
      });
      tr.addEventListener('drop', function (e) {
        e.preventDefault();
        tr.classList.remove('sys-info-list-drag-over');
        var fromIndex = dragSrcIndex;
        var toIndex = parseInt(tr.getAttribute('data-index'), 10);
        if (fromIndex === null || fromIndex === toIndex) return;
        var order = getListNameOrder();
        var item = order[fromIndex];
        order.splice(fromIndex, 1);
        order.splice(toIndex, 0, item);
        saveListNameOrder(order);
        renderSysInfoListBlock();
        showToast('並び順を更新しました');
      });
    });
  }

  function renderSysInfoIndustryBlock() {
    var lists = getLists();
    var byIndustry = {};
    lists.forEach(function (row) {
      var ind = String(row.industry || '').trim();
      if (!ind) return;
      byIndustry[ind] = (byIndustry[ind] || 0) + 1;
    });
    var order = getIndustryOrder();
    if (order.length === 0) {
      order = Object.keys(byIndustry).sort(function (a, b) { return a.localeCompare(b, 'ja'); });
      if (order.length > 0) saveIndustryOrder(order);
    } else {
      var added = [];
      Object.keys(byIndustry).forEach(function (name) {
        if (order.indexOf(name) === -1) added.push(name);
      });
      added.sort(function (a, b) { return a.localeCompare(b, 'ja'); });
      if (added.length > 0) {
        order = order.concat(added);
        saveIndustryOrder(order);
      }
    }
    var rows = order.map(function (name, i) {
      return { order: i + 1, name: name, count: byIndustry[name] || 0 };
    });
    var tbody = document.getElementById('sys-info-industry-tbody');
    var emptyEl = document.getElementById('sys-info-industry-empty');
    if (!tbody) return;
    if (rows.length === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = rows.map(function (r, i) {
      return '<tr draggable="true" data-industry="' + escapeHtml(r.name) + '" data-index="' + i + '" class="sys-info-list-row">' +
        '<td class="sys-info-list-order">' + escapeHtml(String(r.order)) + '</td>' +
        '<td>' + escapeHtml(r.name) + '</td>' +
        '<td>' + escapeHtml(String(r.count)) + '</td>' +
        '<td><button type="button" class="btn btn-danger btn-sm sys-info-industry-delete-btn" data-industry="' + escapeHtml(r.name) + '">削除</button></td></tr>';
    }).join('');

    tbody.querySelectorAll('.sys-info-industry-delete-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var name = btn.getAttribute('data-industry');
        if (!name || !confirm('「' + name + '」を並び順から削除しますか？')) return;
        var order = getIndustryOrder().filter(function (n) { return n !== name; });
        saveIndustryOrder(order);
        renderSysInfoIndustryBlock();
        showToast('削除しました');
      });
    });

    var dragSrcIndexIndustry = null;
    tbody.querySelectorAll('.sys-info-list-row').forEach(function (tr) {
      tr.setAttribute('draggable', 'true');
      tr.addEventListener('dragstart', function (e) {
        dragSrcIndexIndustry = parseInt(tr.getAttribute('data-index'), 10);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(dragSrcIndexIndustry));
        tr.classList.add('sys-info-list-dragging');
      });
      tr.addEventListener('dragend', function () {
        tr.classList.remove('sys-info-list-dragging');
        dragSrcIndexIndustry = null;
      });
      tr.addEventListener('dragover', function (e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        var toIndex = parseInt(tr.getAttribute('data-index'), 10);
        if (dragSrcIndexIndustry !== null && dragSrcIndexIndustry !== toIndex) tr.classList.add('sys-info-list-drag-over');
      });
      tr.addEventListener('dragleave', function () {
        tr.classList.remove('sys-info-list-drag-over');
      });
      tr.addEventListener('drop', function (e) {
        e.preventDefault();
        tr.classList.remove('sys-info-list-drag-over');
        var fromIndex = dragSrcIndexIndustry;
        var toIndex = parseInt(tr.getAttribute('data-index'), 10);
        if (fromIndex === null || fromIndex === toIndex) return;
        var order = getIndustryOrder();
        var item = order[fromIndex];
        order.splice(fromIndex, 1);
        order.splice(toIndex, 0, item);
        saveIndustryOrder(order);
        renderSysInfoIndustryBlock();
        showToast('並び順を更新しました');
      });
    });
  }

  function renderSysInfoOperators() {
    var ops = getOperators();
    var tbody = document.getElementById('sys-info-operator-tbody');
    var emptyEl = document.getElementById('sys-info-operator-empty');
    var countEl = document.getElementById('sys-info-operator-count');
    var editSelect = document.getElementById('sys-info-edit-select');
    var deleteTbody = document.getElementById('sys-info-delete-tbody');
    var deleteEmpty = document.getElementById('sys-info-delete-empty');
    if (countEl) countEl.textContent = ops.length + ' 名';
    var rowHtml = function (op) {
      return '<tr><td>' + escapeHtml(op.name) + '</td><td>' + escapeHtml(op.id) + '</td><td><button type="button" class="btn btn-danger btn-sm sys-info-delete-op-btn" data-id="' + escapeHtml(op.id) + '">削除</button></td></tr>';
    };
    var attachDeleteHandlers = function (container) {
      if (!container) return;
      container.querySelectorAll('.sys-info-delete-op-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          if (!confirm('この担当OPを削除しますか？')) return;
          var operators = getOperators().filter(function (o) { return o.id !== id; });
          saveOperators(operators);
          var groups = getGroups();
          groups.forEach(function (g) {
            if (g.opIds) g.opIds = g.opIds.filter(function (oid) { return oid !== id; });
          });
          saveGroups(groups);
          renderSysInfoOperators();
          renderGroupList();
        });
      });
    };
    if (tbody) {
      if (ops.length === 0) {
        tbody.innerHTML = '';
      } else {
        tbody.innerHTML = ops.map(rowHtml).join('');
        attachDeleteHandlers(tbody);
      }
    }
    if (emptyEl) emptyEl.classList.toggle('hidden', ops.length > 0);
    if (editSelect) {
      editSelect.innerHTML = '<option value="">選択してください</option>' + ops.map(function (op) {
        return '<option value="' + escapeHtml(op.id) + '">' + escapeHtml(op.name) + '</option>';
      }).join('');
    }
    if (deleteTbody) {
      if (ops.length === 0) {
        deleteTbody.innerHTML = '';
      } else {
        deleteTbody.innerHTML = ops.map(rowHtml).join('');
        attachDeleteHandlers(deleteTbody);
      }
    }
    if (deleteEmpty) deleteEmpty.classList.toggle('hidden', ops.length > 0);
  }

  document.querySelectorAll('.sys-info-item-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var blockId = btn.getAttribute('data-sys-info-block');
      document.querySelectorAll('.sys-info-item-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.sys-info-block').forEach(function (block) {
        var id = block.id;
        var isTarget = id === 'sys-info-block-' + blockId;
        block.classList.toggle('active', isTarget);
        block.hidden = !isTarget;
      });
    });
  });

  document.querySelectorAll('.item-customize-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var blockId = btn.getAttribute('data-item-customize-block');
      document.querySelectorAll('.item-customize-tab-btn').forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.item-customize-block').forEach(function (block) {
        var id = block.id;
        var isTarget = id === 'item-customize-block-' + blockId;
        block.classList.toggle('active', isTarget);
        block.hidden = !isTarget;
      });
    });
  });

  var listAddBtn = document.getElementById('sys-info-list-add-btn');
  var listNameInput = document.getElementById('sys-info-list-name-input');
  if (listAddBtn && listNameInput) {
    listAddBtn.addEventListener('click', function () {
      var name = listNameInput.value.trim();
      if (!name) { showToast('リスト名を入力してください'); return; }
      var order = getListNameOrder();
      if (order.indexOf(name) !== -1) { showToast('そのリスト名は既に登録されています'); return; }
      order.push(name);
      saveListNameOrder(order);
      listNameInput.value = '';
      renderSysInfoListBlock();
      showToast('追加しました');
    });
  }

  var industryAddBtn = document.getElementById('sys-info-industry-add-btn');
  var industryNameInput = document.getElementById('sys-info-industry-name-input');
  if (industryAddBtn && industryNameInput) {
    industryAddBtn.addEventListener('click', function () {
      var name = industryNameInput.value.trim();
      if (!name) { showToast('業種名を入力してください'); return; }
      var order = getIndustryOrder();
      if (order.indexOf(name) !== -1) { showToast('その業種は既に登録されています'); return; }
      order.push(name);
      saveIndustryOrder(order);
      industryNameInput.value = '';
      renderSysInfoIndustryBlock();
      showToast('追加しました');
    });
  }

  document.querySelectorAll('.sys-info-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var tabName = tab.getAttribute('data-sys-tab');
      document.querySelectorAll('.sys-info-tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.querySelectorAll('.sys-info-pane').forEach(function (p) { p.classList.remove('active'); });
      var pane = document.getElementById('sys-info-pane-' + tabName);
      if (pane) pane.classList.add('active');
    });
  });

  document.getElementById('sys-info-edit-select').addEventListener('change', function () {
    var id = this.value;
    var ops = getOperators();
    var op = ops.find(function (o) { return o.id === id; });
    document.getElementById('sys-info-edit-name').value = op ? op.name : '';
  });

  document.getElementById('sys-info-operator-update-btn').addEventListener('click', function () {
    var id = document.getElementById('sys-info-edit-select').value;
    var name = document.getElementById('sys-info-edit-name').value.trim();
    if (!id || !name) { alert('担当OPを選択し、名前を入力してください。'); return; }
    var operators = getOperators();
    var idx = operators.findIndex(function (o) { return o.id === id; });
    if (idx === -1) return;
    operators[idx].name = name;
    saveOperators(operators);
    document.getElementById('sys-info-edit-name').value = '';
    renderSysInfoOperators();
    renderGroupList();
    showToast('更新しました');
  });

  document.getElementById('sys-info-operator-add-btn').addEventListener('click', function () {
    var name = document.getElementById('sys-info-operator-name-input').value.trim();
    if (!name) return;
    var operators = getOperators();
    operators.push({ id: generateId(), name: name });
    saveOperators(operators);
    document.getElementById('sys-info-operator-name-input').value = '';
    renderSysInfoOperators();
    showToast('追加しました');
  });

  seedDefaultOperatorsIfEmpty();

  function renderGroupList() {
    var groups = getGroups();
    var operators = getOperators();
    var container = document.getElementById('group-list-container');
    if (!container) return;
    if (groups.length === 0) {
      container.innerHTML = '<div class="empty-state">グループがまだありません。「グループを追加」からチームA・B・Cなどを作成し、担当OPを割り当ててください。</div>';
      return;
    }
    container.innerHTML = groups.map(function (g) {
      var names = (g.opIds || []).map(function (opId) {
        var op = operators.find(function (o) { return o.id === opId; });
        return op ? op.name : null;
      }).filter(Boolean);
      var memberText = names.length > 0 ? names.join('、') : '（未割り当て）';
      return '<div class="list-item" data-group-id="' + g.id + '"><div class="list-item-info"><div class="list-item-name">' + escapeHtml(g.name) + '</div><div class="list-item-meta">担当OP: ' + escapeHtml(memberText) + '</div></div><div class="list-item-actions"><button type="button" class="btn btn-secondary btn-sm btn-edit-group">編集</button><button type="button" class="btn btn-danger btn-sm btn-delete-group">削除</button></div></div>';
    }).join('');
    container.querySelectorAll('.btn-edit-group').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.closest('.list-item').getAttribute('data-group-id');
        openGroupModal(id);
      });
    });
    container.querySelectorAll('.btn-delete-group').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.closest('.list-item').getAttribute('data-group-id');
        if (!confirm('このグループを削除しますか？')) return;
        var groups = getGroups().filter(function (g) { return g.id !== id; });
        saveGroups(groups);
        renderGroupList();
      });
    });
  }

  document.getElementById('btn-add-group').addEventListener('click', function () {
    openGroupModal(null);
  });

  function openGroupModal(editId) {
    var title = document.getElementById('modal-group-title');
    var nameInput = document.getElementById('group-name');
    var checkboxContainer = document.getElementById('group-op-checkboxes');
    var emptyHint = document.getElementById('group-op-empty-hint');
    var operators = getOperators();
    if (operators.length === 0) {
      emptyHint.classList.remove('hidden');
      checkboxContainer.innerHTML = '';
    } else {
      emptyHint.classList.add('hidden');
      checkboxContainer.innerHTML = operators.map(function (op) {
        return '<label><input type="checkbox" value="' + op.id + '"> ' + escapeHtml(op.name) + '</label>';
      }).join('');
    }
    if (editId) {
      var group = getGroups().find(function (g) { return g.id === editId; });
      if (group) {
        title.textContent = 'グループを編集';
        nameInput.value = group.name;
        nameInput.dataset.editId = editId;
        (group.opIds || []).forEach(function (opId) {
          var cb = checkboxContainer.querySelector('input[value="' + opId + '"]');
          if (cb) cb.checked = true;
        });
      }
    } else {
      title.textContent = 'グループを追加';
      nameInput.value = '';
      nameInput.dataset.editId = '';
      checkboxContainer.querySelectorAll('input').forEach(function (cb) { cb.checked = false; });
    }
    document.getElementById('modal-group').classList.remove('hidden');
    nameInput.focus();
  }

  function closeGroupModal() {
    document.getElementById('modal-group').classList.add('hidden');
    document.getElementById('group-name').value = '';
    document.getElementById('group-name').dataset.editId = '';
  }

  document.getElementById('modal-group-save').addEventListener('click', function () {
    var nameInput = document.getElementById('group-name');
    var name = nameInput.value.trim();
    if (!name) { alert('グループ名を入力してください。'); return; }
    var editId = nameInput.dataset.editId || '';
    var opIds = [];
    document.getElementById('group-op-checkboxes').querySelectorAll('input:checked').forEach(function (cb) {
      opIds.push(cb.value);
    });
    var groups = getGroups();
    if (editId) {
      var idx = groups.findIndex(function (g) { return g.id === editId; });
      if (idx !== -1) {
        groups[idx].name = name;
        groups[idx].opIds = opIds;
        saveGroups(groups);
      }
    } else {
      groups.push({ id: generateId(), name: name, opIds: opIds });
      saveGroups(groups);
    }
    closeGroupModal();
    renderGroupList();
  });

  document.querySelectorAll('#modal-group .modal-close, #modal-group .modal-cancel').forEach(function (el) {
    el.addEventListener('click', closeGroupModal);
  });
  document.querySelectorAll('#modal-group .modal-backdrop').forEach(function (el) {
    el.addEventListener('click', closeGroupModal);
  });

  var callerSelectResultLists = [];
  var callerExtractResultLists = [];

  function getCallerSelectCriteria() {
    var modeEl = document.querySelector('input[name="caller-select-mode"]:checked');
    var mode = (modeEl && modeEl.value === 'group') ? 'group' : 'individual';
    var opId = document.getElementById('caller-select-operator-value').value.trim();
    var groupSelect = document.getElementById('caller-select-group');
    var groupId = groupSelect ? groupSelect.value.trim() : '';
    return { mode: mode, opId: opId, groupId: groupId };
  }

  function getCallerExtractCriteria() {
    function use(id) {
      var el = document.getElementById(id);
      return el && el.checked;
    }
    function val(id) {
      var el = document.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    }
    var criteria = {};
    if (use('caller-extract-use-phone')) criteria.phone = val('caller-extract-phone');
    var listnameCheckboxes = document.querySelectorAll('#caller-extract-listname-list input[name="caller-extract-listname-cb"]:checked');
    var listnameList = [];
    listnameCheckboxes.forEach(function (cb) { if (cb.value) listnameList.push(cb.value); });
    if (use('caller-extract-use-listname') && listnameList.length > 0) criteria.listnameList = listnameList;
    var industryVal = val('caller-extract-industry');
    if (use('caller-extract-use-industry') && industryVal) criteria.industry = industryVal;
    if (use('caller-extract-use-name')) criteria.name = val('caller-extract-name');
    if (use('caller-extract-use-holiday')) criteria.holiday = val('caller-extract-holiday');
    if (use('caller-extract-use-url')) criteria.url = val('caller-extract-url');
    if (use('caller-extract-use-address')) criteria.address = val('caller-extract-address');
    if (use('caller-extract-use-hours')) criteria.hours = val('caller-extract-hours');
    if (use('caller-extract-use-cutprice')) criteria.cutprice = val('caller-extract-cutprice');
    if (use('caller-extract-use-staff')) criteria.staff = val('caller-extract-staff');
    if (use('caller-extract-use-media')) criteria.media = val('caller-extract-media');
    if (use('caller-extract-use-number')) criteria.number = val('caller-extract-number');
    var opId = document.getElementById('caller-operator-value').value.trim();
    if (use('caller-extract-use-operator') && opId) {
      var op = getOperators().find(function (o) { return o.id === opId; });
      if (op) criteria.operator = op.name;
    }
    var callResultListEl = document.getElementById('caller-extract-call-result-list');
    if (callResultListEl) {
      var selected = [];
      callResultListEl.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
        if (cb.value) selected.push(cb.value);
      });
      if (selected.length > 0) criteria.callResultList = selected;
    }
    var recallDateEl = document.getElementById('caller-extract-recall-date');
    if (recallDateEl && recallDateEl.value) criteria.recallDate = recallDateEl.value;
    var recallTimeEl = document.getElementById('caller-extract-recall-time');
    if (recallTimeEl && recallTimeEl.value) criteria.recallTime = recallTimeEl.value;
    var fromEl = document.getElementById('caller-extract-recall-date-from');
    if (fromEl && fromEl.value) criteria.recallDateFrom = fromEl.value;
    var toEl = document.getElementById('caller-extract-recall-date-to');
    if (toEl && toEl.value) criteria.recallDateTo = toEl.value;
    var hasMemoEl = document.getElementById('caller-extract-has-memo');
    if (hasMemoEl && hasMemoEl.checked) criteria.hasMemo = true;
    var updatedFromEl = document.getElementById('caller-extract-updated-date-from');
    if (updatedFromEl && updatedFromEl.value) criteria.updatedDateFrom = updatedFromEl.value;
    var updatedToEl = document.getElementById('caller-extract-updated-date-to');
    if (updatedToEl && updatedToEl.value) criteria.updatedDateTo = updatedToEl.value;
    var dowChecked = [];
    document.querySelectorAll('#caller-extract-update-wrap input[name="caller-extract-dow"]:checked').forEach(function (cb) {
      dowChecked.push(parseInt(cb.value, 10));
    });
    if (dowChecked.length > 0) criteria.updatedDow = dowChecked;
    var callCountMinEl = document.getElementById('caller-extract-call-count-min');
    if (callCountMinEl && callCountMinEl.value !== '') criteria.callCountMin = parseInt(callCountMinEl.value, 10);
    var callCountMaxEl = document.getElementById('caller-extract-call-count-max');
    if (callCountMaxEl && callCountMaxEl.value !== '') criteria.callCountMax = parseInt(callCountMaxEl.value, 10);
    var lastHistoryOpEl = document.getElementById('caller-extract-last-history-op');
    if (lastHistoryOpEl && lastHistoryOpEl.value) criteria.lastHistoryOp = lastHistoryOpEl.value;
    return criteria;
  }

  function matchCallerExtract(list, criteria) {
    for (var key in criteria) {
      if (criteria[key] === undefined || criteria[key] === '') continue;
      if (key === 'hasMemo') {
        if (criteria.hasMemo && !(list.memo && String(list.memo).trim().length > 0)) return false;
        continue;
      }
      if (key === 'recallDateFrom') {
        var listDate = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (!listDate || listDate < criteria.recallDateFrom) return false;
        continue;
      }
      if (key === 'recallDateTo') {
        var listDateTo = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (!listDateTo || listDateTo > criteria.recallDateTo) return false;
        continue;
      }
      if (key === 'recallTime') {
        var listTime = list.recallTime == null ? '' : String(list.recallTime);
        var wantTime = criteria.recallTime;
        if (wantTime.length <= 5 && listTime.indexOf(wantTime) === -1) return false;
        if (wantTime.length > 5 && listTime !== wantTime) return false;
        continue;
      }
      if (key === 'callResultList') {
        var listStatus = String(list.callResult || '').trim();
        if (!listStatus || criteria.callResultList.indexOf(listStatus) === -1) return false;
        continue;
      }
      if (key === 'recallDate') {
        var rd = list.recallDate ? String(list.recallDate).slice(0, 10) : '';
        if (rd !== criteria.recallDate) return false;
        continue;
      }
      if (key === 'updatedDateFrom') {
        var listUpdated = list.updatedAt ? String(list.updatedAt).slice(0, 10) : '';
        if (!listUpdated || listUpdated < criteria.updatedDateFrom) return false;
        continue;
      }
      if (key === 'updatedDateTo') {
        var listUpdatedTo = list.updatedAt ? String(list.updatedAt).slice(0, 10) : '';
        if (!listUpdatedTo || listUpdatedTo > criteria.updatedDateTo) return false;
        continue;
      }
      if (key === 'updatedDow') {
        var updatedAtStr = list.updatedAt ? String(list.updatedAt) : '';
        var datePart = updatedAtStr.slice(0, 10);
        var dow = -1;
        if (datePart && datePart.length >= 10) {
          var d = new Date(datePart.replace(/-/g, '/'));
          if (!isNaN(d.getTime())) dow = d.getDay();
        }
        if (dow === -1 || criteria.updatedDow.indexOf(dow) === -1) return false;
        continue;
      }
      if (key === 'callCountMin') {
        var cnt = list.callCount != null ? parseInt(String(list.callCount).replace(/\D/g, ''), 10) : (list['架電回数'] != null ? parseInt(String(list['架電回数']).replace(/\D/g, ''), 10) : 0);
        if (isNaN(cnt)) cnt = 0;
        if (cnt < criteria.callCountMin) return false;
        continue;
      }
      if (key === 'callCountMax') {
        var cntMax = list.callCount != null ? parseInt(String(list.callCount).replace(/\D/g, ''), 10) : (list['架電回数'] != null ? parseInt(String(list['架電回数']).replace(/\D/g, ''), 10) : 0);
        if (isNaN(cntMax)) cntMax = 0;
        if (cntMax > criteria.callCountMax) return false;
        continue;
      }
      if (key === 'lastHistoryOp') {
        var lastOp = String(list.lastHistoryOp || list['最終履歴OP'] || '').trim();
        if (lastOp !== criteria.lastHistoryOp) return false;
        continue;
      }
      if (key === 'listnameList') {
        var listListname = String(list.listname || '').trim();
        if (!criteria.listnameList.some(function (n) { return listListname === n; })) return false;
        continue;
      }
      var listVal = list[key] == null ? '' : String(list[key]);
      if (listVal.indexOf(criteria[key]) === -1) return false;
    }
    return true;
  }

  function getOperatorNamesFromCallerSelectContext(ctx) {
    if (!ctx) return null;
    var ops = getOperators();
    var groups = getGroups();
    if (ctx.mode === 'individual' && ctx.opId) {
      var op = ops.find(function (o) { return o.id === ctx.opId; });
      return op ? [op.name] : null;
    }
    if (ctx.mode === 'group' && ctx.groupId) {
      var group = groups.find(function (g) { return g.id === ctx.groupId; });
      if (!group || !(group.opIds && group.opIds.length)) return null;
      var names = (group.opIds || []).map(function (opId) {
        var o = ops.find(function (x) { return x.id === opId; });
        return o ? o.name : null;
      }).filter(Boolean);
      return names.length ? names : null;
    }
    return null;
  }

  function applyCallerExtractFilter() {
    var lists = getLists();
    var ctx = getCallerSelectContext();
    if (ctx) {
      var opNames = getOperatorNamesFromCallerSelectContext(ctx);
      if (opNames && opNames.length) {
        lists = lists.filter(function (list) {
          var listOp = list.operator || '';
          return opNames.some(function (name) { return listOp.indexOf(name) !== -1; });
        });
      }
    }
    var c = getCallerExtractCriteria();
    callerExtractResultLists = lists.filter(function (list) { return matchCallerExtract(list, c); });
    return callerExtractResultLists;
  }

  function renderCallerExtractResult() {
    var list = applyCallerExtractFilter();
    var tbody = document.getElementById('caller-filter-tbody');
    var countEl = document.getElementById('caller-filter-result-count');
    var emptyEl = document.getElementById('caller-filter-empty');
    var startBtn = document.getElementById('caller-extract-start-btn');
    if (countEl) countEl.textContent = list.length + ' 件';
    if (list.length === 0) {
      if (tbody) tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (startBtn) startBtn.disabled = true;
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    if (startBtn) startBtn.disabled = false;
    if (tbody) {
      tbody.innerHTML = list.map(function (row) {
        return '<tr><td>' + escapeHtml(row.name) + '</td><td>' + escapeHtml(row.phone) + '</td><td>' + escapeHtml(row.listname) + '</td><td>' + escapeHtml(row.industry) + '</td><td>' + escapeHtml(row.operator) + '</td></tr>';
      }).join('');
    }
  }

  function applyCallerSelectFilter() {
    var lists = getLists();
    var ops = getOperators();
    var groups = getGroups();
    var c = getCallerSelectCriteria();
    var opNames = [];
    if (c.mode === 'individual') {
      if (!c.opId) return [];
      var op = ops.find(function (o) { return o.id === c.opId; });
      if (!op) return [];
      opNames = [op.name];
    } else {
      if (!c.groupId) return [];
      var group = groups.find(function (g) { return g.id === c.groupId; });
      if (!group || !(group.opIds && group.opIds.length)) return [];
      opNames = (group.opIds || []).map(function (opId) {
        var o = ops.find(function (x) { return x.id === opId; });
        return o ? o.name : null;
      }).filter(Boolean);
      if (opNames.length === 0) return [];
    }
    callerSelectResultLists = lists.filter(function (list) {
      var listOp = list.operator || '';
      return opNames.some(function (name) { return listOp.indexOf(name) !== -1; });
    });
    return callerSelectResultLists;
  }

  function renderCallerSelectResult() {
    var c = getCallerSelectCriteria();
    var canFilter = (c.mode === 'individual' && c.opId) || (c.mode === 'group' && c.groupId);
    var list = canFilter ? applyCallerSelectFilter() : [];
    var tbody = document.getElementById('caller-select-tbody');
    var countEl = document.getElementById('caller-select-result-count');
    var emptyEl = document.getElementById('caller-select-empty');
    var startBtn = document.getElementById('caller-select-start-btn');
    if (countEl) countEl.textContent = list.length + ' 件';
    if (list.length === 0) {
      if (tbody) tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
    } else {
      if (emptyEl) emptyEl.classList.add('hidden');
      if (tbody) {
        tbody.innerHTML = list.map(function (row) {
          return '<tr><td>' + escapeHtml(row.name) + '</td><td>' + escapeHtml(row.phone) + '</td><td>' + escapeHtml(row.listname) + '</td><td>' + escapeHtml(row.industry) + '</td><td>' + escapeHtml(row.operator) + '</td></tr>';
        }).join('');
      }
    }
    if (startBtn) {
      startBtn.disabled = !canFilter || list.length === 0;
    }
  }

  function bindOperatorSearch(inputId, resultsId, valueId, selectedId, selectedNameId, clearBtnId, onSelect, onClear) {
    var input = document.getElementById(inputId);
    var resultsEl = document.getElementById(resultsId);
    var valueHidden = document.getElementById(valueId);
    var nameEl = document.getElementById(selectedNameId);
    var selectedEl = document.getElementById(selectedId);
    var clearBtn = document.getElementById(clearBtnId);
    if (!input || !resultsEl) return;
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.classList.add('hidden');
        resultsEl.innerHTML = '';
        return;
      }
      var ops = getOperators().filter(function (o) {
        return (o.name || '').toLowerCase().indexOf(q) !== -1;
      });
      resultsEl.innerHTML = ops.slice(0, 10).map(function (op) {
        return '<div class="result-item" data-id="' + escapeHtml(op.id) + '" data-name="' + escapeHtml(op.name) + '">' + escapeHtml(op.name) + '</div>';
      }).join('');
      resultsEl.classList.remove('hidden');
      resultsEl.querySelectorAll('.result-item').forEach(function (el) {
        el.addEventListener('click', function () {
          var id = el.getAttribute('data-id');
          var name = el.getAttribute('data-name');
          if (valueHidden) valueHidden.value = id || '';
          if (nameEl) nameEl.textContent = name || '';
          if (selectedEl) selectedEl.classList.remove('hidden');
          if (input) input.value = '';
          resultsEl.classList.add('hidden');
          resultsEl.innerHTML = '';
          if (typeof onSelect === 'function') onSelect();
        });
      });
    });
    input.addEventListener('blur', function () {
      setTimeout(function () { resultsEl.classList.add('hidden'); }, 200);
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (valueHidden) valueHidden.value = '';
        if (nameEl) nameEl.textContent = '';
        if (selectedEl) selectedEl.classList.add('hidden');
        if (input) input.value = '';
        if (typeof onClear === 'function') onClear();
      });
    }
  }

  function bindCallerExtractUseSync(valueElId, useCbId) {
    var valueEl = document.getElementById(valueElId);
    var useCb = document.getElementById(useCbId);
    if (!valueEl || !useCb) return;
    function sync() {
      var v = valueEl.value != null ? String(valueEl.value).trim() : '';
      useCb.checked = v !== '';
    }
    valueEl.addEventListener('input', sync);
    valueEl.addEventListener('change', sync);
  }

  function syncCallerSelectModeUI() {
    var isIndividual = document.getElementById('caller-select-mode-individual') && document.getElementById('caller-select-mode-individual').checked;
    var opBlock = document.getElementById('caller-select-op-block');
    var groupBlock = document.getElementById('caller-select-group-block');
    if (opBlock) opBlock.classList.toggle('hidden', !isIndividual);
    if (groupBlock) groupBlock.classList.toggle('hidden', isIndividual);
  }

  function fillCallerSelectGroupDropdown() {
    var sel = document.getElementById('caller-select-group');
    if (!sel) return;
    var groups = getGroups();
    var currentVal = sel.value;
    sel.innerHTML = '<option value="">選択してください</option>' + groups.map(function (g) {
      return '<option value="' + escapeHtml(g.id) + '">' + escapeHtml(g.name) + '</option>';
    }).join('');
    if (currentVal && groups.some(function (g) { return g.id === currentVal; })) sel.value = currentVal;
  }

  document.querySelectorAll('input[name="caller-select-mode"]').forEach(function (radio) {
    radio.addEventListener('change', function () {
      syncCallerSelectModeUI();
      renderCallerSelectResult();
    });
  });
  var callerSelectGroupEl = document.getElementById('caller-select-group');
  if (callerSelectGroupEl) callerSelectGroupEl.addEventListener('change', renderCallerSelectResult);

  bindOperatorSearch(
    'caller-select-operator-search',
    'caller-select-operator-results',
    'caller-select-operator-value',
    'caller-select-operator-selected',
    'caller-select-operator-selected-name',
    'caller-select-operator-clear'
  );

  bindOperatorSearch(
    'caller-operator-search',
    'caller-operator-results',
    'caller-operator-value',
    'caller-operator-selected',
    'caller-operator-selected-name',
    'caller-operator-clear',
    function () {
      var cb = document.getElementById('caller-extract-use-operator');
      if (cb) cb.checked = true;
    },
    function () {
      var cb = document.getElementById('caller-extract-use-operator');
      if (cb) cb.checked = false;
    }
  );

  (function bindCallerExtractAutoUseCheck() {
    var pairs = [
      ['caller-extract-phone', 'caller-extract-use-phone'],
      ['caller-extract-industry', 'caller-extract-use-industry'],
      ['caller-extract-name', 'caller-extract-use-name'],
      ['caller-extract-holiday', 'caller-extract-use-holiday'],
      ['caller-extract-url', 'caller-extract-use-url'],
      ['caller-extract-address', 'caller-extract-use-address'],
      ['caller-extract-hours', 'caller-extract-use-hours'],
      ['caller-extract-cutprice', 'caller-extract-use-cutprice'],
      ['caller-extract-staff', 'caller-extract-use-staff'],
      ['caller-extract-media', 'caller-extract-use-media'],
      ['caller-extract-number', 'caller-extract-use-number']
    ];
    pairs.forEach(function (p) { bindCallerExtractUseSync(p[0], p[1]); });
  })();

  function fillCallerExtractCallResultList() {
    var container = document.getElementById('caller-extract-call-result-list');
    if (!container) return;
    var list = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    container.innerHTML = '';
    list.forEach(function (item) {
      var content = (item.content || '').trim();
      if (!content) return;
      var label = document.createElement('label');
      label.className = 'caller-extract-call-result-option';
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.value = content;
      cb.name = 'caller-extract-call-result';
      cb.setAttribute('aria-label', content);
      label.appendChild(cb);
      label.appendChild(document.createTextNode(' ' + content));
      container.appendChild(label);
    });
  }

  fillCallerExtractCallResultList();

  function getCallerExtractListnameOptions() {
    var lists = getLists();
    var listnames = [];
    lists.forEach(function (list) {
      var ln = list.listname ? String(list.listname).trim() : '';
      if (ln && listnames.indexOf(ln) === -1) listnames.push(ln);
    });
    listnames.sort();
    return listnames;
  }

  function fillCallerExtractListnameMultiselect() {
    var listnames = getCallerExtractListnameOptions();
    var listEl = document.getElementById('caller-extract-listname-list');
    if (!listEl) return;
    var checkedSet = {};
    listEl.querySelectorAll('input[name="caller-extract-listname-cb"]:checked').forEach(function (cb) {
      checkedSet[cb.value] = true;
    });
    listEl.innerHTML = listnames.map(function (n) {
      var checked = checkedSet[n] ? ' checked' : '';
      return '<label class="caller-extract-multiselect-option" data-listname="' + escapeHtml(n) + '"><input type="checkbox" name="caller-extract-listname-cb" value="' + escapeHtml(n) + '"' + checked + '> ' + escapeHtml(n) + '</label>';
    }).join('');
    listEl.querySelectorAll('input[name="caller-extract-listname-cb"]').forEach(function (cb) {
      cb.addEventListener('change', updateCallerExtractListnameTrigger);
    });
    updateCallerExtractListnameTrigger();
  }

  function updateCallerExtractListnameTrigger() {
    var listEl = document.getElementById('caller-extract-listname-list');
    var trigger = document.getElementById('caller-extract-listname-trigger');
    if (!listEl || !trigger) return;
    var checked = listEl.querySelectorAll('input[name="caller-extract-listname-cb"]:checked');
    if (checked.length === 0) trigger.value = '指定なし';
    else if (checked.length === 1) trigger.value = checked[0].value;
    else trigger.value = checked.length + '件選択';
    var useCb = document.getElementById('caller-extract-use-listname');
    if (useCb) useCb.checked = checked.length > 0;
  }

  function filterCallerExtractListnameList(searchText) {
    var listEl = document.getElementById('caller-extract-listname-list');
    if (!listEl) return;
    var q = (searchText || '').trim().toLowerCase();
    listEl.querySelectorAll('.caller-extract-multiselect-option').forEach(function (label) {
      var name = (label.getAttribute('data-listname') || '').toLowerCase();
      label.style.display = !q || name.indexOf(q) !== -1 ? '' : 'none';
    });
  }

  function fillCallerExtractListnameAndIndustryDropdowns() {
    fillCallerExtractListnameMultiselect();
    var lists = getLists();
    var industries = [];
    lists.forEach(function (list) {
      var ind = list.industry ? String(list.industry).trim() : '';
      if (ind && industries.indexOf(ind) === -1) industries.push(ind);
    });
    industries.sort();
    var industrySel = document.getElementById('caller-extract-industry');
    if (industrySel) {
      var curIndustry = industrySel.value;
      industrySel.innerHTML = '<option value="">指定なし</option>' + industries.map(function (n) {
        return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
      }).join('');
      if (industries.indexOf(curIndustry) !== -1) industrySel.value = curIndustry;
      else industrySel.value = '';
    }
  }

  (function initCallerExtractListnameMultiselect() {
    var wrap = document.getElementById('caller-extract-listname-wrap');
    var trigger = document.getElementById('caller-extract-listname-trigger');
    var panel = document.getElementById('caller-extract-listname-panel');
    var search = document.getElementById('caller-extract-listname-search');
    var selectAllBtn = document.getElementById('caller-extract-listname-select-all');
    var deselectAllBtn = document.getElementById('caller-extract-listname-deselect-all');
    if (!wrap || !trigger || !panel) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = !panel.classList.contains('hidden');
      panel.classList.toggle('hidden', isOpen);
      trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      if (!isOpen) {
        fillCallerExtractListnameMultiselect();
        if (search) search.value = '';
        filterCallerExtractListnameList('');
        search && search.focus();
      }
    });
    if (search) {
      search.addEventListener('input', function () { filterCallerExtractListnameList(search.value); });
      search.addEventListener('click', function (e) { e.stopPropagation(); });
    }
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var listEl = document.getElementById('caller-extract-listname-list');
        if (listEl) listEl.querySelectorAll('.caller-extract-multiselect-option').forEach(function (label) {
          if (label.style.display !== 'none') {
            var cb = label.querySelector('input[type="checkbox"]');
            if (cb) cb.checked = true;
          }
        });
        updateCallerExtractListnameTrigger();
      });
    }
    if (deselectAllBtn) {
      deselectAllBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var listEl = document.getElementById('caller-extract-listname-list');
        if (listEl) listEl.querySelectorAll('input[name="caller-extract-listname-cb"]').forEach(function (cb) { cb.checked = false; });
        updateCallerExtractListnameTrigger();
        renderCallerExtractResult();
      });
    }
    panel.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () {
      if (!panel.classList.contains('hidden')) {
        panel.classList.add('hidden');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  })();

  var callerFilterToggle = document.getElementById('caller-filter-toggle');
  if (callerFilterToggle) {
    callerFilterToggle.addEventListener('click', function () {
      var wrap = document.getElementById('caller-filter-form-wrap');
      if (wrap) {
        wrap.classList.toggle('caller-filter-wrap-closed');
        if (!wrap.classList.contains('caller-filter-wrap-closed')) {
          fillCallerExtractListnameAndIndustryDropdowns();
          renderCallerExtractResult();
        }
      }
    });
  }

  var callerExtractInfoToggle = document.getElementById('caller-extract-info-toggle');
  if (callerExtractInfoToggle) {
    callerExtractInfoToggle.addEventListener('click', function () {
      var wrap = document.getElementById('caller-extract-info-wrap');
      if (wrap) wrap.classList.toggle('caller-extract-block-closed');
      this.classList.toggle('collapsed');
    });
  }

  var callerExtractStatusToggle = document.getElementById('caller-extract-status-toggle');
  if (callerExtractStatusToggle) {
    callerExtractStatusToggle.addEventListener('click', function () {
      var wrap = document.getElementById('caller-extract-status-wrap');
      if (wrap) wrap.classList.toggle('caller-extract-status-wrap-closed');
      this.classList.toggle('collapsed');
    });
  }

  var callerExtractUpdateToggle = document.getElementById('caller-extract-update-toggle');
  if (callerExtractUpdateToggle) {
    callerExtractUpdateToggle.addEventListener('click', function () {
      var wrap = document.getElementById('caller-extract-update-wrap');
      if (wrap) wrap.classList.toggle('caller-extract-update-wrap-closed');
      this.classList.toggle('collapsed');
    });
  }

  function bindCallerBlockNav(panelPrefix) {
    var prevBtn = document.getElementById(panelPrefix + '-block-prev');
    var nextBtn = document.getElementById(panelPrefix + '-block-next');
    var block1 = document.getElementById(panelPrefix + '-block-1');
    var block2 = document.getElementById(panelPrefix + '-block-2');
    if (!prevBtn || !nextBtn || !block1 || !block2) return;
    function showBlock(n) {
      block1.classList.toggle('hidden', n !== 1);
      block2.classList.toggle('hidden', n !== 2);
      prevBtn.disabled = n === 1;
      nextBtn.disabled = n === 2;
    }
    showBlock(1);
    prevBtn.addEventListener('click', function () { showBlock(1); });
    nextBtn.addEventListener('click', function () { showBlock(2); });
  }
  bindCallerBlockNav('caller-company');
  bindCallerBlockNav('caller-research');

  var callerExtractLastHistoryOpSelect = document.getElementById('caller-extract-last-history-op');
  if (callerExtractLastHistoryOpSelect) {
    getOperators().forEach(function (op) {
      var option = document.createElement('option');
      option.value = op.name;
      option.textContent = op.name;
      callerExtractLastHistoryOpSelect.appendChild(option);
    });
  }

  var callerFilterApplyBtn = document.getElementById('caller-filter-apply-btn');
  if (callerFilterApplyBtn) {
    callerFilterApplyBtn.addEventListener('click', renderCallerExtractResult);
  }

  var callerFilterResetBtn = document.getElementById('caller-filter-reset-btn');
  if (callerFilterResetBtn) {
    callerFilterResetBtn.addEventListener('click', function () {
      document.querySelectorAll('#caller-filter-form-wrap input[type="checkbox"]').forEach(function (cb) { cb.checked = false; });
      document.querySelectorAll('#caller-filter-form-wrap input[type="text"]').forEach(function (inp) {
        if (inp.id !== 'caller-extract-listname-trigger' && inp.id !== 'caller-extract-listname-search') inp.value = '';
      });
      var listnameListEl = document.getElementById('caller-extract-listname-list');
      if (listnameListEl) listnameListEl.querySelectorAll('input[name="caller-extract-listname-cb"]').forEach(function (cb) { cb.checked = false; });
      var listnameSearch = document.getElementById('caller-extract-listname-search');
      if (listnameSearch) listnameSearch.value = '';
      var listnameTrigger = document.getElementById('caller-extract-listname-trigger');
      if (listnameTrigger) listnameTrigger.value = '指定なし';
      var listnamePanel = document.getElementById('caller-extract-listname-panel');
      if (listnamePanel) listnamePanel.classList.add('hidden');
      var listnameTriggerAria = document.getElementById('caller-extract-listname-trigger');
      if (listnameTriggerAria) listnameTriggerAria.setAttribute('aria-expanded', 'false');
      var industrySel = document.getElementById('caller-extract-industry');
      if (industrySel) industrySel.value = '';
      document.querySelectorAll('#caller-filter-form-wrap input[type="date"]').forEach(function (inp) { inp.value = ''; });
      document.querySelectorAll('#caller-filter-form-wrap input[type="time"]').forEach(function (inp) { inp.value = ''; });
      var callResultListEl = document.getElementById('caller-extract-call-result-list');
      if (callResultListEl) callResultListEl.querySelectorAll('input[type="checkbox"]').forEach(function (cb) { cb.checked = false; });
      var updateWrap = document.getElementById('caller-extract-update-wrap');
      if (updateWrap) {
        var updatedFrom = document.getElementById('caller-extract-updated-date-from');
        if (updatedFrom) updatedFrom.value = '';
        var updatedTo = document.getElementById('caller-extract-updated-date-to');
        if (updatedTo) updatedTo.value = '';
        updateWrap.querySelectorAll('input[name="caller-extract-dow"]').forEach(function (cb) { cb.checked = false; });
        var callCountMin = document.getElementById('caller-extract-call-count-min');
        if (callCountMin) callCountMin.value = '';
        var callCountMax = document.getElementById('caller-extract-call-count-max');
        if (callCountMax) callCountMax.value = '';
        var lastHistoryOpSel = document.getElementById('caller-extract-last-history-op');
        if (lastHistoryOpSel) lastHistoryOpSel.value = '';
      }
      var opVal = document.getElementById('caller-operator-value');
      if (opVal) opVal.value = '';
      var opSelected = document.getElementById('caller-operator-selected');
      if (opSelected) opSelected.classList.add('hidden');
      var opName = document.getElementById('caller-operator-selected-name');
      if (opName) opName.textContent = '';
      var opSearch = document.getElementById('caller-operator-search');
      if (opSearch) opSearch.value = '';
      renderCallerExtractResult();
    });
  }

  document.getElementById('caller-select-apply-btn').addEventListener('click', renderCallerSelectResult);
  document.getElementById('caller-select-reset-btn').addEventListener('click', function () {
    var modeIndividual = document.getElementById('caller-select-mode-individual');
    if (modeIndividual) modeIndividual.checked = true;
    syncCallerSelectModeUI();
    document.getElementById('caller-select-operator-value').value = '';
    document.getElementById('caller-select-operator-search').value = '';
    var sel = document.getElementById('caller-select-operator-selected');
    if (sel) sel.classList.add('hidden');
    var groupSel = document.getElementById('caller-select-group');
    if (groupSel) groupSel.value = '';
    renderCallerSelectResult();
  });

  document.getElementById('caller-select-start-btn').addEventListener('click', function () {
    var c = getCallerSelectCriteria();
    var canProceed = (c.mode === 'individual' && c.opId) || (c.mode === 'group' && c.groupId);
    if (!canProceed) {
      showToast('担当OP（個人）またはグループを選択してから「リストを抽出」してください');
      return;
    }
    var list = callerSelectResultLists.length ? callerSelectResultLists : applyCallerSelectFilter();
    if (list.length === 0) {
      showToast('条件に一致するリストがありません。担当OPまたはグループを確認してください');
      return;
    }
    var ids = list.map(function (l) { return l.id; });
    saveCallerSelectContext(c);
    saveTodayCallList(ids);
    currentCallIndex = 0;
    showPage('caller');
    loadCallerCurrent();
  });

  var callerExtractStartBtn = document.getElementById('caller-extract-start-btn');
  if (callerExtractStartBtn) {
    callerExtractStartBtn.addEventListener('click', function () {
      var list = callerExtractResultLists.length ? callerExtractResultLists : applyCallerExtractFilter();
      if (list.length === 0) return;
      var ids = list.map(function (l) { return l.id; });
      clearCallerSelectContext();
      saveTodayCallList(ids);
      currentCallIndex = 0;
      var wrap = document.getElementById('caller-filter-form-wrap');
      if (wrap) wrap.classList.add('caller-filter-wrap-closed');
      showPage('caller');
      loadCallerCurrent();
    });
  }

  function fillCallStatusSelect() {
    var sel = document.getElementById('caller-status-select');
    if (!sel) return;
    var list = getCallStatusOptions().slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    sel.innerHTML = '<option value="">選択してください</option>' + list.map(function (o) {
      var content = (o.content || '').trim();
      if (!content) return '';
      return '<option value="' + escapeHtml(content) + '">' + escapeHtml(content) + '</option>';
    }).filter(Boolean).join('');
  }

  function fillCallerRecallTimeSelects() {
    var hourSel = document.getElementById('caller-recall-hour');
    var minuteSel = document.getElementById('caller-recall-minute');
    if (!hourSel || !minuteSel) return;
    var hourOpts = ['<option value="">—</option>'];
    for (var h = 0; h <= 24; h++) {
      hourOpts.push('<option value="' + h + '">' + h + '</option>');
    }
    hourSel.innerHTML = hourOpts.join('');
    var minuteOpts = ['<option value="">—</option>'];
    for (var m = 0; m < 60; m += 5) {
      minuteOpts.push('<option value="' + m + '">' + (m < 10 ? '0' : '') + m + '</option>');
    }
    minuteSel.innerHTML = minuteOpts.join('');
  }

  function getCallerRecallTimeValue() {
    var hourEl = document.getElementById('caller-recall-hour');
    var minuteEl = document.getElementById('caller-recall-minute');
    if (!hourEl || !minuteEl) return '';
    var h = hourEl.value;
    var m = minuteEl.value;
    if (h === '' || m === '') return '';
    var hour = parseInt(h, 10);
    var min = parseInt(m, 10);
    return (hour < 10 ? '0' : '') + hour + ':' + (min < 10 ? '0' : '') + min;
  }

  function setCallerRecallTimeValue(value) {
    var hourEl = document.getElementById('caller-recall-hour');
    var minuteEl = document.getElementById('caller-recall-minute');
    if (!hourEl || !minuteEl) return;
    if (!value || typeof value !== 'string') {
      hourEl.value = '';
      minuteEl.value = '';
      return;
    }
    var parts = value.trim().split(/[:\s]+/);
    var h = parts[0] != null ? parseInt(parts[0], 10) : NaN;
    var m = parts[1] != null ? parseInt(parts[1], 10) : 0;
    var m5 = Math.round(m / 5) * 5;
    if (m5 >= 60) m5 = 55;
    if (m5 < 0) m5 = 0;
    if (!isNaN(h) && h >= 0 && h <= 24) hourEl.value = String(h);
    else hourEl.value = '';
    minuteEl.value = String(m5);
  }

  function setCallerRecallDateToToday() {
    var d = new Date();
    var y = d.getFullYear();
    var mo = d.getMonth() + 1;
    var day = d.getDate();
    var today = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (day < 10 ? '0' : '') + day;
    var el = document.getElementById('caller-recall-date');
    if (el) el.value = today;
  }

  function applyRecallPreset(preset) {
    if (preset === 'clear') {
      document.getElementById('caller-recall-date').value = '';
      setCallerRecallTimeValue('');
      return;
    }
    if (preset === '30m' || preset === '1h' || preset === '2h') {
      var target = new Date();
      var add = preset === '30m' ? 30 : preset === '1h' ? 60 : 120;
      target.setMinutes(target.getMinutes() + add);
      var dateEl = document.getElementById('caller-recall-date');
      if (dateEl) {
        var y = target.getFullYear();
        var mo = target.getMonth() + 1;
        var day = target.getDate();
        dateEl.value = y + '-' + (mo < 10 ? '0' : '') + mo + '-' + (day < 10 ? '0' : '') + day;
      }
      var h = target.getHours();
      var m = target.getMinutes();
      var m5 = Math.round(m / 5) * 5;
      if (m5 >= 60) { m5 = 0; h += 1; }
      if (h >= 24) { h = 0; }
      setCallerRecallTimeValue(h + ':' + m5);
      return;
    }
    setCallerRecallDateToToday();
    setCallerRecallTimeValue(preset);
  }

  function getCurrentCallListId() {
    var ids = getTodayCallList();
    if (currentCallIndex >= ids.length) return null;
    return ids[currentCallIndex];
  }

  function buildCallerFieldHtml(prefix, field) {
    var id = prefix + '-' + field.id;
    var name = field.id;
    if (field.type === 'checkbox') {
      return '<div class="caller-form-field"><label><input type="checkbox" id="' + id + '" name="' + name + '"> ' + escapeHtml(field.label) + '</label></div>';
    }
    if (field.type === 'select') {
      var opts = field.options;
      var list = Array.isArray(opts) ? opts.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (o) { return o.content; }) : (typeof opts === 'string' ? opts.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : []);
      var optHtml = '<option value="">選択してください</option>' + list.map(function (o) { return '<option value="' + escapeHtml(o) + '">' + escapeHtml(o) + '</option>'; }).join('');
      return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><select id="' + id + '" name="' + name + '">' + optHtml + '</select></div>';
    }
    if (field.type === 'textarea') {
      return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><textarea id="' + id + '" name="' + name + '" rows="2"></textarea></div>';
    }
    var inputType = 'text';
    if (field.type === 'url' || field.type === 'tel' || field.type === 'email' || field.type === 'number' || field.type === 'date' || field.type === 'time') {
      inputType = field.type;
    }
    var placeholder = field.type === 'address_aerial' ? '住所・画像URL' : '';
    return '<div class="caller-form-field"><label for="' + id + '">' + escapeHtml(field.label) + '</label><input type="' + inputType + '" id="' + id + '" name="' + name + '"' + (placeholder ? ' placeholder="' + escapeHtml(placeholder) + '"' : '') + '></div>';
  }

  function buildCallerCompanyForm() {
    var config = getItemCustomizeBasic();
    var block1 = document.getElementById('caller-company-block-1');
    var block2 = document.getElementById('caller-company-block-2');
    if (!block1 || !block2) return;
    block1.innerHTML = '';
    block2.innerHTML = '';
    config.forEach(function (field, i) {
      var html = buildCallerFieldHtml('caller-company', field);
      if (i < 5) block1.insertAdjacentHTML('beforeend', html);
      else block2.insertAdjacentHTML('beforeend', html);
    });
  }

  function buildCallerResearchForm() {
    var config = getItemCustomizeResearch();
    var block1 = document.getElementById('caller-research-block-1');
    var block2 = document.getElementById('caller-research-block-2');
    if (!block1 || !block2) return;
    block1.innerHTML = '';
    block2.innerHTML = '';
    config.forEach(function (field, i) {
      var html = buildCallerFieldHtml('caller-research', field);
      if (i < 5) block1.insertAdjacentHTML('beforeend', html);
      else block2.insertAdjacentHTML('beforeend', html);
    });
  }

  function loadCallerCurrent() {
    var id = getCurrentCallListId();
    var lists = getLists();
    var list = id ? lists.find(function (l) { return l.id === id; }) : null;
    fillCallStatusSelect();
    var basicConfig = getItemCustomizeBasic();
    var researchConfig = getItemCustomizeResearch();
    function setFieldValue(prefix, field, value) {
      var el = document.getElementById(prefix + '-' + field.id);
      if (!el) return;
      if (field.type === 'checkbox') el.checked = !!value;
      else el.value = value != null ? value : '';
    }
    if (!list) {
      document.getElementById('caller-meta-phone-value').textContent = '—';
      var phoneDisplayEl = document.getElementById('caller-phone-display-value');
      if (phoneDisplayEl) phoneDisplayEl.textContent = '—';
      document.getElementById('caller-meta-updated-value').textContent = '—';
      document.getElementById('caller-meta-listname-value').textContent = '—';
      document.getElementById('caller-meta-industry-value').textContent = '—';
      document.getElementById('caller-meta-operator-value').textContent = '—';
      document.getElementById('caller-phone-input').value = '';
      basicConfig.forEach(function (f) { setFieldValue('caller-company', f, ''); });
      researchConfig.forEach(function (f) { setFieldValue('caller-research', f, ''); });
      document.getElementById('caller-memo').value = '';
      document.getElementById('caller-recall-date').value = '';
      setCallerRecallTimeValue('');
      document.getElementById('caller-call-history-tbody').innerHTML = '';
      return;
    }
    document.getElementById('caller-meta-phone-value').textContent = list.phone || '—';
    var phoneDisplayEl = document.getElementById('caller-phone-display-value');
    if (phoneDisplayEl) phoneDisplayEl.textContent = list.phone || '—';
    document.getElementById('caller-meta-updated-value').textContent = list.updatedAt || '—';
    document.getElementById('caller-meta-listname-value').textContent = list.listname || '—';
    document.getElementById('caller-meta-industry-value').textContent = list.industry || '—';
    document.getElementById('caller-meta-operator-value').textContent = list.operator || '—';
    document.getElementById('caller-phone-input').value = list.phone || '';
    basicConfig.forEach(function (f) { setFieldValue('caller-company', f, list[f.id]); });
    researchConfig.forEach(function (f) { setFieldValue('caller-research', f, list[f.id]); });
    document.getElementById('caller-memo').value = list.memo || '';
    document.getElementById('caller-recall-date').value = list.recallDate || '';
    setCallerRecallTimeValue(list.recallTime);
    renderCallerHistoryTable(list);
  }

  function fillCallerMemoTemplateSelect() {
    var sel = document.getElementById('caller-memo-template-select');
    if (!sel) return;
    var list = getMemoTemplates();
    sel.innerHTML = '<option value="">— 選択 —</option>' +
      list.map(function (t) {
        var label = (t.title || '無題') + (t.tag ? ' [' + t.tag + ']' : '');
        return '<option value="' + escapeHtml(t.id) + '">' + escapeHtml(label) + '</option>';
      }).join('');
  }

  function renderCallerHistoryTable(list) {
    var tbody = document.getElementById('caller-call-history-tbody');
    if (!tbody) return;
    var history = list.callHistory || [];
    if (history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #999;">履歴がありません</td></tr>';
      return;
    }
    tbody.innerHTML = history.map(function (h, i) {
      var rowNum = i + 1;
      var recallStr = [h.recallDate, h.recallTime].filter(Boolean).join(' ') || '—';
      var comment = h.comment != null ? escapeHtml(h.comment) : '';
      return '<tr><td>' + rowNum + '</td><td>' + escapeHtml(h.date || '') + '</td><td>' + escapeHtml(h.time || '') + '</td><td>' + escapeHtml(h.operator || '') + '</td><td>' + escapeHtml(h.result || '') + '</td><td>' + escapeHtml(recallStr) + '</td><td>' + comment + '</td></tr>';
    }).join('');
  }

  function getLastCallResultAndComment(list) {
    var h = (list.callHistory || []);
    var last = h.length ? h[h.length - 1] : null;
    return {
      result: last ? (last.result || list.callResult || '') : (list.callResult || ''),
      comment: last ? (last.comment || '') : ''
    };
  }

  function updateCallerRecallSummary() {
    var wrap = document.getElementById('caller-recall-summary-wrap');
    var countEl = document.getElementById('caller-recall-summary-count');
    if (!wrap || !countEl) return;
    var recalls = getRecallLists();
    var n = recalls.length;
    countEl.textContent = n > 0 ? '（' + n + '件）' : '';
    wrap.classList.toggle('hidden', n === 0);
  }

  function renderCallerRecallList() {
    var container = document.getElementById('caller-recall-list');
    var emptyEl = document.getElementById('caller-recall-empty');
    if (!container || !emptyEl) return;
    var recalls = getRecallLists();
    if (recalls.length === 0) {
      container.innerHTML = '';
      emptyEl.classList.remove('hidden');
      return;
    }
    emptyEl.classList.add('hidden');
    container.innerHTML = recalls.slice(0, 20).map(function (list) {
      var rc = getLastCallResultAndComment(list);
      var recallDt = [list.recallDate, list.recallTime].filter(Boolean).join(' ') || '—';
      return '<div class="caller-recall-item" data-list-id="' + escapeHtml(list.id) + '">' +
        '<span class="caller-recall-item-name">' + escapeHtml(list.name || '—') + '</span> ' +
        '<span class="caller-recall-item-date">' + escapeHtml(recallDt) + '</span> ' +
        '<button type="button" class="btn btn-primary btn-sm caller-recall-item-show-btn">表示する</button>' +
        '</div>';
    }).join('');
    container.querySelectorAll('.caller-recall-item-show-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var row = btn.closest('.caller-recall-item');
        var id = row && row.getAttribute('data-list-id');
        if (id) loadListIntoCaller(id);
      });
    });
  }

  function loadListIntoCaller(listId) {
    saveTodayCallList([listId]);
    currentCallIndex = 0;
    showPage('caller');
    loadCallerCurrent();
  }

  function renderRecallListPage() {
    var titleCount = document.getElementById('recall-list-total-count');
    var tbody = document.getElementById('recall-list-tbody');
    var emptyEl = document.getElementById('recall-list-empty');
    if (!tbody) return;
    var recalls = getRecallLists();
    var n = recalls.length;
    if (titleCount) titleCount.textContent = String(n);
    if (n === 0) {
      tbody.innerHTML = '';
      if (emptyEl) emptyEl.classList.remove('hidden');
      return;
    }
    if (emptyEl) emptyEl.classList.add('hidden');
    tbody.innerHTML = recalls.map(function (list) {
      var rc = getLastCallResultAndComment(list);
      var recallDt = (list.recallDate || '') + (list.recallTime ? ' ' + list.recallTime : '');
      return '<tr data-list-id="' + escapeHtml(list.id) + '">' +
        '<td>' + escapeHtml(recallDt || '—') + '</td>' +
        '<td>' + escapeHtml(list.phone || '—') + '</td>' +
        '<td>' + escapeHtml(list.listname || '—') + '</td>' +
        '<td>' + escapeHtml(list.name || '—') + '</td>' +
        '<td>' + escapeHtml(list.updatedAt || '—') + '</td>' +
        '<td>' + escapeHtml(rc.result || '—') + '</td>' +
        '<td>' + escapeHtml(rc.comment || '—') + '</td>' +
        '<td><button type="button" class="btn btn-primary btn-sm recall-row-show-btn">表示する</button></td>' +
        '</tr>';
    }).join('');
    tbody.querySelectorAll('.recall-row-show-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var row = btn.closest('tr');
        var id = row && row.getAttribute('data-list-id');
        if (id) loadListIntoCaller(id);
      });
    });
  }

  function saveCallerFormToList() {
    var id = getCurrentCallListId();
    if (!id) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === id; });
    if (!list) return;
    var basicConfig = getItemCustomizeBasic();
    var researchConfig = getItemCustomizeResearch();
    function getFieldValue(prefix, field) {
      var el = document.getElementById(prefix + '-' + field.id);
      if (!el) return '';
      if (field.type === 'checkbox') return el.checked ? '1' : '';
      return el.value || '';
    }
    basicConfig.forEach(function (f) { list[f.id] = getFieldValue('caller-company', f); });
    researchConfig.forEach(function (f) { list[f.id] = getFieldValue('caller-research', f); });
    list.memo = document.getElementById('caller-memo').value || '';
    list.updatedAt = new Date().toLocaleDateString('ja-JP');
    saveLists(lists);
  }

  var callerMemoInsertTemplateBtn = document.getElementById('caller-memo-insert-template');
  if (callerMemoInsertTemplateBtn) {
    callerMemoInsertTemplateBtn.addEventListener('click', function () {
      var sel = document.getElementById('caller-memo-template-select');
      var memoEl = document.getElementById('caller-memo');
      if (!sel || !memoEl) return;
      var id = sel.value;
      if (!id) return;
      var list = getMemoTemplates();
      var t = list.find(function (x) { return x.id === id; });
      if (!t || t.content == null) return;
      var current = memoEl.value || '';
      memoEl.value = current + (current && !current.endsWith('\n') ? '\n' : '') + t.content;
      sel.value = '';
    });
  }

  document.getElementById('caller-register-result-btn').addEventListener('click', function () {
    var id = getCurrentCallListId();
    if (!id) return;
    var lists = getLists();
    var list = lists.find(function (l) { return l.id === id; });
    if (!list) return;
    saveCallerFormToList();
    list = lists.find(function (l) { return l.id === id; });
    if (!list.callHistory) list.callHistory = [];
    var status = document.getElementById('caller-status-select').value;
    var recallDate = document.getElementById('caller-recall-date').value;
    var recallTime = getCallerRecallTimeValue();
    var topbarUser = document.getElementById('topbar-user');
    list.callHistory.push({
      date: new Date().toLocaleDateString('ja-JP'),
      time: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }),
      operator: topbarUser ? topbarUser.textContent : '',
      result: status,
      recallDate: recallDate,
      recallTime: recallTime,
      comment: ''
    });
    list.callResult = status;
    list.recallDate = recallDate;
    list.recallTime = recallTime;
    list.updatedAt = new Date().toLocaleDateString('ja-JP');
    saveLists(lists);
    renderCallerHistoryTable(list);
    currentCallIndex++;
    var ids = getTodayCallList();
    if (currentCallIndex >= ids.length) {
      loadCallerCurrent();
      showToast('架電リストをすべて完了しました');
    } else {
      loadCallerCurrent();
      var phoneInput = document.getElementById('caller-phone-input');
      if (phoneInput) {
        phoneInput.focus();
        phoneInput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    updateCallerRecallSummary();
    renderCallerRecallList();
  });

  var callerRecallShowAllBtn = document.getElementById('caller-recall-show-all-btn');
  if (callerRecallShowAllBtn) {
    callerRecallShowAllBtn.addEventListener('click', function () { showPage('recall-list'); });
  }
  var recallListBackBtn = document.getElementById('recall-list-back-to-caller');
  if (recallListBackBtn) {
    recallListBackBtn.addEventListener('click', function () { showPage('caller'); });
  }

  document.querySelectorAll('.detail-tabs .tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var tabName = tab.getAttribute('data-tab');
      document.querySelectorAll('.detail-tabs .tab').forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      document.querySelectorAll('.tab-pane').forEach(function (p) { p.classList.remove('active'); });
      var pane = document.getElementById('tab-' + tabName);
      if (pane) pane.classList.add('active');
    });
  });

  document.getElementById('detail-delete').addEventListener('click', function () {
    if (!currentDetailId || !confirm('このリストを削除しますか？')) return;
    var lists = getLists().filter(function (l) { return l.id !== currentDetailId; });
    saveLists(lists);
    closeDetailModal();
    applyFilter();
    renderListTable();
    updateFilteredCount();
  });

  document.getElementById('modal-close').addEventListener('click', closeDetailModal);
  var detailModalEl = document.getElementById('detail-modal');
  if (detailModalEl) {
    detailModalEl.querySelectorAll('.modal-backdrop').forEach(function (el) {
      el.addEventListener('click', closeDetailModal);
    });
  }

  var callerResetOpBtn = document.getElementById('caller-reset-op-btn');
  if (callerResetOpBtn) {
    callerResetOpBtn.addEventListener('click', function () {
      showPage('caller-select');
    });
  }

  var callerAutoCallBtn = document.getElementById('caller-auto-call-btn');
  if (callerAutoCallBtn) {
    callerAutoCallBtn.addEventListener('click', function () {
      showToast('オートコールは準備中です');
    });
  }

  fillFilterResearchGrid();
  fillFilterCallResultList();
  fillFilterOperatorSelects();
  (function initFilterBlockToggles() {
    var blocks = [
      ['filter-block-list-toggle', 'filter-block-list-body'],
      ['filter-block-research-toggle', 'filter-block-research-body'],
      ['filter-block-call-toggle', 'filter-block-call-body'],
      ['filter-block-update-toggle', 'filter-block-update-body'],
      ['filter-block-history-toggle', 'filter-block-history-body']
    ];
    blocks.forEach(function (pair) {
      var toggle = document.getElementById(pair[0]);
      var body = document.getElementById(pair[1]);
      if (!toggle || !body) return;
      toggle.addEventListener('click', function () {
        toggle.classList.toggle('collapsed');
        body.classList.toggle('filter-block-closed');
      });
    });
  })();
  applyFilter();
  renderDncTable();
  fillCallStatusSelect();
  fillCallerRecallTimeSelects();

  var analysisChartInstances = {};

  function fillAnalysisFilterDropdowns() {
    var ops = getOperators();
    var listNames = getListNameOrder();
    var industries = getIndustryOrder();
    var opSelects = ['analysis-op', 'analysis-area-op', 'analysis-list-op'];
    opSelects.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = '<option value="">指定無し</option>' + (ops.map(function (o) {
        var n = (o.name || o.id || '').toString();
        return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
      }).join(''));
    });
    var listSelects = ['analysis-listname', 'analysis-personal-listname', 'analysis-area-listname', 'analysis-list-listname'];
    listSelects.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = '<option value="">指定無し</option>' + (listNames.map(function (n) {
        return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
      }).join(''));
    });
    var industrySelects = ['analysis-industry', 'analysis-personal-industry', 'analysis-list-industry'];
    industrySelects.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = '<option value="">指定無し</option>' + (industries.map(function (n) {
        return '<option value="' + escapeHtml(n) + '">' + escapeHtml(n) + '</option>';
      }).join(''));
    });
  }

  function setAnalysisDefaultDates() {
    var today = new Date();
    var y = today.getFullYear();
    var m = String(today.getMonth() + 1).padStart(2, '0');
    var d = String(today.getDate()).padStart(2, '0');
    var todayStr = y + '-' + m + '-' + d;
    var weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 30);
    var fromStr = weekAgo.getFullYear() + '-' + String(weekAgo.getMonth() + 1).padStart(2, '0') + '-' + String(weekAgo.getDate()).padStart(2, '0');
    ['analysis-date', 'analysis-personal-date', 'analysis-area-date', 'analysis-list-date'].forEach(function (prefix) {
      var fromEl = document.getElementById(prefix + '-from');
      var toEl = document.getElementById(prefix + '-to');
      if (fromEl && !fromEl.value) fromEl.value = fromStr;
      if (toEl && !toEl.value) toEl.value = todayStr;
    });
  }

  function getAnalysisFiltersOverview() {
    return {
      operator: document.getElementById('analysis-op') ? document.getElementById('analysis-op').value : '',
      listname: document.getElementById('analysis-listname') ? document.getElementById('analysis-listname').value : '',
      industry: document.getElementById('analysis-industry') ? document.getElementById('analysis-industry').value : '',
      dateFrom: document.getElementById('analysis-date-from') ? document.getElementById('analysis-date-from').value : '',
      dateTo: document.getElementById('analysis-date-to') ? document.getElementById('analysis-date-to').value : '',
      axis: document.querySelector('input[name="analysis-axis"]:checked') ? document.querySelector('input[name="analysis-axis"]:checked').value : 'day'
    };
  }

  function getAnalysisFiltersPersonal() {
    return {
      listname: document.getElementById('analysis-personal-listname') ? document.getElementById('analysis-personal-listname').value : '',
      industry: document.getElementById('analysis-personal-industry') ? document.getElementById('analysis-personal-industry').value : '',
      dateFrom: document.getElementById('analysis-personal-date-from') ? document.getElementById('analysis-personal-date-from').value : '',
      dateTo: document.getElementById('analysis-personal-date-to') ? document.getElementById('analysis-personal-date-to').value : ''
    };
  }

  function getAnalysisFiltersArea() {
    return {
      operator: document.getElementById('analysis-area-op') ? document.getElementById('analysis-area-op').value : '',
      listname: document.getElementById('analysis-area-listname') ? document.getElementById('analysis-area-listname').value : '',
      dateFrom: document.getElementById('analysis-area-date-from') ? document.getElementById('analysis-area-date-from').value : '',
      dateTo: document.getElementById('analysis-area-date-to') ? document.getElementById('analysis-area-date-to').value : ''
    };
  }

  function getAnalysisFiltersList() {
    return {
      operator: document.getElementById('analysis-list-op') ? document.getElementById('analysis-list-op').value : '',
      listname: document.getElementById('analysis-list-listname') ? document.getElementById('analysis-list-listname').value : '',
      industry: document.getElementById('analysis-list-industry') ? document.getElementById('analysis-list-industry').value : '',
      dateFrom: document.getElementById('analysis-list-date-from') ? document.getElementById('analysis-list-date-from').value : '',
      dateTo: document.getElementById('analysis-list-date-to') ? document.getElementById('analysis-list-date-to').value : '',
      axis: document.querySelector('input[name="analysis-list-axis"]:checked') ? document.querySelector('input[name="analysis-list-axis"]:checked').value : 'day'
    };
  }

  function computeAnalysisKpis(records) {
    var total = records.length;
    var valid = records.filter(function (r) { return isAnalysisYuko(r.result); }).length;
    var mikomi = records.filter(function (r) { return isAnalysisMikomi(r.result); }).length;
    var juyo = records.filter(function (r) { return isAnalysisJuyo(r.result); }).length;
    var validRate = total > 0 ? (100 * valid / total).toFixed(2) : '0.00';
    var mikomiRate = total > 0 ? (100 * mikomi / total).toFixed(2) : '0.00';
    var juyoRate = total > 0 ? (100 * juyo / total).toFixed(2) : '0.00';
    return {
      totalCalls: total,
      validCalls: valid,
      validRate: validRate,
      mikomi: mikomi,
      mikomiRate: mikomiRate,
      juyo: juyo,
      juyoRate: juyoRate
    };
  }

  function renderAnalysisMetricsGrid(containerId, kpis) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var k = kpis;
    el.innerHTML = '<div class="analysis-metric-card"><span class="label">受注件数</span><span class="value">' + (k.juyo || 0) + '件</span></div>' +
      '<div class="analysis-metric-card"><span class="label">総コール数</span><span class="value">' + (k.totalCalls || 0) + '件</span></div>' +
      '<div class="analysis-metric-card"><span class="label">有効コール数</span><span class="value">' + (k.validCalls || 0) + '件</span></div>' +
      '<div class="analysis-metric-card"><span class="label">有効コール率</span><span class="value">' + (k.validRate || '0.00') + '%</span></div>' +
      '<div class="analysis-metric-card"><span class="label">見込み件数</span><span class="value">' + (k.mikomi || 0) + '件</span></div>' +
      '<div class="analysis-metric-card"><span class="label">見込み効率</span><span class="value">' + (k.mikomiRate || '0.00') + '%</span></div>' +
      '<div class="analysis-metric-card"><span class="label">実架電件数</span><span class="value">' + (k.totalCalls || 0) + '件</span></div>' +
      '<div class="analysis-metric-card"><span class="label">受注効率</span><span class="value">' + (k.juyoRate || '0.00') + '%</span></div>';
  }

  function getTimeSeriesData(records, axis) {
    var buckets = {};
    records.forEach(function (r) {
      var key;
      if (axis === 'hour') {
        var hour = 0;
        if (r.time) {
          var parts = r.time.toString().split(':');
          hour = parseInt(parts[0], 10) || 0;
        }
        key = hour + '時';
      } else {
        key = r.date || '不明';
      }
      buckets[key] = (buckets[key] || 0) + 1;
    });
    var keys = Object.keys(buckets);
    if (axis === 'hour') {
        keys.sort(function (a, b) { return parseInt(a, 10) - parseInt(b, 10); });
    } else {
        keys.sort();
    }
    return { labels: keys, values: keys.map(function (k) { return buckets[k]; }) };
  }

  function renderAnalysisChart(canvasId, key, labels, values, title) {
    if (typeof Chart === 'undefined') return;
    var canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (analysisChartInstances[key]) {
      analysisChartInstances[key].destroy();
      analysisChartInstances[key] = null;
    }
    var ctx = canvas.getContext('2d');
    analysisChartInstances[key] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: title || '架電数',
          data: values,
          borderColor: 'rgb(75, 192, 192)',
          backgroundColor: 'rgba(75, 192, 192, 0.1)',
          tension: 0.2,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true },
          x: { maxRotation: 45 }
        }
      }
    });
  }

  function renderAnalysisOverview() {
    var filters = getAnalysisFiltersOverview();
    var records = getAnalysisCallRecords(filters);
    var kpis = computeAnalysisKpis(records);
    renderAnalysisMetricsGrid('analysis-overview-metrics', kpis);
    var ts = getTimeSeriesData(records, filters.axis);
    renderAnalysisChart('analysis-overview-chart', 'overview', ts.labels, ts.values, '架電数');
    var thead = document.getElementById('analysis-overview-thead');
    var tbody = document.getElementById('analysis-overview-tbody');
    var emptyEl = document.getElementById('analysis-overview-empty');
    if (thead && tbody) {
      thead.innerHTML = '<tr><th>日付</th><th>時間</th><th>担当OP</th><th>架電結果</th><th>リスト名</th><th>業種</th></tr>';
      if (records.length === 0) {
        tbody.innerHTML = '';
        if (emptyEl) { emptyEl.classList.remove('hidden'); emptyEl.textContent = '条件に一致するデータがありません。'; }
      } else {
        if (emptyEl) emptyEl.classList.add('hidden');
        tbody.innerHTML = records.slice(0, 500).map(function (r) {
          return '<tr><td>' + escapeHtml(r.date) + '</td><td>' + escapeHtml(r.time) + '</td><td>' + escapeHtml(r.operator) + '</td><td>' + escapeHtml(r.result) + '</td><td>' + escapeHtml(r.listname) + '</td><td>' + escapeHtml(r.industry) + '</td></tr>';
        }).join('');
        if (records.length > 500) tbody.innerHTML += '<tr><td colspan="6">… 他 ' + (records.length - 500) + ' 件</td></tr>';
      }
    }
  }

  function renderAnalysisPersonal() {
    var filters = getAnalysisFiltersPersonal();
    var records = getAnalysisCallRecords(filters);
    var byOp = {};
    records.forEach(function (r) {
      var op = r.operator || '（未設定）';
      if (!byOp[op]) byOp[op] = [];
      byOp[op].push(r);
    });
    var opNames = Object.keys(byOp).sort();
    var kpis = computeAnalysisKpis(records);
    renderAnalysisMetricsGrid('analysis-personal-metrics', kpis);
    var opLabels = opNames.slice(0, 20);
    var opValues = opLabels.map(function (op) { return byOp[op].length; });
    renderAnalysisChart('analysis-personal-chart', 'personal', opLabels, opValues, '架電数');
    var thead = document.getElementById('analysis-personal-thead');
    var tbody = document.getElementById('analysis-personal-tbody');
    var emptyEl = document.getElementById('analysis-personal-empty');
    if (thead && tbody) {
      thead.innerHTML = '<tr><th>順位</th><th>担当OP</th><th>架電数</th><th>有効コール</th><th>見込み</th><th>成約</th><th>有効率</th><th>成約率</th></tr>';
      if (opNames.length === 0) {
        tbody.innerHTML = '';
        if (emptyEl) { emptyEl.classList.remove('hidden'); }
      } else {
        if (emptyEl) emptyEl.classList.add('hidden');
        var totalCallsAll = records.length;
        tbody.innerHTML = opNames.map(function (op, i) {
          var arr = byOp[op];
          var total = arr.length;
          var valid = arr.filter(function (r) { return isAnalysisYuko(r.result); }).length;
          var mikomi = arr.filter(function (r) { return isAnalysisMikomi(r.result); }).length;
          var juyo = arr.filter(function (r) { return isAnalysisJuyo(r.result); }).length;
          var validRate = total > 0 ? (100 * valid / total).toFixed(1) : '0';
          var juyoRate = total > 0 ? (100 * juyo / total).toFixed(1) : '0';
          return '<tr><td>' + (i + 1) + '</td><td>' + escapeHtml(op) + '</td><td>' + total + '</td><td>' + valid + '</td><td>' + mikomi + '</td><td>' + juyo + '</td><td>' + validRate + '%</td><td>' + juyoRate + '%</td></tr>';
        }).join('');
      }
    }
  }

  function renderAnalysisArea() {
    var filters = getAnalysisFiltersArea();
    var records = getAnalysisCallRecords(filters);
    var byIndustry = {};
    records.forEach(function (r) {
      var ind = r.industry || '（未設定）';
      if (!byIndustry[ind]) byIndustry[ind] = [];
      byIndustry[ind].push(r);
    });
    var industries = Object.keys(byIndustry).sort();
    var kpis = computeAnalysisKpis(records);
    renderAnalysisMetricsGrid('analysis-area-metrics', kpis);
    var indLabels = industries.slice(0, 20);
    var indValues = indLabels.map(function (i) { return byIndustry[i].length; });
    renderAnalysisChart('analysis-area-chart', 'area', indLabels, indValues, '架電数');
    var thead = document.getElementById('analysis-area-thead');
    var tbody = document.getElementById('analysis-area-tbody');
    var emptyEl = document.getElementById('analysis-area-empty');
    if (thead && tbody) {
      thead.innerHTML = '<tr><th>業種</th><th>架電数</th><th>有効コール</th><th>見込み</th><th>成約</th><th>有効率</th><th>成約率</th></tr>';
      if (industries.length === 0) {
        tbody.innerHTML = '';
        if (emptyEl) { emptyEl.classList.remove('hidden'); }
      } else {
        if (emptyEl) emptyEl.classList.add('hidden');
        tbody.innerHTML = industries.map(function (ind) {
          var arr = byIndustry[ind];
          var total = arr.length;
          var valid = arr.filter(function (r) { return isAnalysisYuko(r.result); }).length;
          var mikomi = arr.filter(function (r) { return isAnalysisMikomi(r.result); }).length;
          var juyo = arr.filter(function (r) { return isAnalysisJuyo(r.result); }).length;
          var validRate = total > 0 ? (100 * valid / total).toFixed(1) : '0';
          var juyoRate = total > 0 ? (100 * juyo / total).toFixed(1) : '0';
          return '<tr><td>' + escapeHtml(ind) + '</td><td>' + total + '</td><td>' + valid + '</td><td>' + mikomi + '</td><td>' + juyo + '</td><td>' + validRate + '%</td><td>' + juyoRate + '%</td></tr>';
        }).join('');
      }
    }
  }

  function renderAnalysisList() {
    var filters = getAnalysisFiltersList();
    var records = getAnalysisCallRecords(filters);
    var byList = {};
    records.forEach(function (r) {
      var name = r.listname || '（未設定）';
      if (!byList[name]) byList[name] = [];
      byList[name].push(r);
    });
    var listNames = Object.keys(byList).sort();
    var kpis = computeAnalysisKpis(records);
    renderAnalysisMetricsGrid('analysis-metrics', kpis);
    var ts = getTimeSeriesData(records, filters.axis);
    renderAnalysisChart('analysis-chart', 'list', ts.labels, ts.values, '架電数');
    var thead = document.getElementById('analysis-list-thead');
    var tbody = document.getElementById('analysis-list-tbody');
    var emptyEl = document.getElementById('analysis-empty');
    if (thead && tbody) {
      thead.innerHTML = '<tr><th>リスト名</th><th>架電数</th><th>有効コール</th><th>見込み</th><th>成約</th><th>有効率</th><th>成約率</th></tr>';
      if (listNames.length === 0) {
        tbody.innerHTML = '';
        if (emptyEl) { emptyEl.classList.remove('hidden'); emptyEl.textContent = '条件に一致するデータがありません。'; }
      } else {
        if (emptyEl) emptyEl.classList.add('hidden');
        tbody.innerHTML = listNames.map(function (name) {
          var arr = byList[name];
          var total = arr.length;
          var valid = arr.filter(function (r) { return isAnalysisYuko(r.result); }).length;
          var mikomi = arr.filter(function (r) { return isAnalysisMikomi(r.result); }).length;
          var juyo = arr.filter(function (r) { return isAnalysisJuyo(r.result); }).length;
          var validRate = total > 0 ? (100 * valid / total).toFixed(1) : '0';
          var juyoRate = total > 0 ? (100 * juyo / total).toFixed(1) : '0';
          return '<tr><td>' + escapeHtml(name) + '</td><td>' + total + '</td><td>' + valid + '</td><td>' + mikomi + '</td><td>' + juyo + '</td><td>' + validRate + '%</td><td>' + juyoRate + '%</td></tr>';
        }).join('');
      }
    }
  }

  document.getElementById('analysis-apply-btn').addEventListener('click', renderAnalysisOverview);
  var personalApply = document.getElementById('analysis-personal-apply-btn');
  if (personalApply) personalApply.addEventListener('click', renderAnalysisPersonal);
  var areaApply = document.getElementById('analysis-area-apply-btn');
  if (areaApply) areaApply.addEventListener('click', renderAnalysisArea);
  var listApply = document.getElementById('analysis-list-apply-btn');
  if (listApply) listApply.addEventListener('click', renderAnalysisList);

  document.querySelectorAll('.caller-recall-preset-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var preset = this.getAttribute('data-recall-preset');
      if (preset) applyRecallPreset(preset);
    });
  });
})();
