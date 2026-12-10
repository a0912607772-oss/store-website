// Schedule configuration and helpers for 宏道柒柒
export const WEEK_NAMES = ['日', '一', '二', '三', '四', '五', '六'];

export function getDefaultDayConfig(day) {
  const weekIdx = (day + 1) % 7;
  const weekChar = WEEK_NAMES[weekIdx];

  // 12/16 尖點科技出勤日預設進修保護隱私
  if (day === 16) {
    return {
      day,
      week: weekChar,
      status: 'study',
      slotInfo: '全天進修',
      subnote: '專業研習時段',
      slots: []
    };
  }

  if (weekChar === '一' || weekChar === '五') {
    return {
      day,
      week: weekChar,
      status: 'off',
      slotInfo: '全天不開放',
      subnote: '週' + weekChar + '固定不開放',
      slots: []
    };
  } else if (weekChar === '六') {
    return {
      day,
      week: weekChar,
      status: 'avail',
      slotInfo: '19:00 後開放',
      subnote: '日間進修／已額滿',
      slots: [
        '晚間 19:00 - 20:30',
        '晚間 20:30 - 22:00',
        '夜間 22:00 - 23:30',
        '晚間其他時段（私訊討論）'
      ]
    };
  } else if (weekChar === '日') {
    return {
      day,
      week: weekChar,
      status: 'avail',
      slotInfo: '14:00 後開放',
      subnote: '上午進修／已額滿',
      slots: [
        '下午 14:00 - 16:00',
        '下午 16:00 - 18:00',
        '晚間 19:00 - 21:00',
        '晚間 21:00 以後',
        '週日其他時段（私訊討論）'
      ]
    };
  } else if (weekChar === '三') {
    return {
      day,
      week: weekChar,
      status: 'avail',
      slotInfo: '全天開放',
      subnote: '早/中/晚皆可約',
      slots: [
        '上午 10:00 - 12:00',
        '下午 13:30 - 15:30',
        '下午 15:30 - 17:30',
        '晚間 18:30 - 21:00',
        '週三其他時段（私訊討論）'
      ]
    };
  } else {
    // 週二、週四
    return {
      day,
      week: weekChar,
      status: 'avail',
      slotInfo: '13:30 - 17:30',
      subnote: '晚間進修／已額滿',
      slots: [
        '下午 13:30 - 15:30',
        '下午 15:30 - 17:30',
        '晚間時段（洽詢候補）',
        '其他時段（私訊討論）'
      ]
    };
  }
}
