/**
 * 30 關卡模式設定
 * twoWay: false = 4線單向 | true = 左2線逆向來車 + 右2線順向車
 */
export const LEVELS = [
  { id: 1, name: '晨曦試駕', targetKm: 5, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 0.65, skyMode: 'sunrise', desc: '完成 5 km 駕駛，熟悉方向盤與張嘴加速' },
  { id: 2, name: '日光巡航', targetKm: 6, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 0.72, skyMode: 'day', desc: '完成 6 km 晴朗大道駕駛' },
  { id: 3, name: '無傷夕陽道', targetKm: 5, twoWay: false, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 0.72, skyMode: 'sunset', desc: '完成 5 km 且全程無碰撞' },
  { id: 4, name: '午夜限時賽', targetKm: 8, twoWay: false, hearts: 3, noCrash: false, timeLimitS: 120, minAvgKmh: null, noHeal: false, trafficDensity: 0.78, skyMode: 'night', desc: '限時 2 分鐘內抵達 8 km 終點' },
  { id: 5, name: '逆向初體驗', targetKm: 6, twoWay: true, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 0.7, skyMode: 'day', desc: '雙向道路！左側 2 線為對向來車，完成 6 km' },

  { id: 6, name: '極速晨光', targetKm: 8, twoWay: false, hearts: 3, noCrash: false, timeLimitS: 110, minAvgKmh: null, noHeal: false, trafficDensity: 0.82, skyMode: 'sunrise', desc: '限時 1 分 50 秒內完成 8 km' },
  { id: 7, name: '雙向午后', targetKm: 8, twoWay: true, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 0.78, skyMode: 'day', desc: '雙向車道完成 8 km，注意左方逆向車頭燈' },
  { id: 8, name: '玻璃心挑戰', targetKm: 8, twoWay: false, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 0.82, skyMode: 'cycle', desc: '僅 1 條命且無回血道具，完成 8 km' },
  { id: 9, name: '高均速試煉', targetKm: 10, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: 365, noHeal: false, trafficDensity: 0.85, skyMode: 'sunset', desc: '完成 10 km 且平均時速需達 365 km/h 以上' },
  { id: 10, name: '雙向十里衝刺', targetKm: 10, twoWay: true, hearts: 3, noCrash: false, timeLimitS: 150, minAvgKmh: null, noHeal: false, trafficDensity: 0.85, skyMode: 'night', desc: '雙向道路！2 分 30 秒內衝刺 10 km' },

  { id: 11, name: '車陣穿梭者', targetKm: 12, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 1.2, skyMode: 'day', desc: '高密度單向車陣中完成 12 km' },
  { id: 12, name: '逆行無傷', targetKm: 8, twoWay: true, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 0.95, skyMode: 'sunrise', desc: '雙向道路完成 8 km 且零碰撞' },
  { id: 13, name: '黃昏狂飆', targetKm: 12, twoWay: false, hearts: 3, noCrash: false, timeLimitS: 130, minAvgKmh: null, noHeal: false, trafficDensity: 1.15, skyMode: 'sunset', desc: '限時 2 分 10 秒內完成 12 km' },
  { id: 14, name: '雙向耐力賽', targetKm: 12, twoWay: true, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: false, trafficDensity: 1.1, skyMode: 'cycle', desc: '體驗日夜交替的雙向 12 km 長途駕駛' },
  { id: 15, name: '不准減速', targetKm: 10, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: 410, noHeal: false, trafficDensity: 1.12, skyMode: 'night', desc: '完成 10 km，全程平均時速需達 410 km/h' },

  { id: 16, name: '雙重危機', targetKm: 12, twoWay: true, hearts: 2, noCrash: false, timeLimitS: 150, minAvgKmh: null, noHeal: false, trafficDensity: 1.15, skyMode: 'sunset', desc: '只有 2 條命！雙向道路 2 分 30 秒內跑完 12 km' },
  { id: 17, name: '零失誤十二里', targetKm: 12, twoWay: false, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 1.22, skyMode: 'night', desc: '12 km 無碰撞高密度夜間挑戰' },
  { id: 18, name: '雙向音速', targetKm: 10, twoWay: true, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: 390, noHeal: false, trafficDensity: 1.12, skyMode: 'day', desc: '雙向道路 10 km，平均時速需達 390 km/h' },
  { id: 19, name: '長途奔襲', targetKm: 15, twoWay: false, hearts: 3, noCrash: false, timeLimitS: 165, minAvgKmh: null, noHeal: false, trafficDensity: 1.2, skyMode: 'cycle', desc: '限時 2 分 45 秒內完成 15 km' },
  { id: 20, name: '霓虹雙向魔王', targetKm: 15, twoWay: true, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 1.22, skyMode: 'night', desc: '雙向 15 km，全程無回血愛心' },

  { id: 21, name: '極限閃避大師', targetKm: 14, twoWay: false, hearts: 1, noCrash: true, timeLimitS: 160, minAvgKmh: null, noHeal: true, trafficDensity: 1.25, skyMode: 'sunset', desc: '無碰撞且限時 2 分 40 秒內完成 14 km' },
  { id: 22, name: '逆行暴風', targetKm: 14, twoWay: true, hearts: 2, noCrash: false, timeLimitS: 165, minAvgKmh: null, noHeal: false, trafficDensity: 1.25, skyMode: 'sunrise', desc: '雙向車道 2 條命，2 分 45 秒內跑完 14 km' },
  { id: 23, name: '全速前進', targetKm: 15, twoWay: false, hearts: 3, noCrash: false, timeLimitS: null, minAvgKmh: 430, noHeal: false, trafficDensity: 1.28, skyMode: 'day', desc: '15 km 賽程平均時速需達 430 km/h 以上' },
  { id: 24, name: '夜幕雙向無傷', targetKm: 12, twoWay: true, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 1.2, skyMode: 'night', desc: '雙向道路 12 km 無碰撞極限挑戰' },
  { id: 25, name: '二十公里前哨', targetKm: 18, twoWay: false, hearts: 2, noCrash: false, timeLimitS: 195, minAvgKmh: null, noHeal: true, trafficDensity: 1.3, skyMode: 'cycle', desc: '2 條命、無回血，3 分 15 秒內跑完 18 km' },

  { id: 26, name: '雙向十五里無傷', targetKm: 15, twoWay: true, hearts: 1, noCrash: true, timeLimitS: null, minAvgKmh: null, noHeal: true, trafficDensity: 1.25, skyMode: 'cycle', desc: '雙向道路 15 km 全程零碰撞' },
  { id: 27, name: '超音速十八里', targetKm: 18, twoWay: false, hearts: 3, noCrash: false, timeLimitS: 160, minAvgKmh: 420, noHeal: false, trafficDensity: 1.35, skyMode: 'night', desc: '2 分 40 秒內完成 18 km 且均速 ≥ 420 km/h' },
  { id: 28, name: '單命雙向修羅', targetKm: 15, twoWay: true, hearts: 1, noCrash: true, timeLimitS: 180, minAvgKmh: null, noHeal: true, trafficDensity: 1.32, skyMode: 'sunset', desc: '雙向 15 km、零碰撞、限時 3 分鐘' },
  { id: 29, name: '二十里耐力極限', targetKm: 20, twoWay: false, hearts: 2, noCrash: false, timeLimitS: 185, minAvgKmh: null, noHeal: true, trafficDensity: 1.4, skyMode: 'cycle', desc: '2 條命無回血，3 分 05 秒內完成 20 km' },
  { id: 30, name: '最終試煉：霓虹之王', targetKm: 20, twoWay: true, hearts: 3, noCrash: false, timeLimitS: 195, minAvgKmh: 390, noHeal: true, trafficDensity: 1.45, skyMode: 'cycle', desc: '雙向 20 km、限時 3 分 15 秒、均速 ≥ 390、無回血' },
];
