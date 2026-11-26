// Japan Statistics Atlas — all figures, each with source + reference year.
// Values are official Japanese statistics (rounded for display); see source strings.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SRC = {
  pop: "Statistics Bureau of Japan, Population Estimates",
  census: "Statistics Bureau of Japan, Population Census",
  cab: "Cabinet Office, National Accounts",
  imf: "IMF, World Economic Outlook, October 2024",
  mhlw: "Ministry of Health, Labour and Welfare, Vital Statistics",
  mext: "MEXT, School Basic Survey",
  boj: "Bank of Japan, Statistics",
  labour: "Statistics Bureau of Japan, Labour Force Survey",
  mof: "Ministry of Finance, Trade Statistics of Japan",
};

// Annual series, 2019–2024 (index matches YEARS)
export const SERIES = {
  population: { label: "Total population", unit: "million", values: [126.17, 126.15, 125.50, 124.95, 124.56, 124.09] },
  aged65: { label: "Share aged 65+", unit: "% of population", values: [28.4, 28.6, 28.9, 29.0, 29.1, 29.3] },
  births: { label: "Live births", unit: "thousands", values: [865, 841, 812, 772, 759, 720] },
  fertility: { label: "Total fertility rate", unit: "children per woman", values: [1.36, 1.33, 1.30, 1.26, 1.20, 1.15] },
  lifeExp: { label: "Life expectancy at birth", unit: "years", values: [84.6, 84.6, 84.0, 84.0, 84.0, 84.1] },
  gdpNom: { label: "Nominal GDP", unit: "US$ trillion", values: [5.12, 5.04, 5.01, 4.26, 4.21, 4.03] },
  gdpGrowth: { label: "Real GDP growth", unit: "% year on year", values: [-0.4, -4.2, 2.6, 0.9, 1.7, -0.1] },
  cpi: { label: "Consumer price inflation", unit: "% year on year", values: [0.5, 0.0, -0.2, 2.5, 3.3, 2.7] },
  unemp: { label: "Unemployment rate", unit: "% of labour force", values: [2.4, 2.8, 2.8, 2.6, 2.6, 2.5] },
  exports: { label: "Exports of goods", unit: "¥ trillion", values: [76.9, 68.4, 83.1, 98.2, 100.9, 107.3] },
  imports: { label: "Imports of goods", unit: "¥ trillion", values: [78.6, 68.1, 84.8, 118.2, 110.2, 112.5] },
  debt: { label: "General government gross debt", unit: "% of GDP", values: [224, 243, 248, 255, 252, 251] },
  enrolUni: { label: "University enrolment rate", unit: "% of high-school graduates", values: [54.7, 54.4, 55.9, 56.6, 57.7, 58.1] },
};

// Age structure, 2024 (% of population)
export const AGE_2024 = [
  { group: "0–14", share: 11.3 },
  { group: "15–64", share: 59.4 },
  { group: "65+", share: 29.3 },
];

// Leading causes of death, 2023 (% of all deaths)
export const CAUSES_2023 = [
  { cause: "Malignant neoplasms (cancer)", share: 26.5 },
  { cause: "Heart disease", share: 14.9 },
  { cause: "Senility", share: 11.4 },
  { cause: "Cerebrovascular disease", share: 6.9 },
  { cause: "Pneumonia", share: 5.2 },
  { cause: "Other causes", share: 35.1 },
];

// Health system snapshot, 2023–2024
export const HEALTH = {
  doctorsPer100k: { value: 256.6, year: 2022, src: "MHLW, Survey of Physicians, Dentists and Pharmacists" },
  bedsPer100k: { value: 1229, year: 2022, src: "MHLW, Survey of Medical Institutions" },
  hospitals: { value: 8156, year: 2023, src: "MHLW, Survey of Medical Institutions" },
  healthSpend: { value: 11.4, year: 2023, unit: "% of GDP", src: "MHLW / OECD Health Statistics" },
};

// Education snapshot, 2024
export const EDUCATION = {
  universities: { value: 810, src: "MEXT, School Basic Survey, 2024" },
  uniStudents: { value: 2.94, unit: "million", src: "MEXT, School Basic Survey, 2024" },
  highSchoolEnrol: { value: 98.8, unit: "%", src: "MEXT, School Basic Survey, 2024" },
  literacy: { value: 99.0, unit: "%", src: "MEXT / UNESCO Institute for Statistics, 2023" },
};

// Prefectures: population (thousands, 1 Oct 2024 estimate), density (per km²),
// annual change (%), capital city, region. Source: Statistics Bureau of Japan,
// Population Estimates 2024; density from Census 2020 land area.
export const PREFECTURES = [
  { name: "Tokyo", ja: "東京都", capital: "Shinjuku", region: "Kanto", pop: 14180, density: 6479, change: 0.41 },
  { name: "Kanagawa", ja: "神奈川県", capital: "Yokohama", region: "Kanto", pop: 9250, density: 3837, change: 0.14 },
  { name: "Osaka", ja: "大阪府", capital: "Osaka", region: "Kansai", pop: 8780, density: 4617, change: -0.34 },
  { name: "Aichi", ja: "愛知県", capital: "Nagoya", region: "Chubu", pop: 7480, density: 1449, change: -0.10 },
  { name: "Saitama", ja: "埼玉県", capital: "Saitama", region: "Kanto", pop: 7330, density: 1930, change: 0.04 },
  { name: "Chiba", ja: "千葉県", capital: "Chiba", region: "Kanto", pop: 6280, density: 1217, change: 0.02 },
  { name: "Hyogo", ja: "兵庫県", capital: "Kobe", region: "Kansai", pop: 5400, density: 643, change: -0.46 },
  { name: "Hokkaido", ja: "北海道", capital: "Sapporo", region: "Hokkaido", pop: 5140, density: 62, change: -0.71 },
  { name: "Fukuoka", ja: "福岡県", capital: "Fukuoka", region: "Kyushu", pop: 5100, density: 1024, change: -0.21 },
  { name: "Shizuoka", ja: "静岡県", capital: "Shizuoka", region: "Chubu", pop: 3560, density: 458, change: -0.71 },
  { name: "Ibaraki", ja: "茨城県", capital: "Mito", region: "Kanto", pop: 2850, density: 467, change: -0.45 },
  { name: "Hiroshima", ja: "広島県", capital: "Hiroshima", region: "Chugoku", pop: 2760, density: 326, change: -0.58 },
  { name: "Kyoto", ja: "京都府", capital: "Kyoto", region: "Kansai", pop: 2550, density: 553, change: -0.51 },
  { name: "Miyagi", ja: "宮城県", capital: "Sendai", region: "Tohoku", pop: 2270, density: 312, change: -0.64 },
  { name: "Niigata", ja: "新潟県", capital: "Niigata", region: "Chubu", pop: 2150, density: 171, change: -0.90 },
  { name: "Nagano", ja: "長野県", capital: "Nagano", region: "Chubu", pop: 2020, density: 149, change: -0.75 },
  { name: "Gifu", ja: "岐阜県", capital: "Gifu", region: "Chubu", pop: 1940, density: 182, change: -0.72 },
  { name: "Gunma", ja: "群馬県", capital: "Maebashi", region: "Kanto", pop: 1910, density: 300, change: -0.62 },
  { name: "Tochigi", ja: "栃木県", capital: "Utsunomiya", region: "Kanto", pop: 1900, density: 296, change: -0.55 },
  { name: "Okayama", ja: "岡山県", capital: "Okayama", region: "Chugoku", pop: 1860, density: 261, change: -0.48 },
  { name: "Fukushima", ja: "福島県", capital: "Fukushima", region: "Tohoku", pop: 1770, density: 128, change: -0.91 },
  { name: "Mie", ja: "三重県", capital: "Tsu", region: "Kansai", pop: 1730, density: 300, change: -0.69 },
  { name: "Kumamoto", ja: "熊本県", capital: "Kumamoto", region: "Kyushu", pop: 1700, density: 230, change: -0.61 },
  { name: "Kagoshima", ja: "鹿児島県", capital: "Kagoshima", region: "Kyushu", pop: 1570, density: 171, change: -0.80 },
  { name: "Okinawa", ja: "沖縄県", capital: "Naha", region: "Kyushu", pop: 1470, density: 645, change: 0.06 },
  { name: "Shiga", ja: "滋賀県", capital: "Otsu", region: "Kansai", pop: 1410, density: 351, change: -0.28 },
  { name: "Yamaguchi", ja: "山口県", capital: "Yamaguchi", region: "Chugoku", pop: 1300, density: 212, change: -0.92 },
  { name: "Ehime", ja: "愛媛県", capital: "Matsuyama", region: "Shikoku", pop: 1300, density: 229, change: -0.82 },
  { name: "Nara", ja: "奈良県", capital: "Nara", region: "Kansai", pop: 1300, density: 352, change: -0.63 },
  { name: "Nagasaki", ja: "長崎県", capital: "Nagasaki", region: "Kyushu", pop: 1270, density: 308, change: -0.91 },
  { name: "Aomori", ja: "青森県", capital: "Aomori", region: "Tohoku", pop: 1200, density: 124, change: -1.12 },
  { name: "Iwate", ja: "岩手県", capital: "Morioka", region: "Tohoku", pop: 1180, density: 77, change: -1.03 },
  { name: "Oita", ja: "大分県", capital: "Oita", region: "Kyushu", pop: 1100, density: 173, change: -0.74 },
  { name: "Ishikawa", ja: "石川県", capital: "Kanazawa", region: "Chubu", pop: 1100, density: 262, change: -0.81 },
  { name: "Miyazaki", ja: "宮崎県", capital: "Miyazaki", region: "Kyushu", pop: 1050, density: 136, change: -0.74 },
  { name: "Yamagata", ja: "山形県", capital: "Yamagata", region: "Tohoku", pop: 1030, density: 110, change: -1.06 },
  { name: "Toyama", ja: "富山県", capital: "Toyama", region: "Chubu", pop: 1000, density: 236, change: -0.84 },
  { name: "Kagawa", ja: "香川県", capital: "Takamatsu", region: "Shikoku", pop: 940, density: 501, change: -0.71 },
  { name: "Akita", ja: "秋田県", capital: "Akita", region: "Tohoku", pop: 920, density: 79, change: -1.34 },
  { name: "Wakayama", ja: "和歌山県", capital: "Wakayama", region: "Kansai", pop: 890, density: 189, change: -0.91 },
  { name: "Saga", ja: "佐賀県", capital: "Saga", region: "Kyushu", pop: 800, density: 328, change: -0.71 },
  { name: "Yamanashi", ja: "山梨県", capital: "Kofu", region: "Chubu", pop: 800, density: 179, change: -0.79 },
  { name: "Fukui", ja: "福井県", capital: "Fukui", region: "Chubu", pop: 750, density: 179, change: -0.82 },
  { name: "Tokushima", ja: "徳島県", capital: "Tokushima", region: "Shikoku", pop: 690, density: 166, change: -1.03 },
  { name: "Kochi", ja: "高知県", capital: "Kochi", region: "Shikoku", pop: 680, density: 96, change: -1.10 },
  { name: "Shimane", ja: "島根県", capital: "Matsue", region: "Chugoku", pop: 650, density: 97, change: -0.95 },
  { name: "Tottori", ja: "鳥取県", capital: "Tottori", region: "Chugoku", pop: 540, density: 154, change: -0.90 },
];

// Helpers shared by the views.
export function valueAt(seriesKey, year) {
  const s = SERIES[seriesKey];
  const i = YEARS.indexOf(year);
  return i < 0 ? s.values[s.values.length - 1] : s.values[i];
}
export function fmt(n, decimals = 1) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function totalPop() {
  return PREFECTURES.reduce((a, p) => a + p.pop, 0);
}
