import type { Locale } from "@/content/company";

/** 选型手册用语的日/韩/德/西对照。型号代码保持原文。 */

export type Localized = Partial<Record<Locale, string>> & { zh: string; en: string };

type Rest = { ja: string; ko: string; de: string; es: string };

const phrases: Record<string, Rest> = {
  "托盘": { ja: "パレット", ko: "팔레트", de: "Palette", es: "Palet" },
  "磁悬浮": { ja: "磁気浮上", ko: "자기부상", de: "Magnetschwebe", es: "Levitación magnética" },
  "输送系统": { ja: "搬送システム", ko: "이송 시스템", de: "Fördersystem", es: "Sistema de transferencia" },
  "滚筒": { ja: "ローラ", ko: "롤러", de: "Rolle", es: "Rodillo" },
  "高速辊轮": { ja: "高速ローラ", ko: "고속 롤러", de: "Hochgeschwindigkeitsrolle", es: "Rodillo de alta velocidad" },
  "高速辊轮输送机": {
    ja: "高速ローラコンベヤ",
    ko: "고속 롤러 컨베이어",
    de: "Hochgeschwindigkeits-Rollenförderer",
    es: "Transportador de rodillos de alta velocidad",
  },
  "高速辊轮输送系统": {
    ja: "高速ローラ搬送システム",
    ko: "고속 롤러 이송 시스템",
    de: "Hochgeschwindigkeits-Rollenfördersystem",
    es: "Sistema de rodillos de alta velocidad",
  },
  "同步带": { ja: "タイミングベルト", ko: "타이밍벨트", de: "Zahnriemen", es: "Correa dentada" },
  "同步带输送机": {
    ja: "タイミングベルトコンベヤ",
    ko: "타이밍벨트 컨베이어",
    de: "Zahnriemenförderer",
    es: "Transportador de correa dentada",
  },
  "同步带托盘输送机": {
    ja: "タイミングベルトパレットコンベヤ",
    ko: "타이밍벨트 팔레트 컨베이어",
    de: "Zahnriemen-Palettenförderer",
    es: "Transportador de palets de correa dentada",
  },
  "片基带": { ja: "基布ベルト", ko: "시트벨트", de: "Gewebeband", es: "Cinta de sustrato" },
  "片基带输送机": {
    ja: "基布ベルトコンベヤ",
    ko: "시트벨트 컨베이어",
    de: "Gewebebandförderer",
    es: "Transportador de cinta de sustrato",
  },
  "片基带托盘输送机": {
    ja: "基布ベルトパレットコンベヤ",
    ko: "시트벨트 팔레트 컨베이어",
    de: "Gewebeband-Palettenförderer",
    es: "Transportador de palets de cinta de sustrato",
  },
  "顶置链": { ja: "トップチェーン", ko: "상부 체인", de: "Obenliegende Kette", es: "Cadena superior" },
  "顶置链 FTC40": { ja: "トップチェーン FTC40", ko: "상부 체인 FTC40", de: "Obenkette FTC40", es: "Cadena superior FTC40" },
  "顶置链输送机": {
    ja: "トップチェーンコンベヤ",
    ko: "상부 체인 컨베이어",
    de: "Förderer mit obenliegender Kette",
    es: "Transportador de cadena superior",
  },
  "顶置链托盘输送机": {
    ja: "トップチェーンパレットコンベヤ",
    ko: "상부 체인 팔레트 컨베이어",
    de: "Palettenförderer mit obenliegender Kette",
    es: "Transportador de palets de cadena superior",
  },
  "顶置链输送系统": {
    ja: "トップチェーン搬送システム",
    ko: "상부 체인 이송 시스템",
    de: "Fördersystem mit obenliegender Kette",
    es: "Sistema de cadena superior",
  },
  "滚子链": { ja: "ローラチェーン", ko: "롤러체인", de: "Rollenkette", es: "Cadena de rodillos" },
  "滚子链 PS2": { ja: "ローラチェーン PS2", ko: "롤러체인 PS2", de: "Rollenkette PS2", es: "Cadena de rodillos PS2" },
  "滚子链输送机": {
    ja: "ローラチェーンコンベヤ",
    ko: "롤러체인 컨베이어",
    de: "Rollenkettenförderer",
    es: "Transportador de cadena de rodillos",
  },
  "滚子链托盘输送机": {
    ja: "ローラチェーンパレットコンベヤ",
    ko: "롤러체인 팔레트 컨베이어",
    de: "Rollenketten-Palettenförderer",
    es: "Transportador de palets de cadena de rodillos",
  },
  "转弯": { ja: "カーブ", ko: "커브", de: "Kurve", es: "Curva" },
  "转弯单元": { ja: "カーブユニット", ko: "커브 유닛", de: "Kurveneinheit", es: "Unidad de curva" },
  "圆带转弯": { ja: "丸ベルトカーブ", ko: "원형벨트 커브", de: "Rundriemenkurve", es: "Curva de correa redonda" },
  "高速辊轮转弯": {
    ja: "高速ローラカーブ",
    ko: "고속 롤러 커브",
    de: "Hochgeschwindigkeits-Rollenkurve",
    es: "Curva de rodillos de alta velocidad",
  },
  "顶升横移": { ja: "昇降横移", ko: "리프트 횡이송", de: "Hub-Quertransfer", es: "Elevación y transferencia transversal" },
  "顶升定位": { ja: "昇降位置決め", ko: "리프트 위치결정", de: "Hub-Positionierung", es: "Elevación y posicionado" },
  "旋转": { ja: "回転", ko: "회전", de: "Drehen", es: "Rotación" },
  "转台": { ja: "ターンテーブル", ko: "턴테이블", de: "Drehtisch", es: "Mesa giratoria" },
  "提升机": { ja: "昇降機", ko: "리프트", de: "Aufzug", es: "Elevador" },
  "输送机": { ja: "コンベヤ", ko: "컨베이어", de: "Förderer", es: "Transportador" },
  "转弯系统": { ja: "カーブシステム", ko: "커브 시스템", de: "Kurvensysteme", es: "Sistemas de curva" },
  "支架": { ja: "スタンド", ko: "브래킷", de: "Ständer", es: "Soporte" },
  "输送控制装置": {
    ja: "搬送制御装置",
    ko: "이송 제어 장치",
    de: "Fördersteuerung",
    es: "Dispositivos de control de transporte",
  },
  "磁悬浮输送系统": {
    ja: "磁気浮上搬送システム",
    ko: "자기부상 이송 시스템",
    de: "Magnetschwebe-Fördersystem",
    es: "Sistema de levitación magnética",
  },
  "托盘输送系统": {
    ja: "パレット搬送システム",
    ko: "팔레트 이송 시스템",
    de: "Palettenfördersystem",
    es: "Sistema de transferencia de palets",
  },
  "滚筒输送系统": {
    ja: "ローラ搬送システム",
    ko: "롤러 이송 시스템",
    de: "Rollenfördersystem",
    es: "Sistema de transportador de rodillos",
  },
  "片基带输送系统": {
    ja: "基布ベルト搬送システム",
    ko: "시트벨트 이송 시스템",
    de: "Gewebeband-Fördersystem",
    es: "Sistema de cinta de sustrato",
  },
  "同步带输送系统": {
    ja: "タイミングベルト搬送システム",
    ko: "타이밍벨트 이송 시스템",
    de: "Zahnriemen-Fördersystem",
    es: "Sistema de correa dentada",
  },
  "汽车零配件": { ja: "自動車部品", ko: "자동차 부품", de: "Automobilteile", es: "Componentes de automoción" },
  "新能源": { ja: "新エネルギー", ko: "신에너지", de: "Neue Energien", es: "Nueva energía" },
  "自动化设备": { ja: "自動化設備", ko: "자동화 설비", de: "Automatisierungsanlagen", es: "Equipos de automatización" },
  "3C 电子": { ja: "3C エレクトロニクス", ko: "3C 전자", de: "3C-Elektronik", es: "Electrónica 3C" },
  "装配节拍下的托盘循环与重载滚子链。": {
    ja: "組立タクトのパレット循環と重負荷ローラチェーン。",
    ko: "조립 택트의 팔레트 순환과 중하중 롤러체인.",
    de: "Palettenkreislauf und schwere Rollenkette im Montagetakt.",
    es: "Bucle de palets y cadena de rodillos pesada en el takt de montaje.",
  },
  "电池产线物流，覆盖电芯、模组与 PACK 的托盘输送。": {
    ja: "電池ライン物流。セル、モジュール、PACK のパレット搬送。",
    ko: "배터리 라인 물류. 셀·모듈·PACK 팔레트 이송.",
    de: "Batterielinienlogistik für Zellen, Module und PACK-Paletten.",
    es: "Logística de línea de baterías para celdas, módulos y palets PACK.",
  },
  "模块化顶升、转弯、定位，缩短产线设计时间。": {
    ja: "モジュール昇降・カーブ・位置決めによりライン設計を短縮。",
    ko: "모듈형 리프트·커브·위치결정으로 라인 설계를 단축.",
    de: "Modulares Heben, Kurven und Positionieren verkürzt die Linienplanung.",
    es: "Elevación, curva y posicionado modular acortan el diseño de línea.",
  },
  "汽车零配件产线托盘输送": {
    ja: "自動車部品ラインのパレット搬送",
    ko: "자동차 부품 라인 팔레트 이송",
    de: "Palettenförderung in der Automobilteilelinie",
    es: "Transferencia de palets en línea de componentes",
  },
  "新能源电池产线同步带输送": {
    ja: "新エネルギー電池ラインのタイミングベルト搬送",
    ko: "신에너지 배터리 라인 타이밍벨트 이송",
    de: "Zahnriemenförderung in der Batterielinie",
    es: "Correa dentada en línea de baterías",
  },
  "自动化设备高速辊轮模块": {
    ja: "自動化設備の高速ローラモジュール",
    ko: "자동화 설비 고속 롤러 모듈",
    de: "Hochgeschwindigkeits-Rollenmodul für Automation",
    es: "Módulo de rodillos de alta velocidad para automatización",
  },
  "3C 电子精密滚筒输送": {
    ja: "3C 精密ローラ搬送",
    ko: "3C 정밀 롤러 이송",
    de: "Präzisions-Rollenförderung für 3C",
    es: "Transferencia de rodillos de precisión 3C",
  },
  "低粉尘、高精度辊轮与同步带，适合精密工件。": {
    ja: "低粉塵・高精度ローラとタイミングベルト。精密ワーク向け。",
    ko: "저분진·고정밀 롤러와 타이밍벨트. 정밀 부품에 적합.",
    de: "Staubarm, präzise Rollen und Zahnriemen für empfindliche Teile.",
    es: "Rodillos y correa dentada de baja emisión para piezas precisas.",
  },
};

const sentences: Record<string, Rest> = {
  "工装托盘，侧边或底部可装金属感应片。": {
    ja: "ワークパレット。側面または底面に金属検知プレートを装着できます。",
    ko: "워크 팔레트. 측면 또는 바닥에 금속 감지 플레이트를 달 수 있습니다.",
    de: "Werkstückpalette. Metall-Sensorplatten seitlich oder unten möglich.",
    es: "Palet de utillaje. Placas de detección metálicas en el lateral o la base.",
  },
  "托盘系列，材料与摩擦条需与输送介质匹配。": {
    ja: "パレット系列。材質と摩擦ストリップは搬送媒体に合わせます。",
    ko: "팔레트 시리즈. 재질과 마찰 스트립은 이송 매체에 맞춰야 합니다.",
    de: "Palettenbaureihe. Werkstoff und Reibleiste an das Fördermedium anpassen.",
    es: "Serie de palets. El material y la tira de fricción deben coincidir con el medio.",
  },
  "包胶轮介质，适合电芯与电子产品。": {
    ja: "ゴム被覆ローラ。セルと電子製品向け。",
    ko: "고무 코팅 롤러. 셀·전자제품에 적합합니다.",
    de: "Gummierte Rollen, geeignet für Zellen und Elektronik.",
    es: "Rodillos recubiertos, adecuados para celdas y electrónica.",
  },
  "高速辊轮系列变体。": {
    ja: "高速ローラ系列のバリエーション。",
    ko: "고속 롤러 시리즈 변형.",
    de: "Variante der Hochgeschwindigkeits-Rollenbaureihe.",
    es: "Variante de la serie de rodillos de alta velocidad.",
  },
  "带体内嵌抗拉层，强调速度与位置一致。": {
    ja: "ベルト内に引張層を内蔵し、速度と位置の一致を重視。",
    ko: "벨트 안에 인장층을 넣어 속도와 위치를 맞춥니다.",
    de: "Zuglage in der Bandstrecke für gleichbleibende Geschwindigkeit und Position.",
    es: "Capa de tracción en la cinta para velocidad y posición constantes.",
  },
  "手册综合选型示意中的同步带段。": {
    ja: "選定概要に示されるタイミングベルト区間。",
    ko: "선정 개요에 나온 타이밍벨트 구간.",
    de: "Zahnriemenabschnitt in der Auswahlübersicht.",
    es: "Tramo de correa dentada en el esquema de selección.",
  },
  "轻柔、表面易清洁，适合极片。": {
    ja: "やさしく、表面が拭きやすく、電極箔に適します。",
    ko: "부드럽고 표면 청소가 쉬워 극판에 적합합니다.",
    de: "Schonend, leicht zu wischen, geeignet für Elektrodenfolien.",
    es: "Suave, fácil de limpiar, adecuado para láminas de electrodo.",
  },
  "宣传册写粉尘释放量较传统线降低 80% 以上，洁净度万级以上。": {
    ja: "パンフレット：従来ライン比で粉塵放出 80% 以上低減、クリーン度クラス 10000 以上。",
    ko: "브로슈어: 기존 라인 대비 분진 80% 이상 감소, 청정도 1만급 이상.",
    de: "Broschüre: Staubabgabe über 80 % niedriger; Reinheit Klasse 10.000.",
    es: "Folleto: polvo más de un 80 % menor; limpieza clase 10.000.",
  },
  "重载滚子链，手册工装负载 2200 kg。": {
    ja: "重負荷ローラチェーン。マニュアル工装負荷 2200 kg。",
    ko: "중하중 롤러체인. 매뉴얼 치구 하중 2200 kg.",
    de: "Schwere Rollenkette; 2200 kg Vorrichtungslast im Handbuch.",
    es: "Cadena de rodillos pesada; 2200 kg de utillaje en el manual.",
  },
  "PS2 系列变体。": {
    ja: "PS2 系列のバリエーション。",
    ko: "PS2 시리즈 변형.",
    de: "Variante der PS2-Baureihe.",
    es: "Variante de la familia PS2.",
  },
  "手册工装负载分级 3000 kg。": {
    ja: "マニュアル工装負荷クラス 3000 kg。",
    ko: "매뉴얼 치구 하중 등급 3000 kg.",
    de: "3000 kg Vorrichtungsklasse im Auswahlhandbuch.",
    es: "Clase de utillaje 3000 kg en el manual.",
  },
  "圆皮带 90° 转弯。": {
    ja: "丸ベルト 90° カーブ。",
    ko: "원형벨트 90° 커브.",
    de: "90°-Rundriemenkurve.",
    es: "Curva de correa redonda de 90°.",
  },
  "圆皮带 180° 转弯。": {
    ja: "丸ベルト 180° カーブ。",
    ko: "원형벨트 180° 커브.",
    de: "180°-Rundriemenkurve.",
    es: "Curva de correa redonda de 180°.",
  },
  "转弯单元。": {
    ja: "カーブユニット。",
    ko: "커브 유닛.",
    de: "Kurveneinheit.",
    es: "Unidad de curva.",
  },
  "高速辊轮曲线单元。": {
    ja: "高速ローラカーブユニット。",
    ko: "고속 롤러 커브 유닛.",
    de: "Hochgeschwindigkeits-Rollenkurve.",
    es: "Unidad de curva de rodillos de alta velocidad.",
  },
  "顶升后横向移载。": {
    ja: "昇降後に横方向へ移載。",
    ko: "리프트 후 옆으로 이재.",
    de: "Heben, dann seitlich umsetzen.",
    es: "Eleva y luego transfiere al lado.",
  },
  "手册综合示意中的顶升横移工位。": {
    ja: "概要図の昇降横移ステーション。",
    ko: "개요도의 리프트 횡이송 스테이션.",
    de: "Hub-Quer-Station in der Übersicht.",
    es: "Estación de elevación transversal en el esquema.",
  },
  "更大规格顶升横移。": {
    ja: "より大きな昇降横移ユニット。",
    ko: "더 큰 리프트 횡이송 유닛.",
    de: "Größere Hub-Quer-Einheit.",
    es: "Unidad de elevación transversal de mayor tamaño.",
  },
  "工位精确定位。": {
    ja: "ステーションの精密位置決め。",
    ko: "스테이션 정밀 위치결정.",
    de: "Stationspositionierung.",
    es: "Posicionado de estación.",
  },
  "更大规格顶升定位。": {
    ja: "より大きな昇降位置決めユニット。",
    ko: "더 큰 리프트 위치결정 유닛.",
    de: "Größere Hub-Positioniereinheit.",
    es: "Unidad de posicionado de mayor tamaño.",
  },
  "托盘旋转。": {
    ja: "パレット回転。",
    ko: "팔레트 회전.",
    de: "Palettendrehung.",
    es: "Rotación del palet.",
  },
  "更大规格转台。": {
    ja: "より大きなターンテーブル。",
    ko: "더 큰 턴테이블.",
    de: "Größerer Drehtisch.",
    es: "Mesa giratoria de mayor tamaño.",
  },
  "低空 / 高空连续或往复提升，系列页待补手册尺寸。": {
    ja: "低床／高床の連続または往復昇降。寸法はマニュアル追記予定。",
    ko: "저상/고상 연속 또는 왕복 리프트. 치수는 매뉴얼에 보완 예정.",
    de: "Nieder- oder Hochhub, stetig oder hubweise. Maße folgen aus dem Handbuch.",
    es: "Elevación baja o alta, continua o alternativa. Cotas pendientes del manual.",
  },
  "手册第 12 类输送机。": {
    ja: "マニュアル第12類コンベヤ。",
    ko: "매뉴얼 12류 컨베이어.",
    de: "Kategorie-12-Förderer im Handbuch.",
    es: "Transportador categoría 12 del manual.",
  },
  "与旋转系列 ZT 前缀不同，此处为支架。": {
    ja: "回転系列の ZT とは別。ここではスタンド。",
    ko: "회전 시리즈 ZT와 다릅니다. 여기는 브래킷입니다.",
    de: "Nicht die ZT-Drehbaureihe; hier Ständer.",
    es: "No es la familia ZT de giro; aquí es un soporte.",
  },
  "支架系列。": {
    ja: "スタンド系列。",
    ko: "브래킷 시리즈.",
    de: "Ständerbaureihe.",
    es: "Familia de soportes.",
  },
  "手册第 14 类，条目录入中。": {
    ja: "マニュアル第14類。項目を転写中。",
    ko: "매뉴얼 14류. 항목 입력 중.",
    de: "Katalog 14; Positionen werden noch übertragen.",
    es: "Categoría 14; lista de ítems en transcripción.",
  },
  "参数来自 2026 年公司介绍核心产品页，单位按原文保留。": {
    ja: "数値は 2026 年会社案内の主力製品頁。単位は原文のまま。",
    ko: "수치는 2026년 회사소개 핵심 제품 페이지. 단위는 원문 유지.",
    de: "Zahlen aus den Kernproduktseiten des Firmenprofils 2026; Einheiten original.",
    es: "Cifras de las páginas de producto del perfil 2026; unidades originales.",
  },
  "高精度 · 高速度 · 低维护": {
    ja: "高精度 · 高速 · 低保守",
    ko: "고정밀 · 고속 · 저유지",
    de: "Präzise · schnell · wartungsarm",
    es: "Precisión · velocidad · bajo mantenimiento",
  },
  "工位定位 · 介质可打滑": {
    ja: "ステーション位置決め · パレット下でスリップ可",
    ko: "스테이션 위치결정 · 팔레트 아래 슬립",
    de: "Stationsposition · Schlupf unter der Palette",
    es: "Posicionado de estación · desliz bajo el palet",
  },
  "低粉尘 · 洁净输送": {
    ja: "低粉塵 · クリーン搬送",
    ko: "저분진 · 클린 이송",
    de: "Wenig Staub · saubere Förderung",
    es: "Bajo polvo · transferencia limpia",
  },
  "重载 · 工装 2200–3000 kg": {
    ja: "重負荷 · 工装 2200–3000 kg",
    ko: "중하중 · 치구 2200–3000 kg",
    de: "Schwerlast · 2200–3000 kg Vorrichtung",
    es: "Carga pesada · utillaje 2200–3000 kg",
  },
  "轻柔 · 表面易清洁": {
    ja: "やさしい · 表面が拭きやすい",
    ko: "부드러움 · 표면 청소가 쉬움",
    de: "Schonend · leicht zu wischen",
    es: "Suave · fácil de limpiar",
  },
  "速度一致 · 精定位": {
    ja: "速度一致 · 精密位置決め",
    ko: "속도 일치 · 정밀 위치결정",
    de: "Gleichmäßige Geschwindigkeit · Positionierung",
    es: "Velocidad uniforme · posicionado",
  },
  "工装负载来自选型手册分级表，含工装与治具。": {
    ja: "工装負荷は選定マニュアルの等級表。治具を含む。",
    ko: "치구 하중은 선정 매뉴얼 등급표이며 지그를 포함합니다.",
    de: "Vorrichtungslast aus der Handbuch-Klassifizierung, inklusive Tooling.",
    es: "Carga de utillaje según el manual, incluido el utillaje.",
  },
};

function prefixCode(zh: string): { code: string; rest: string } | null {
  const match = zh.match(/^([A-Za-z0-9]+(?:\/[A-Za-z0-9]+)?)\s+(.+)$/);
  if (!match) return null;
  return { code: match[1], rest: match[2] };
}

function withCode(code: string, rest: Rest): Rest {
  return {
    ja: `${code} ${rest.ja}`,
    ko: `${code} ${rest.ko}`,
    de: `${code} ${rest.de}`,
    es: `${code} ${rest.es}`,
  };
}

/** 中英已有字段补全日韩德西；型号前缀保持拉丁字母。 */
export function expandCopy(zh: string, en: string): Localized {
  const direct = phrases[zh] ?? sentences[zh];
  if (direct) return { zh, en, ...direct };

  const split = prefixCode(zh);
  if (split) {
    const rest = phrases[split.rest] ?? sentences[split.rest];
    if (rest) return { zh, en, ...withCode(split.code, rest) };
  }

  return { zh, en, ja: en, ko: en, de: en, es: en };
}

/** 首页轨道标题等多行文案按行对照。 */
export function expandMultiline(zh: string, en: string): Localized {
  if (!zh.includes("\n")) return expandCopy(zh, en);
  const zhLines = zh.split("\n");
  const enLines = en.split("\n");
  const ja: string[] = [];
  const ko: string[] = [];
  const de: string[] = [];
  const es: string[] = [];
  zhLines.forEach((line, index) => {
    const item = expandCopy(line, enLines[index] ?? line);
    ja.push(item.ja ?? item.en);
    ko.push(item.ko ?? item.en);
    de.push(item.de ?? item.en);
    es.push(item.es ?? item.en);
  });
  return { zh, en, ja: ja.join("\n"), ko: ko.join("\n"), de: de.join("\n"), es: es.join("\n") };
}
