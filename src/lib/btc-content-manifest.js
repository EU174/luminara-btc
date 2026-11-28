// Issue #95 / chunk 95A — the versioned server-owned BTC content manifest.
//
// This module is DATA ONLY and pure. It reads no environment variable, hostname,
// header, query, cookie, request body, browser global, Directus record or database
// row, and it imports nothing. A content boundary that a request can influence is
// not a boundary.
//
// Permission is EXACT stable-ID membership. There is deliberately no wildcard, no
// prefix rule such as `bitcoin-*` and no group-name fallback: a future course is
// denied until it is added here explicitly, which requires a reviewed manifest
// change and a version bump.
//
// 95A defines and tests this contract only. Server serialization enforcement is
// 95B, navigation and UI are 95C, and locale coverage, licensing and attribution
// evidence are 95D. Nothing here claims a course is translated or rights-cleared.

/** Recursively freeze plain objects and arrays. Strings are already immutable. */
function deepFreeze(value) {
  if (value === null || typeof value !== 'object') return value;
  for (const key of Object.getOwnPropertyNames(value)) deepFreeze(value[key]);
  return Object.freeze(value);
}

/** Stable identity. `version` is bumped by a reviewed change, never at runtime. */
const MANIFEST_ID = 'luminara_btc_v1';
const VERSION = 10;
const SITE_PROFILE = 'luminara_btc';
const SITE_ID = 'luminara-btc';
// Approved BTC educational content is noncommercial and free. This is a CONTENT
// POLICY: it is not a subscription, an entitlement grant or any paid-access state,
// and nothing here may be read as one.
const ACCESS_POLICY = 'free';

// The interface locale vocabulary that the product can REQUEST. It is not a claim
// that any course is fully translated: per-course availability evidence is 95D.
const INTERFACE_LOCALES = ['ru', 'en', 'uk', 'kk', 'uz', 'es', 'fr', 'hy'];

// Exact catalogue and preview identities approved in the application package.
export const BTC_INFRASTRUCTURE_COURSE_ID = 'bitcoin-atlas-v2';
export const BTC_INFRASTRUCTURE_CHAPTER_IDS = deepFreeze([
  "bitcoin-atlas-v2-ch01",
  "bitcoin-atlas-v2-ch02",
  "bitcoin-atlas-v2-ch03",
  "bitcoin-atlas-v2-ch04",
  "bitcoin-atlas-v2-ch05",
  "bitcoin-atlas-v2-ch06",
  "bitcoin-atlas-v2-ch07",
  "bitcoin-atlas-v2-ch08",
  "bitcoin-atlas-v2-ch09",
  "bitcoin-atlas-v2-ch10",
  "bitcoin-atlas-v2-ch11",
  "bitcoin-atlas-v2-ch12",
  "bitcoin-atlas-v2-ch13",
]);
export const BTC_INFRASTRUCTURE_PREVIEW_KEYS = deepFreeze([
  "bitcoin-atlas-v2-ch01:s01",
  "bitcoin-atlas-v2-ch01:s02",
  "bitcoin-atlas-v2-ch01:s03",
  "bitcoin-atlas-v2-ch01:s04",
  "bitcoin-atlas-v2-ch01:s05",
  "bitcoin-atlas-v2-ch02:s01",
  "bitcoin-atlas-v2-ch02:s02",
  "bitcoin-atlas-v2-ch02:s03",
  "bitcoin-atlas-v2-ch02:s04",
  "bitcoin-atlas-v2-ch02:s05",
]);

// The three ordered product sections. Order is part of the contract.
const SECTIONS = [
  {
    id: 'foundations',
    label: 'Основания',
    // Existing stable identifiers, unchanged for presentation.
    courses: [
      { id: 'preinternet' },
      { id: 'web1' },
      { id: 'web2' },
      { id: 'social' },
      { id: 'web30' },
      { id: 'economy' },
      { id: 'kripto-yasli' },
    ],
  },
  {
    id: 'bitcoin',
    label: 'Экосистема Bitcoin',
    courses: [
      { id: 'bitcoin-atlas' },
      { id: BTC_INFRASTRUCTURE_COURSE_ID },
    ],
  },
  {
    id: 'ai',
    label: 'Искусственный интеллект',
    courses: [
      { id: 'ai' },
      { id: 'ai-open-stack' },
      { id: 'ai-production' },
    ],
  },
];

// Explicit lesson ownership, separate from course membership. Never infer it from
// a prefix, a CMS label or the request. trading is ambiguous; erc20_practice and
// defi_ton belong to ecosystems excluded from BTC and remain outside this map.
export const BTC_TOPIC_OWNERS = deepFreeze(Object.fromEntries([
  ...['history_of_money', 'blockchain', 'mining', 'consensus', 'security', 'scams']
    .map(topic => [topic, 'kripto-yasli']),
  ...BTC_INFRASTRUCTURE_CHAPTER_IDS.map(topic => [topic, BTC_INFRASTRUCTURE_COURSE_ID]),
]));

// OS-0: exact canonical scene keys excluded inside otherwise approved courses.
// Never infer a range from sort order or a prefix; new exceptions require review
// and a manifest version bump. Shared Directus content remains untouched.
export const BTC_EXCLUDED_SCENE_KEYS = deepFreeze([
  'blockchain:4',
  'consensus:2',
  'consensus:3',
  'consensus:4',
  'mining:3',
  'mining:4',
  'scams:1',
  'scams:3',
  'economy:3',
  'economy:5',
  'economy:6',
  'bitcoin-atlas:12-bitcoin-atlas-ch12',
]);

// OS-0b: exact approved source/version pairs. The CMS cannot expand this table.
export const BTC_SCENE_OVERRIDE_PAIRS = deepFreeze([
  {
    "ck": "bitcoin-atlas:01-bitcoin-atlas-ch01",
    "source_id": 429,
    "source_hash": "34f2bc0dbaa544efaa8af9bc204a273260969bceec1062828f7bd6be690cd4a6",
    "chunk": "C2a"
  },
  {
    "ck": "bitcoin-atlas:02-bitcoin-atlas-ch02",
    "source_id": 430,
    "source_hash": "16150b9dfe41b1276229bbf76d4a51fcfeff9c942ad4ca4209f1c76051cc87a7",
    "chunk": "C2a"
  },
  {
    "ck": "bitcoin-atlas:03-bitcoin-atlas-ch03",
    "source_id": 431,
    "source_hash": "c442f17de61a7a7ca550edd57e0285b6e7aac7009d230de0b5ef57090933372d",
    "chunk": "C2a"
  },
  {
    "ck": "bitcoin-atlas:04-bitcoin-atlas-ch04",
    "source_id": 432,
    "source_hash": "00d3cccbd5f4c2c9c4211c3c7ad35822f75b7bde8f2551da68199ca170297455",
    "chunk": "C2b"
  },
  {
    "ck": "bitcoin-atlas:05-bitcoin-atlas-ch05",
    "source_id": 433,
    "source_hash": "066d90f7177015c3b2279eb1cc6bccf5412898ead3f3545a0d0c6077cf407d77",
    "chunk": "C2b"
  },
  {
    "ck": "bitcoin-atlas:06-bitcoin-atlas-ch06",
    "source_id": 434,
    "source_hash": "362a0014222000645f2b76c281c144ddcca6c8923ea02800f002f817176f7833",
    "chunk": "C2b"
  },
  {
    "ck": "bitcoin-atlas:07-bitcoin-atlas-ch07",
    "source_id": 435,
    "source_hash": "e196db0c85d6bf4dfc30774a0aa65eeb3fedb2f73f6009acc194370cab683c0a",
    "chunk": "C2c"
  },
  {
    "ck": "bitcoin-atlas:08-bitcoin-atlas-ch08",
    "source_id": 436,
    "source_hash": "a1c6c779c2224cd671c46933a9072645994df7c5abdd24fd86393b9c651dfb35",
    "chunk": "C2c"
  },
  {
    "ck": "bitcoin-atlas:09-bitcoin-atlas-ch09",
    "source_id": 437,
    "source_hash": "2778faf7bff59cd9836a04d83b82ce64d4fecf934bef8dbd5e9c72afc3a5fbd4",
    "chunk": "C2c"
  },
  {
    "ck": "bitcoin-atlas:10-bitcoin-atlas-ch10",
    "source_id": 438,
    "source_hash": "8c213907cb4a952e1429ef3b94aeb19c136b466702aac0d39f75590ade447920",
    "chunk": "C3a-2"
  },
  {
    "ck": "bitcoin-atlas:11-bitcoin-atlas-ch11",
    "source_id": 439,
    "source_hash": "73fb950f38ad16cfe67aad1624b02c155a51ffd8f1d64bf3513e38309994c100",
    "chunk": "C3b-2"
  },
  {
    "ck": "security:0",
    "source_id": 193,
    "source_hash": "269533cc6fa434a87ea3ab4dc035c6fda937927a51e232324a793b1668595f28",
    "chunk": "C4a"
  },
  {
    "ck": "security:1",
    "source_id": 194,
    "source_hash": "fe0ea8e8d8d37bb8da255131b9b9f2677b7ffd123c14680a90a908daa08234ba",
    "chunk": "C4a"
  },
  {
    "ck": "security:2",
    "source_id": 195,
    "source_hash": "fb86ffd248f802bd7b1db527b8a2a6ba31f627b57950454dc469911067235281",
    "chunk": "C4a"
  },
  {
    "ck": "security:3",
    "source_id": 196,
    "source_hash": "c481c692fb1b838a85c552c9ceaf0420ca8954af390f036db0e5bbea1f4a8716",
    "chunk": "C4a"
  },
  {
    "ck": "security:4",
    "source_id": 197,
    "source_hash": "8e7111a1af04ca358432dbef93800ddc3750387693baf965d967e21b1371c70e",
    "chunk": "C4a"
  },
  {
    "ck": "scams:0",
    "source_id": 221,
    "source_hash": "09984a8cf4250ac902ba0ef0b06d43499c150a62079770322bf6921a3a261cae",
    "chunk": "C4b"
  },
  {
    "ck": "scams:2",
    "source_id": 223,
    "source_hash": "7c888eebf7ba23942c3e9c9c20cbfffdf4e4331eb22fc8a7fa2789c1690041ef",
    "chunk": "C4b"
  },
  {
    "ck": "scams:4",
    "source_id": 225,
    "source_hash": "6f4b7ea6c02a4f11b82cbf5878f00bb2890e370364d81e470d1f02c1c71db686",
    "chunk": "C4b"
  },
  {
    "ck": "blockchain:1",
    "source_id": 149,
    "source_hash": "92c31459b6006417e3488f0b698bb0631526f16b3d3599a5baf6a0ae6198319f",
    "chunk": "C4b"
  },
  {
    "ck": "blockchain:2",
    "source_id": 150,
    "source_hash": "98c318d765b302ea24726cb685080458e104c9c0de1b8802aadb287afb595071",
    "chunk": "C4b"
  },
  {
    "ck": "blockchain:3",
    "source_id": 151,
    "source_hash": "b6a5d6c02506b07764b17db91f70c7dd1ef85753996717a1c035a527aa2316d1",
    "chunk": "C4b"
  },
  {
    "ck": "consensus:0",
    "source_id": 158,
    "source_hash": "63da6b3d5db8713fc0dbbbd01b935302abe1bd86e2b60a646d99ac91144d9808",
    "chunk": "C4b"
  },
  {
    "ck": "consensus:1",
    "source_id": 159,
    "source_hash": "fa006a5d5626388fbb38bf2f4eb3a292c0df4a13aa071a9f87460ca82899e3bd",
    "chunk": "C4b"
  },
  {
    "ck": "economy:0",
    "source_id": 127,
    "source_hash": "fcd397d36e1930f7718a8f79ad0bc7a0e34992475f7ae193f49615daecfc99cf",
    "chunk": "C5"
  },
  {
    "ck": "economy:1",
    "source_id": 128,
    "source_hash": "5f12c8cc4e52931850db1a7362d9228b70cb35e738ea19a83ea88563a64c5e6e",
    "chunk": "C5"
  },
  {
    "ck": "economy:4",
    "source_id": 131,
    "source_hash": "53ef4c7da2d8e3cebbf47e92e06b3bc3fa015b8159850e676bca99b85eff085b",
    "chunk": "C5"
  },
  {
    "ck": "economy:2",
    "source_id": 129,
    "source_hash": "98c6308e6fb5d0fb30e306316a192133106978525c62f2f38242d0006205ad89",
    "chunk": "C5"
  },
  {
    "ck": "preinternet:4",
    "source_id": 88,
    "source_hash": "aa567931de12927bcb963dba023be2c31a2ece7fe7b9a42ecdda2eef6b22a06d",
    "chunk": "C5"
  },
  {
    "ck": "web2:2",
    "source_id": 101,
    "source_hash": "1397f43439590861269af09abaf0f45135bf6f1130bfdd93e8d158d946d971e4",
    "chunk": "C5"
  },
  {
    "ck": "preinternet:7",
    "source_id": 91,
    "source_hash": "90fad93e3e3522f5db8dd19a6ff3a9b765f16f64659825518e90418c68eec7db",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "social:4",
    "source_id": 110,
    "source_hash": "59735d17c7551329f78b79eaf0835e40cbc18acd24c63d4f3533dfc69646ec7f",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "social:6",
    "source_id": 112,
    "source_hash": "1242ec1681f4b80808eeb4d35742b7c6bc61586b3bda51a5cc2799bd80659e2f",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "web1:3",
    "source_id": 96,
    "source_hash": "c39aa48a7c87caabb60d9a1c5f75c459462276a0352f02df8458b9bc8f886247",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "web2:4",
    "source_id": 103,
    "source_hash": "a6901d8e1b70e3c5c49781f9964766e481e889fd5c99b272d26d69624f5c2c61",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "web30:0",
    "source_id": 113,
    "source_hash": "5d64fb2a8fcdde3f552e48d0a5abfbf3afb6b2be7a2171c688301cadb2c7fe27",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "web30:3",
    "source_id": 116,
    "source_hash": "d35812b5e2bd3e6200f67439cb42853098db9dc7e3ab4d34e813dc2e29a73c95",
    "chunk": "WEB3-12-20261112"
  },
  {
    "ck": "preinternet:1",
    "source_id": 85,
    "source_hash": "bd6f0e2c3367c0fe15176b7147e91f5a8f6dfdf3bccff234f4727ced344f75f9",
    "chunk": "EDITORIAL-HY-20261112"
  },
  {
    "ck": "social:3",
    "source_id": 109,
    "source_hash": "a6798558af66d0bb0980fed93fadfa50dc6db08925b17eb17904dbd6491cf2d6",
    "chunk": "EDITORIAL-HY-20261112"
  },
  {
    "ck": "web2:6",
    "source_id": 105,
    "source_hash": "0d8a5627ec3478a9c3e695a0b2ecacaed56c653d67ce15ffd67b8f08c606eca3",
    "chunk": "BTC-EDITORIAL-SIX-20261113"
  },
  {"ck": "bitcoin-atlas-v2-ch01:s01", "source_id": 707, "source_hash": "9b72f5a813a402f061292dc04d4e48bb3e45f91ff51f02975b56f1a08062bccb", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch01:s02", "source_id": 708, "source_hash": "d0014e6d051907f13985d0341f90e38c3855f4f40d7a5c830554ba117ade71e6", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch01:s03", "source_id": 709, "source_hash": "8f6677f37f2fb9957ea3df224ccc9289f910a5a9adf2f21d9800aba38f618fe7", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch01:s04", "source_id": 710, "source_hash": "bb82d28f15b021d5475dedddbb4d07e7f5fcbed11e51d26ff610eb9fe23a5693", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch01:s05", "source_id": 711, "source_hash": "9476153ff0d8f2a2085cd63a7045234c8404d40a18685ac84712f9edaac561aa", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch02:s01", "source_id": 712, "source_hash": "ab568a1fedb0eed37ed9b8031fd64dd6c4f051752715c9ac4637f19b113e3d6b", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch02:s02", "source_id": 713, "source_hash": "53657efb38b0cade01000d1d441f4c3de21667ba013a87e59bc7680923c03e80", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch02:s03", "source_id": 714, "source_hash": "8b75b032f7b19e0bf7c901f574366dcea091b083991af94835f4bdc03f47d195", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch02:s04", "source_id": 715, "source_hash": "37064342505daaccf75e0fb466f95687a7e38a9f7bbd765894cfaa6e37e2cd38", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch02:s05", "source_id": 716, "source_hash": "e76af4cbbbf78314a647438a0797e575ec850fafa0a8a407840826614a68d7ae", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch03:s01", "source_id": 717, "source_hash": "4ebaf47b8bd668d9f6f38f94f105cac70a20e070c57d9804f54ddb885cb4092c", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch03:s02", "source_id": 718, "source_hash": "9d80983b2a905bed067c0bdc7d54fa3e19fba598c639bed771b027117c58bb75", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch03:s03", "source_id": 719, "source_hash": "a73a279de69caa4be734684cf5248104f0c400ac4f0a02271e93b22dc61b50a0", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch03:s04", "source_id": 720, "source_hash": "f15e292cc90cbef3236c837e43404e67b5c1ec8af06ed8fe7c5cf31b02fd8b60", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch03:s05", "source_id": 721, "source_hash": "85840b016763622f94704efdf362b946e0531fe5a6c0d6736ef480b4e8b7b60c", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch04:s01", "source_id": 722, "source_hash": "32d50c877451b7d21ba645b611e4c7b2fa4fa99e226c4bfc9726795c69e8bab6", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch04:s02", "source_id": 723, "source_hash": "29fcbd21bb5d578e2d73bcba9df89f8d722b6f3fb7b2f9879d609a60e14dd1aa", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch04:s03", "source_id": 724, "source_hash": "42b1805d9cd27837b298ec169515b9a5258792627bb5457d36c4e836bfc119a1", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch04:s04", "source_id": 725, "source_hash": "d1ebfc88eb6ddd97545b10c272266db22b38d3217e74d5695fd9ade0098913e0", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch04:s05", "source_id": 726, "source_hash": "a485a3eb0ea84e570305c6c25c8cab489d6d7cba701cb05cfea7c5b67c1dbd91", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch05:s01", "source_id": 727, "source_hash": "07641871fa90c123065fec2af387d15fc4208ef56f62e5c6aeae952a9412d45a", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch05:s02", "source_id": 728, "source_hash": "2c93ef090ba38474648646814ee06139e70187cdf7fa4caa50c38ccdf513a369", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch05:s03", "source_id": 729, "source_hash": "3740b5b3061d00698c6e85fc0b40d5035a85f2421724350b6da4f18c25a6b101", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch05:s04", "source_id": 730, "source_hash": "f49fe4312621287de78764e5d80d149353d99b70b860fd45cbdff3ca1c14f7c8", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch05:s05", "source_id": 731, "source_hash": "24bce0052696e5f4dbd9df3cff9d8414dbde4975f1075c92ecb3fc0b590b1e31", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch06:s01", "source_id": 732, "source_hash": "5cbeaa933a027084e5fec36872b87fb8bf39769eb209bfe097e4ffb579681bf9", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch06:s02", "source_id": 733, "source_hash": "cc9f42cc14bcac8ed08016e89abcb0e10d7758af827f2a09fa46ef0a09a622c3", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch06:s03", "source_id": 734, "source_hash": "e288dab46e290cb50ad10e5a479766fe0aa4767c8c6ada9f735e2f468282a31f", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch06:s04", "source_id": 735, "source_hash": "4dd6a6b78a59cd551937c97f9fee84a6004166fdef5bee1e28b86b45bf4bb1ba", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch06:s05", "source_id": 736, "source_hash": "d0acf971bbcf70a4888737ea9f6ed896e3b1769d4ad6bd3cc60afeb6fbcd1fff", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch07:s01", "source_id": 737, "source_hash": "5ef15b1ab49b1b04ada1b3f87d05d08630650112719d0739740b068a4b89a77e", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch07:s02", "source_id": 738, "source_hash": "88cbd4d2b74dd7e03a7bfa4dca25dcdf68acf234093d317804a213bdf680fc72", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch07:s03", "source_id": 739, "source_hash": "470b593d59f2118a556e5c4e64ce2a2dd1fda69919bbef5e03cc33776eb8386f", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch07:s04", "source_id": 740, "source_hash": "ab5868b59359808116804db236e99a6495ca50eab5eb76d73011aaed23bd0e12", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch07:s05", "source_id": 741, "source_hash": "3f6b9555d041aa10136c201d911854396150bff57f332f275bba13b059e99cd2", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch08:s01", "source_id": 742, "source_hash": "0a6981cf32b1ae1a9979d3e23cf3ffa0e6a9f9945cd94217ca390ff3ff00bea1", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch08:s02", "source_id": 743, "source_hash": "f1ce806a675539a2fd29d203e12e15467b27a387643135ff6b1619bedf141253", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch08:s03", "source_id": 744, "source_hash": "ff44d6a5fa4b16e03c497f0a78e393b338d096a609d675c809dff2b252c1c4c1", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch08:s04", "source_id": 745, "source_hash": "4d5ca4db959ac71a2423afb72653f459b16da73dec72b5b9186a99c28feae1fb", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch08:s05", "source_id": 746, "source_hash": "04d3c7f2a445ce1509de9e99d9d8c419e57219b2a61ae70ba49e0cf0d1d475ca", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch09:s01", "source_id": 747, "source_hash": "6a66fa188c5397bf000febe321de8d131b829b54b1130128194a6d942885d90e", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch09:s02", "source_id": 748, "source_hash": "4dcb908455c5d0f50b39893e274eb2816bc716ce4501776548c9bc84187cc5d2", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch09:s03", "source_id": 749, "source_hash": "84f24dab1afddd5fe53e3c8d45fcfe6d1963a509a212c61d4713f2cd1fec28ae", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch09:s04", "source_id": 750, "source_hash": "5537136fe2170726113707001abf8bb037072b5240d079dabae185248ce55f8d", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch09:s05", "source_id": 751, "source_hash": "999bec51ccaf65e16d981d42460012b36d2a7efc55b2e2d517e75750fb034e07", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch10:s01", "source_id": 752, "source_hash": "4181f4790429bc57e6d0ea4e1263198529eeed9cfd384ab129a257166f0049c1", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch10:s02", "source_id": 753, "source_hash": "013e591b5a5ff2fe916230235aa6ec9295ae474c4060e35578b390a7752a99d8", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch10:s03", "source_id": 754, "source_hash": "35f718af99232beedc99b067aa446dd7cfaaa4e5ce101e429018981678dca1ef", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch10:s04", "source_id": 755, "source_hash": "073eb0083d919982ae0a936949dfa74bb7a6c983017e7b9dcd3d51b3fd702574", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch10:s05", "source_id": 756, "source_hash": "966550aaddb0530ecdad0521d5145ae237ea3a0694540c8385c2a2117e806124", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch11:s01", "source_id": 757, "source_hash": "3882dc83c6527279314bff0afba7a4aec86348544bee87bc99d5bbc2c3b721de", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch11:s02", "source_id": 758, "source_hash": "d73a1282ae8a77b806cd6af83f0a92751d4a2b985d8917172e1febb1e83e48d5", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch11:s03", "source_id": 759, "source_hash": "ce780df02e036508e55009e8ac51e287385a4138933e11e87c9cced22f3d400d", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch11:s04", "source_id": 760, "source_hash": "1494ba141afa9af0a0aa9730fa7d2677e3f216908a7ca5f51ca5d42fac5bd991", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch11:s05", "source_id": 761, "source_hash": "91246de0b0836735907273d1307d5a7e0715429c005408082b5f8913e5daccba", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch12:s01", "source_id": 762, "source_hash": "2d22812eacd68ff5d85b4cefa01733b6567814b7cfb5a21ddd0f55524be43a29", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch12:s02", "source_id": 763, "source_hash": "43a3b4f17fe4483de4241b7edcdb51547972f5b39a639df4c6d4974c7f9c4f59", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch12:s03", "source_id": 764, "source_hash": "80de657335c007796835e4f5e17254bd2cc51dc951857195e756850c8459be14", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch12:s04", "source_id": 765, "source_hash": "a64d219e6599356992ddd7cde73adbccf78aa389a7c3bd260cdc3a32910be07e", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch12:s05", "source_id": 766, "source_hash": "ed916f1a7ff7d14c64834659df3c97209135a067997dee650b6a1f3355f5c49b", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch13:s01", "source_id": 767, "source_hash": "a52b887c6d24849db677ab48c0a028e0b4f1faee94528307c9d5225a859fd2cb", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch13:s02", "source_id": 768, "source_hash": "db5b56375ebb9b2a2c89dc74530e11159421141e30dc893909975227d4109c16", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch13:s03", "source_id": 769, "source_hash": "df7d22eb8b0564537d1eb4bf50dbe86588726fc17b39a315620dce675d7f4591", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch13:s04", "source_id": 770, "source_hash": "96c43987ea927b0c60ed8d13c6d48cc54f788cccc1e0259b02aa36f140316fa0", "chunk": "btc-infrastructure-editorial-v2"},
  {"ck": "bitcoin-atlas-v2-ch13:s05", "source_id": 771, "source_hash": "e0a78b31626a9b34eebbc1cb57227e4749cb6f62be75ff7ad3e9b82d960e83c0", "chunk": "btc-infrastructure-editorial-v2"},
]);
const OVERRIDE_BY_CK = new Map(BTC_SCENE_OVERRIDE_PAIRS.map(pair => [pair.ck, pair]));

const INFRASTRUCTURE_TOPIC_BY_CK = new Map(BTC_SCENE_OVERRIDE_PAIRS
  .map(pair => [pair.ck, pair.ck.split(':')[0]])
  .filter(([, topic]) => BTC_TOPIC_OWNERS[topic] === BTC_INFRASTRUCTURE_COURSE_ID));

export function sceneOverrideForCk(ck) {
  return typeof ck === 'string' ? OVERRIDE_BY_CK.get(ck) || null : null;
}

// Presentation follows successful whole-scene selection; raw CMS titles stay
// immutable and continue to be checked by the resolver before this projection.
export const BTC_SCENE_PRESENTATION_OVERRIDES = deepFreeze({
  "web30:0": {
    "topic_key": "web30",
    "sort": 0,
    "title": {
      "ru": "Семантическая паутина: данные, связи и смысл",
      "en": "The Semantic Web: data, relationships and meaning",
      "uk": "Семантична павутина: дані, зв’язки та значення",
      "kk": "Семантикалық веб: деректер, байланыстар және мағына",
      "uz": "Semantik veb: ma’lumotlar, aloqalar va ma’no",
      "es": "La web semántica: datos, relaciones y significado",
      "fr": "Le Web sémantique : données, relations et sens",
      "hy": "Իմաստային վեբը․ տվյալներ, կապեր և իմաստ"
    }
  },
  "bitcoin-atlas-v2-ch02:s03": {
    "topic_key": "bitcoin-atlas-v2-ch02",
    "sort": 3,
    "title": {
      "ru": "Механика самостоятельного хранения",
      "en": "The mechanics of self-custody",
      "uk": "Механіка самоохорони",
      "kk": "Өзін-өзі ұстау механикасы",
      "uz": "Oʻz-oʻzini saqlash mexanikasi",
      "es": "La mecánica de la autocustodia",
      "fr": "Les mécanismes de l'autoconservation",
      "hy": "Ինքնապահպանման մեխանիզմը"
    }
  },
  "bitcoin-atlas-v2-ch03:s04": {
    "topic_key": "bitcoin-atlas-v2-ch03",
    "sort": 4,
    "title": {
      "ru": "Где заканчивается приватность платежа",
      "en": "Where payment privacy ends",
      "uk": "Де закінчується конфіденційність платежів",
      "kk": "Төлем құпиялылығы аяқталатын жерде",
      "uz": "Toʻlov maxfiyligi tugaydigan joyda",
      "es": "Donde termina la privacidad de los pagos",
      "fr": "Là où s'arrête la confidentialité des paiements",
      "hy": "Որտեղ ավարտվում է վճարման գաղտնիությունը"
    }
  },
  "bitcoin-atlas-v2-ch07:s01": {
    "topic_key": "bitcoin-atlas-v2-ch07",
    "sort": 1,
    "title": {
      "ru": "Что проверять у второго слоя",
      "en": "What to check in a second layer",
      "uk": "Що перевірити на другому шарі",
      "kk": "Екінші қабатта нені тексеру керек",
      "uz": "Ikkinchi qatlamda nimani tekshirish kerak",
      "es": "Qué comprobar en una segunda capa",
      "fr": "Que vérifier dans une deuxième couche",
      "hy": "Ինչ ստուգել երկրորդ շերտում"
    }
  },
  "bitcoin-atlas-v2-ch07:s02": {
    "topic_key": "bitcoin-atlas-v2-ch07",
    "sort": 2,
    "title": {
      "ru": "Пять вопросов к инфраструктуре",
      "en": "Five questions for infrastructure",
      "uk": "П'ять питань до інфраструктури",
      "kk": "Инфрақұрылымға арналған бес сұрақ",
      "uz": "Infratuzilma uchun beshta savol",
      "es": "Cinco preguntas para infraestructura",
      "fr": "Cinq questions pour les infrastructures",
      "hy": "Հինգ հարց ենթակառուցվածքների համար"
    }
  },
  "bitcoin-atlas-v2-ch07:s03": {
    "topic_key": "bitcoin-atlas-v2-ch07",
    "sort": 3,
    "title": {
      "ru": "Карта моделей доверия",
      "en": "A map of trust models",
      "uk": "Карта моделей довіри",
      "kk": "Сенім үлгілерінің картасы",
      "uz": "Ishonchli modellar xaritasi",
      "es": "Un mapa de modelos de confianza",
      "fr": "Une carte des modèles de confiance",
      "hy": "Վստահության մոդելների քարտեզ"
    }
  },
  "bitcoin-atlas-v2-ch07:s04": {
    "topic_key": "bitcoin-atlas-v2-ch07",
    "sort": 4,
    "title": {
      "ru": "Популярность не заменяет проверку",
      "en": "Popularity is not verification",
      "uk": "Популярність - це не перевірка",
      "kk": "Танымалдық - бұл тексеру емес",
      "uz": "Mashhurlik tekshirish emas",
      "es": "La popularidad no es verificación",
      "fr": "La popularité n'est pas une vérification",
      "hy": "Հանրաճանաչությունը ստուգում չէ"
    }
  },
  "bitcoin-atlas-v2-ch07:s05": {
    "topic_key": "bitcoin-atlas-v2-ch07",
    "sort": 5,
    "title": {
      "ru": "Как провести свою проверку",
      "en": "How to conduct your own check",
      "uk": "Як провести власну перевірку",
      "kk": "Өз тексеруіңізді қалай жүргізуге болады",
      "uz": "Oʻz tekshiruvingizni qanday oʻtkazish kerak",
      "es": "Cómo realizar su propio control",
      "fr": "Comment effectuer votre propre contrôle",
      "hy": "Ինչպես անցկացնել ձեր սեփական ստուգումը"
    }
  },
  "bitcoin-atlas-v2-ch08:s01": {
    "topic_key": "bitcoin-atlas-v2-ch08",
    "sort": 1,
    "title": {
      "ru": "Сайдчейн и резерв BTC",
      "en": "A sidechain and its BTC reserve",
      "uk": "Сайдчейн і його BTC резерв",
      "kk": "Бүйірлік тізбек және оның BTC резерві",
      "uz": "Yon zanjir va uning BTC zaxirasi",
      "es": "Una cadena lateral y su reserva BTC",
      "fr": "Une sidechain et sa réserve BTC",
      "hy": "Կողային շղթան և դրա BTC պահուստը"
    }
  },
  "bitcoin-atlas-v2-ch08:s03": {
    "topic_key": "bitcoin-atlas-v2-ch08",
    "sort": 3,
    "title": {
      "ru": "Восстановление после инцидента",
      "en": "Recovery after an incident",
      "uk": "Відновлення після інциденту",
      "kk": "Оқиғадан кейін қалпына келтіру",
      "uz": "Hodisadan keyin tiklanish",
      "es": "Recuperación después de un incidente",
      "fr": "Récupération après un incident",
      "hy": "Վերականգնում միջադեպից հետո"
    }
  },
  "bitcoin-atlas-v2-ch08:s04": {
    "topic_key": "bitcoin-atlas-v2-ch08",
    "sort": 4,
    "title": {
      "ru": "Кто подписывает возврат",
      "en": "Who signs the return",
      "uk": "Хто підписує декларацію",
      "kk": "Қайтаруға кім қол қояды",
      "uz": "Deklaratsiyani kim imzolaydi",
      "es": "¿Quién firma la declaración?",
      "fr": "Qui signe le retour",
      "hy": "Ով է ստորագրում վերադարձը"
    }
  },
  "bitcoin-atlas-v2-ch08:s05": {
    "topic_key": "bitcoin-atlas-v2-ch08",
    "sort": 5,
    "title": {
      "ru": "Пять вопросов к сайдчейну",
      "en": "Five questions for a sidechain",
      "uk": "П'ять запитань для сайдчейна",
      "kk": "Бүйірлік тізбекке арналған бес сұрақ",
      "uz": "Yon zanjir uchun beshta savol",
      "es": "Cinco preguntas para una cadena lateral",
      "fr": "Cinq questions pour une sidechain",
      "hy": "Հինգ հարց կողային շղթայի համար"
    }
  },
  "bitcoin-atlas-v2-ch09:s01": {
    "topic_key": "bitcoin-atlas-v2-ch09",
    "sort": 1,
    "title": {
      "ru": "BitVM: проверять спор, а не всё вычисление",
      "en": "BitVM: checking a dispute instead of the whole computation",
      "uk": "BitVM: перевірка суперечки замість повного обчислення",
      "kk": "BitVM: бүкіл есептеудің орнына дауды тексеру",
      "uz": "BitVM: butun hisoblash oʻrniga bahsni tekshirish",
      "es": "BitVM: comprobar una disputa en lugar de todo el cálculo",
      "fr": "BitVM : vérifier un litige au lieu de l'ensemble du calcul",
      "hy": "BitVM. ստուգում է վեճը ամբողջ հաշվարկի փոխարեն"
    }
  },
  "bitcoin-atlas-v2-ch09:s02": {
    "topic_key": "bitcoin-atlas-v2-ch09",
    "sort": 2,
    "title": {
      "ru": "Что означает «один честный участник»",
      "en": "What “one honest participant” means",
      "uk": "Що означає «один чесний учасник».",
      "kk": "«Бір адал қатысушы» нені білдіреді",
      "uz": "“Bitta halol ishtirokchi” nimani anglatadi",
      "es": "¿Qué significa “un participante honesto”?",
      "fr": "Que signifie « un participant honnête »",
      "hy": "Ինչ է նշանակում «մեկ ազնիվ մասնակից»։"
    }
  },
  "bitcoin-atlas-v2-ch09:s03": {
    "topic_key": "bitcoin-atlas-v2-ch09",
    "sort": 3,
    "title": {
      "ru": "Цена оспаривания",
      "en": "The cost of challenging",
      "uk": "Вартість виклику",
      "kk": "Қиындықтың құны",
      "uz": "Qiyinchilikning narxi",
      "es": "El costo de desafiar",
      "fr": "Le coût de la contestation",
      "hy": "Դժվարությունների արժեքը"
    }
  },
  "bitcoin-atlas-v2-ch09:s04": {
    "topic_key": "bitcoin-atlas-v2-ch09",
    "sort": 4,
    "title": {
      "ru": "Демонстрация и работающая система",
      "en": "A demonstration and an operating system",
      "uk": "Демонстрація та операційна система",
      "kk": "Демонстрация және операциялық жүйе",
      "uz": "Namoyish va operatsion tizim",
      "es": "Una demostración y un sistema operativo",
      "fr": "Une démonstration et un système d'exploitation",
      "hy": "Ցուցադրում և օպերացիոն համակարգ"
    }
  },
  "bitcoin-atlas-v2-ch09:s05": {
    "topic_key": "bitcoin-atlas-v2-ch09",
    "sort": 5,
    "title": {
      "ru": "Что доказывает мост",
      "en": "What a bridge proves",
      "uk": "Що доводить міст",
      "kk": "Көпір нені дәлелдейді",
      "uz": "Koʻprik nimani isbotlaydi",
      "es": "Lo que prueba un puente",
      "fr": "Ce qu'un pont prouve",
      "hy": "Ինչ է ապացուցում կամուրջը"
    }
  },
  "bitcoin-atlas-v2-ch10:s01": {
    "topic_key": "bitcoin-atlas-v2-ch10",
    "sort": 1,
    "title": {
      "ru": "Ark: общий выход и сроки",
      "en": "Ark: a shared output and deadlines",
      "uk": "Ark: спільний результат і терміни",
      "kk": "Ark: ортақ шығыс және орындалу мерзімдері",
      "uz": "Ark: umumiy chiqish va muddatlar",
      "es": "Ark: una salida compartida y plazos",
      "fr": "Ark : un résultat et des délais partagés",
      "hy": "Ark՝ ընդհանուր արդյունք և վերջնաժամկետներ"
    }
  },
  "bitcoin-atlas-v2-ch10:s02": {
    "topic_key": "bitcoin-atlas-v2-ch10",
    "sort": 2,
    "title": {
      "ru": "Передача состояния и операторы",
      "en": "State transfer and operators",
      "uk": "Стан передачі та оператори",
      "kk": "Мемлекеттік трансферт және операторлар",
      "uz": "Davlat transferi va operatorlari",
      "es": "Transferencia de estado y operadores.",
      "fr": "Transfert d'état et opérateurs",
      "hy": "Պետական փոխանցում և օպերատորներ"
    }
  },
  "bitcoin-atlas-v2-ch10:s03": {
    "topic_key": "bitcoin-atlas-v2-ch10",
    "sort": 3,
    "title": {
      "ru": "Ecash: приватность обязательства",
      "en": "Ecash: privacy of a claim",
      "uk": "Ecash: конфіденційність вимоги",
      "kk": "Ecash: шағымның құпиялылығы",
      "uz": "Ecash: daʻvoning maxfiyligi",
      "es": "Ecash: privacidad de un derecho de cobro",
      "fr": "Ecash : confidentialité d’une créance",
      "hy": "Ecash. պահանջի գաղտնիություն"
    }
  },
  "bitcoin-atlas-v2-ch10:s04": {
    "topic_key": "bitcoin-atlas-v2-ch10",
    "sort": 4,
    "title": {
      "ru": "Проверка платёжного запроса",
      "en": "Checking a payment request",
      "uk": "Перевірка платіжного запиту",
      "kk": "Төлем сұрауын тексеру",
      "uz": "Toʻlov soʻrovi tekshirilmoqda",
      "es": "Comprobando una solicitud de pago",
      "fr": "Vérifier une demande de paiement",
      "hy": "Վճարման հայտի ստուգում"
    }
  },
  "bitcoin-atlas-v2-ch10:s05": {
    "topic_key": "bitcoin-atlas-v2-ch10",
    "sort": 5,
    "title": {
      "ru": "Пять вопросов к платёжному кошельку",
      "en": "Five questions for a payment wallet",
      "uk": "П'ять питань для платіжного гаманця",
      "kk": "Төлем әмиянына арналған бес сұрақ",
      "uz": "Toʻlov hamyoni uchun beshta savol",
      "es": "Cinco preguntas para una billetera de pagos",
      "fr": "Cinq questions pour un portefeuille de paiement",
      "hy": "Հինգ հարց վճարման դրամապանակի համար"
    }
  },
  "bitcoin-atlas-v2-ch11:s02": {
    "topic_key": "bitcoin-atlas-v2-ch11",
    "sort": 2,
    "title": {
      "ru": "Биржевой продукт и BTC — разные права",
      "en": "An exchange-traded product and BTC confer different rights",
      "uk": "Біржовий продукт і BTC надають різні права",
      "kk": "Биржада сатылатын өнім және BTC әртүрлі құқықтар береді",
      "uz": "Birjada sotiladigan mahsulot va BTC turli huquqlarni beradi",
      "es": "Un producto cotizado en bolsa y BTC confieren derechos diferentes",
      "fr": "Un produit négocié en bourse et BTC confèrent des droits différents",
      "hy": "Բորսայում վաճառվող ապրանքը և BTC-ը տարբեր իրավունքներ են տալիս"
    }
  },
  "bitcoin-atlas-v2-ch11:s03": {
    "topic_key": "bitcoin-atlas-v2-ch11",
    "sort": 3,
    "title": {
      "ru": "Правило сервиса и правило Bitcoin",
      "en": "Service rules and Bitcoin rules",
      "uk": "Правила обслуговування та правила Bitcoin",
      "kk": "Қызмет көрсету ережелері және Bitcoin ережелері",
      "uz": "Xizmat qoidalari va Bitcoin qoidalari",
      "es": "Reglas de servicio y reglas Bitcoin",
      "fr": "Règles de service et règles Bitcoin",
      "hy": "Ծառայության կանոններ և Bitcoin կանոններ"
    }
  },
  "bitcoin-atlas-v2-ch11:s04": {
    "topic_key": "bitcoin-atlas-v2-ch11",
    "sort": 4,
    "title": {
      "ru": "Цена, майнинг и правила сети",
      "en": "Price, mining and network rules",
      "uk": "Правила ціни, майнінгу та мережі",
      "kk": "Баға, өндіру және желі ережелері",
      "uz": "Narx, qazib olish va tarmoq qoidalari",
      "es": "Precio, minería y reglas de red.",
      "fr": "Règles de prix, de minage et de réseau",
      "hy": "Գինը, հանքարդյունաբերությունը և ցանցի կանոնները"
    }
  },
  "bitcoin-atlas-v2-ch11:s05": {
    "topic_key": "bitcoin-atlas-v2-ch11",
    "sort": 5,
    "title": {
      "ru": "Что проверяет пользователь",
      "en": "What the user can verify",
      "uk": "Те, що користувач може перевірити",
      "kk": "Пайдаланушы нені тексере алады",
      "uz": "Foydalanuvchi nimani tekshirishi mumkin",
      "es": "Lo que el usuario puede verificar",
      "fr": "Ce que l'utilisateur peut vérifier",
      "hy": "Ինչ կարող է ստուգել օգտվողը"
    }
  },
  "bitcoin-atlas-v2-ch12:s01": {
    "topic_key": "bitcoin-atlas-v2-ch12",
    "sort": 1,
    "title": {
      "ru": "Карта собственной инфраструктуры",
      "en": "A map of your own infrastructure",
      "uk": "Карта вашої власної інфраструктури",
      "kk": "Жеке инфрақұрылымыңыздың картасы",
      "uz": "Shaxsiy infratuzilmangiz xaritasi",
      "es": "Un mapa de tu propia infraestructura",
      "fr": "Une carte de votre propre infrastructure",
      "hy": "Ձեր սեփական ենթակառուցվածքի քարտեզ"
    }
  },
  "bitcoin-atlas-v2-ch12:s02": {
    "topic_key": "bitcoin-atlas-v2-ch12",
    "sort": 2,
    "title": {
      "ru": "Свой узел и чужой сервер",
      "en": "Your node and an external server",
      "uk": "Ваш вузол і зовнішній сервер",
      "kk": "Сіздің түйініңіз және сыртқы сервер",
      "uz": "Sizning tuguningiz va tashqi serveringiz",
      "es": "Tu nodo y un servidor externo",
      "fr": "Votre nœud et un serveur externe",
      "hy": "Ձեր հանգույցը և արտաքին սերվերը"
    }
  },
  "bitcoin-atlas-v2-ch12:s03": {
    "topic_key": "bitcoin-atlas-v2-ch12",
    "sort": 3,
    "title": {
      "ru": "PSBT: подготовить отдельно от подписи",
      "en": "PSBT: separate preparation from signing",
      "uk": "PSBT: окрема підготовка від підписання",
      "kk": "PSBT: қол қоюдан бөлек дайындық",
      "uz": "PSBT: imzolashdan alohida tayyorgarlik",
      "es": "PSBT: preparación separada de la firma",
      "fr": "PSBT : préparation séparée de la signature",
      "hy": "PSBT՝ առանձին պատրաստում ստորագրումից"
    }
  },
  "bitcoin-atlas-v2-ch12:s04": {
    "topic_key": "bitcoin-atlas-v2-ch12",
    "sort": 4,
    "title": {
      "ru": "Состояние каналов и выход",
      "en": "Channel state and exit",
      "uk": "Стан каналу та вихід",
      "kk": "Арна күйі және шығу",
      "uz": "Kanal holati va chiqish",
      "es": "Estado del canal y salida",
      "fr": "État du canal et sortie",
      "hy": "Ալիքի վիճակը և ելքը"
    }
  },
  "bitcoin-atlas-v2-ch12:s05": {
    "topic_key": "bitcoin-atlas-v2-ch12",
    "sort": 5,
    "title": {
      "ru": "Проверка без реальных средств",
      "en": "Testing without real funds",
      "uk": "Тестування без реальних коштів",
      "kk": "Нақты қаражатсыз тестілеу",
      "uz": "Haqiqiy mablagʻlarsiz sinov",
      "es": "Pruebas sin fondos reales",
      "fr": "Tests sans fonds réels",
      "hy": "Թեստավորում առանց իրական միջոցների"
    }
  },
  "bitcoin-atlas-v2-ch13:s01": {
    "topic_key": "bitcoin-atlas-v2-ch13",
    "sort": 1,
    "title": {
      "ru": "План, который можно обновлять",
      "en": "A plan you can update",
      "uk": "План, який можна оновити",
      "kk": "Жаңарта алатын жоспар",
      "uz": "Siz yangilashingiz mumkin boʻlgan reja",
      "es": "Un plan que puedes actualizar",
      "fr": "Un forfait que vous pouvez mettre à jour",
      "hy": "Պլան, որը կարող եք թարմացնել"
    }
  },
  "bitcoin-atlas-v2-ch13:s02": {
    "topic_key": "bitcoin-atlas-v2-ch13",
    "sort": 2,
    "title": {
      "ru": "Следить за предложением и активацией отдельно",
      "en": "Track proposals separately from activation",
      "uk": "Відстежуйте пропозиції окремо від активації",
      "kk": "Ұсыныстарды белсендіруден бөлек қадағалаңыз",
      "uz": "Takliflarni faollashtirishdan alohida kuzatib boring",
      "es": "Realice un seguimiento de las propuestas por separado de la activación",
      "fr": "Suivre les propositions séparément de l'activation",
      "hy": "Հետևեք առաջարկներին ակտիվացումից առանձին"
    }
  },
  "bitcoin-atlas-v2-ch13:s03": {
    "topic_key": "bitcoin-atlas-v2-ch13",
    "sort": 3,
    "title": {
      "ru": "Три сценария отказа",
      "en": "Three failure scenarios",
      "uk": "Три сценарії невдачі",
      "kk": "Үш сәтсіздік сценарийі",
      "uz": "Uchta muvaffaqiyatsizlik stsenariysi",
      "es": "Tres escenarios de falla",
      "fr": "Trois scénarios d'échec",
      "hy": "Երեք ձախողման սցենար"
    }
  },
  "bitcoin-atlas-v2-ch13:s04": {
    "topic_key": "bitcoin-atlas-v2-ch13",
    "sort": 4,
    "title": {
      "ru": "Короткий список наблюдений",
      "en": "A short monitoring list",
      "uk": "Короткий список моніторингу",
      "kk": "Қысқаша мониторинг тізімі",
      "uz": "Qisqacha monitoring roʻyxati",
      "es": "Una breve lista de seguimiento",
      "fr": "Une courte liste de surveillance",
      "hy": "Մոնիտորինգի կարճ ցուցակ"
    }
  },
  "bitcoin-atlas-v2-ch13:s05": {
    "topic_key": "bitcoin-atlas-v2-ch13",
    "sort": 5,
    "title": {
      "ru": "Личный план: проверить и сохранить",
      "en": "A personal plan: verify and preserve",
      "uk": "Особистий план: перевірити та зберегти",
      "kk": "Жеке жоспар: тексеру және сақтау",
      "uz": "Shaxsiy reja: tekshiring va saqlang",
      "es": "Un plan personal: verificar y preservar",
      "fr": "Un projet personnel : vérifier et préserver",
      "hy": "Անձնական պլան՝ ստուգել և պահպանել"
    }
  },
  "bitcoin-atlas-v2-ch01:s04": {
    "topic_key": "bitcoin-atlas-v2-ch01",
    "sort": 4,
    "title": {
      "ru": "Cluster mempool: как узел выбирает транзакции",
      "en": "Cluster mempool: how a node selects transactions",
      "uk": "Мемпул кластера: як вузол вибирає транзакції",
      "kk": "Кластер мемпулы: түйін транзакцияларды қалай таңдайды",
      "uz": "Klaster mempool: tugun tranzaktsiyalarni qanday tanlaydi",
      "es": "Mempool del clúster: cómo un nodo selecciona transacciones",
      "fr": "Cluster mempool : comment un nœud sélectionne les transactions",
      "hy": "Cluster mempool. ինչպես է հանգույցն ընտրում գործարքները"
    }
  },
  "bitcoin-atlas-v2-ch02:s02": {
    "topic_key": "bitcoin-atlas-v2-ch02",
    "sort": 2,
    "title": {
      "ru": "Посредник и право на вывод",
      "en": "An intermediary and the right to withdraw",
      "uk": "Посередник і право відмовитися",
      "kk": "Делдал және шығу құқығы",
      "uz": "Vositachi va undan chiqish huquqi",
      "es": "Un intermediario y el derecho a desistir",
      "fr": "Un intermédiaire et le droit de rétractation",
      "hy": "Միջնորդ և հետ կանչելու իրավունք"
    }
  },
  "bitcoin-atlas-v2-ch02:s04": {
    "topic_key": "bitcoin-atlas-v2-ch02",
    "sort": 4,
    "title": {
      "ru": "Наследование: условия доступа и документы",
      "en": "Inheritance: access conditions and documents",
      "uk": "Спадщина: умови доступу та документи",
      "kk": "Мұрагерлік: қол жеткізу шарттары мен құжаттар",
      "uz": "Meros: kirish shartlari va hujjatlar",
      "es": "Herencia: condiciones de acceso y documentos",
      "fr": "Succession : conditions d'accès et documents",
      "hy": "Ժառանգություն՝ մուտքի պայմաններ և փաստաթղթեր"
    }
  },
  "bitcoin-atlas-v2-ch02:s05": {
    "topic_key": "bitcoin-atlas-v2-ch02",
    "sort": 5,
    "title": {
      "ru": "Цена самостоятельного хранения",
      "en": "The responsibilities of self-custody",
      "uk": "Обов'язки самоохорони",
      "kk": "Өзін-өзі ұстаудың міндеттері",
      "uz": "Oʻz-oʻzini himoya qilish majburiyatlari",
      "es": "Las responsabilidades de la autocustodia",
      "fr": "Les responsabilités de l'autoconservation",
      "hy": "Ինքնապահպանության պարտականությունները"
    }
  },
  "bitcoin-atlas-v2-ch03:s02": {
    "topic_key": "bitcoin-atlas-v2-ch03",
    "sort": 2,
    "title": {
      "ru": "CoinJoin и пределы эвристик",
      "en": "CoinJoin and the limits of heuristics",
      "uk": "CoinJoin і межі евристики",
      "kk": "CoinJoin және эвристиканың шектері",
      "uz": "CoinJoin va evristikaning chegaralari",
      "es": "CoinJoin y los límites de la heurística",
      "fr": "CoinJoin and the limits of heuristics",
      "hy": "CoinJoin և էվրիստիկայի սահմանները"
    }
  },
  "bitcoin-atlas-v2-ch03:s03": {
    "topic_key": "bitcoin-atlas-v2-ch03",
    "sort": 3,
    "title": {
      "ru": "Приватность в обычном платеже",
      "en": "Privacy in an ordinary payment",
      "uk": "Privacy in an ordinary payment",
      "kk": "Қарапайым төлемдегі құпиялылық",
      "uz": "Oddiy toʻlovda maxfiylik",
      "es": "Privacidad en un pago ordinario",
      "fr": "Confidentialité lors d'un paiement ordinaire",
      "hy": "Գաղտնիություն սովորական վճարման մեջ"
    }
  },
  "bitcoin-atlas-v2-ch03:s05": {
    "topic_key": "bitcoin-atlas-v2-ch03",
    "sort": 5,
    "title": {
      "ru": "Приватность и область действия закона",
      "en": "Privacy and the scope of legislation",
      "uk": "Конфіденційність і сфера дії законодавства",
      "kk": "Құпиялылық және заңнаманың қолданылу аясы",
      "uz": "Maxfiylik va qonunchilik doirasi",
      "es": "Privacidad y alcance de la legislación",
      "fr": "Confidentialité et portée de la législation",
      "hy": "Գաղտնիություն և օրենսդրության շրջանակ"
    }
  },
  "bitcoin-atlas-v2-ch04:s02": {
    "topic_key": "bitcoin-atlas-v2-ch04",
    "sort": 2,
    "title": {
      "ru": "Пул и составление блока",
      "en": "A pool and block construction",
      "uk": "Будівництво басейну та блоку",
      "kk": "Пул және блок құрастыру",
      "uz": "Mayning puli va blokni tuzish",
      "es": "Una piscina y una construcción de bloques.",
      "fr": "Une construction de piscine et de blocs",
      "hy": "Լողավազանի և բլոկի կառուցում"
    }
  },
  "bitcoin-atlas-v2-ch04:s03": {
    "topic_key": "bitcoin-atlas-v2-ch04",
    "sort": 3,
    "title": {
      "ru": "Экономика майнинга под нагрузкой",
      "en": "Mining economics under pressure",
      "uk": "Економіка видобутку під тиском",
      "kk": "Тау-кен экономикасы қысым астында",
      "uz": "Konchilik iqtisodiyoti bosim ostida",
      "es": "Economía minera bajo presión",
      "fr": "L’économie minière sous pression",
      "hy": "Հանքարդյունաբերությունը ճնշման տակ"
    }
  },
  "bitcoin-atlas-v2-ch04:s04": {
    "topic_key": "bitcoin-atlas-v2-ch04",
    "sort": 4,
    "title": {
      "ru": "Энергетическая площадка и ИИ",
      "en": "Energy infrastructure and AI",
      "uk": "Енергетична інфраструктура та ШІ",
      "kk": "Энергетикалық инфрақұрылым және АИ",
      "uz": "Energetika infratuzilmasi va AI",
      "es": "Infraestructura energética e IA",
      "fr": "Infrastructure énergétique et IA",
      "hy": "Էներգետիկ ենթակառուցվածք և AI"
    }
  },
  "bitcoin-atlas-v2-ch04:s05": {
    "topic_key": "bitcoin-atlas-v2-ch04",
    "sort": 5,
    "title": {
      "ru": "Хешрейт и бюджет безопасности",
      "en": "Hashrate and the security budget",
      "uk": "Хешрейт і бюджет безпеки",
      "kk": "Хэшрейт және қауіпсіздік бюджеті",
      "uz": "Hashreyt va xavfsizlik byudjeti",
      "es": "Hashrate y el presupuesto de seguridad",
      "fr": "Hashrate et le budget sécurité",
      "hy": "Hashrate-ը և անվտանգության բյուջեն"
    }
  },
  "bitcoin-atlas-v2-ch05:s01": {
    "topic_key": "bitcoin-atlas-v2-ch05",
    "sort": 1,
    "title": {
      "ru": "Кто определяет правила проверки",
      "en": "Who determines validation rules",
      "uk": "Хто визначає правила перевірки",
      "kk": "Валидация ережелерін кім анықтайды",
      "uz": "Tasdiqlash qoidalarini kim belgilaydi",
      "es": "¿Quién determina las reglas de validación?",
      "fr": "Qui détermine les règles de validation",
      "hy": "Ով է որոշում վավերացման կանոնները"
    }
  },
  "bitcoin-atlas-v2-ch05:s02": {
    "topic_key": "bitcoin-atlas-v2-ch05",
    "sort": 2,
    "title": {
      "ru": "OP_RETURN: политика и консенсус",
      "en": "OP_RETURN: policy and consensus",
      "uk": "OP_RETURN: політика та консенсус",
      "kk": "OP_RETURN: саясат және консенсус",
      "uz": "OP_RETURN: siyosat va konsensus",
      "es": "OP_RETURN: política y consenso",
      "fr": "OP_RETURN : politique et consensus",
      "hy": "OP_RETURN՝ քաղաքականություն և կոնսենսուս"
    }
  },
  "bitcoin-atlas-v2-ch05:s03": {
    "topic_key": "bitcoin-atlas-v2-ch05",
    "sort": 3,
    "title": {
      "ru": "BIP-110: предложение и согласование",
      "en": "BIP-110: a proposal and agreement",
      "uk": "BIP-110: пропозиція та угода",
      "kk": "BIP-110: ұсыныс және келісім",
      "uz": "BIP-110: taklif va kelishuv",
      "es": "BIP-110: una propuesta y acuerdo",
      "fr": "BIP-110 : une proposition et un accord",
      "hy": "BIP-110՝ առաջարկ և համաձայնագիր"
    }
  },
  "bitcoin-atlas-v2-ch05:s04": {
    "topic_key": "bitcoin-atlas-v2-ch05",
    "sort": 4,
    "title": {
      "ru": "Ковенанты: предложения и ограничения",
      "en": "Covenants: proposals and constraints",
      "uk": "Угоди: пропозиції та обмеження",
      "kk": "Пакт: ұсыныстар мен шектеулер",
      "uz": "Kelishuvlar: takliflar va cheklovlar",
      "es": "Pactos: propuestas y limitaciones",
      "fr": "Covenants : propositions et contraintes",
      "hy": "Ուխտեր. առաջարկներ և սահմանափակումներ"
    }
  },
  "bitcoin-atlas-v2-ch05:s05": {
    "topic_key": "bitcoin-atlas-v2-ch05",
    "sort": 5,
    "title": {
      "ru": "Осторожность и изменение протокола",
      "en": "Caution and protocol change",
      "uk": "Обережно та зміна протоколу",
      "kk": "Абайлаңыз және протоколды өзгерту",
      "uz": "Ehtiyotkorlik va protokolni oʻzgartirish",
      "es": "Precaución y cambio de protocolo",
      "fr": "Attention et changement de protocole",
      "hy": "Զգուշացում և արձանագրության փոփոխություն"
    }
  },
  "bitcoin-atlas-v2-ch06:s02": {
    "topic_key": "bitcoin-atlas-v2-ch06",
    "sort": 2,
    "title": {
      "ru": "Оценки ресурсов квантовой атаки",
      "en": "Resource estimates for a quantum attack",
      "uk": "Resource estimates for a quantum attack",
      "kk": "Кванттық шабуылға арналған ресурстарды бағалау",
      "uz": "Kvant hujumi uchun resurs taxminlari",
      "es": "Estimaciones de recursos para un ataque cuántico",
      "fr": "Estimations des ressources pour une attaque quantique",
      "hy": "Ռեսուրսների գնահատումներ քվանտային հարձակման համար"
    }
  },
  "bitcoin-atlas-v2-ch06:s03": {
    "topic_key": "bitcoin-atlas-v2-ch06",
    "sort": 3,
    "title": {
      "ru": "BIP-360 и границы защиты ключа",
      "en": "BIP-360 and the limits of key protection",
      "uk": "BIP-360 та обмеження захисту ключів",
      "kk": "BIP-360 және кілтті қорғаудың шектері",
      "uz": "BIP-360 va kalitlarni himoya qilish chegaralari",
      "es": "BIP-360 y los límites de la protección de claves",
      "fr": "BIP-360 et les limites de la protection des clés",
      "hy": "BIP-360 և բանալիների պաշտպանության սահմանները"
    }
  },
  "bitcoin-atlas-v2-ch06:s04": {
    "topic_key": "bitcoin-atlas-v2-ch06",
    "sort": 4,
    "title": {
      "ru": "BIP-361: миграция и восстановление",
      "en": "BIP-361: migration and rescue",
      "uk": "BIP-361: міграція та відновлення доступу",
      "kk": "BIP-361: көшу және қолжетімділікті қалпына келтіру",
      "uz": "BIP-361: koʻchish va kirishni tiklash",
      "es": "BIP-361: migración y recuperación",
      "fr": "BIP-361 : migration et récupération",
      "hy": "BIP-361․ անցում և հասանելիության վերականգնում"
    }
  },
  "bitcoin-atlas-v2-ch06:s05": {
    "topic_key": "bitcoin-atlas-v2-ch06",
    "sort": 5,
    "title": {
      "ru": "Планировать без обещания даты",
      "en": "Planning without promising a date",
      "uk": "Планування, не обіцяючи дати",
      "kk": "Күнді уәде етпей жоспарлау",
      "uz": "Sana vaʻda qilmasdan rejalashtirish",
      "es": "Planificar sin prometer una fecha",
      "fr": "Planifier sans promettre de date",
      "hy": "Պլանավորում՝ առանց ժամկետ խոստանալու"
    }
  },
  "bitcoin-atlas-v2-ch08:s02": {
    "topic_key": "bitcoin-atlas-v2-ch08",
    "sort": 2,
    "title": {
      "ru": "Liquid: ошибка проверки и общий отказ",
      "en": "Liquid: a validation bug and a shared failure",
      "uk": "Liquid: помилка перевірки та спільна помилка",
      "kk": "Сұйықтық: тексеру қатесі және ортақ сәтсіздік",
      "uz": "Suyuqlik: tekshirish xatosi va umumiy nosozlik",
      "es": "Liquid: un error de validación y un fallo compartido",
      "fr": "Liquid : un bug de validation et un échec partagé",
      "hy": "Հեղուկ. վավերացման վրիպակ և ընդհանուր ձախողում"
    }
  },
  "bitcoin-atlas-v2-ch11:s01": {
    "topic_key": "bitcoin-atlas-v2-ch11",
    "sort": 1,
    "title": {
      "ru": "Рыночное событие и работа протокола",
      "en": "A market event and protocol operation",
      "uk": "Ринкова подія та протокольна операція",
      "kk": "Нарық оқиғасы және хаттамалық операция",
      "uz": "Bozor hodisasi va protokol operatsiyasi",
      "es": "Un evento de mercado y operación de protocolo.",
      "fr": "Un événement de marché et une opération protocolaire",
      "hy": "Շուկայական իրադարձություն և արձանագրային գործողություն"
    }
  },
});

// BTC-only catalogue wording. This does not authorize content or alter CMS rows.
export const BTC_TOPIC_PRESENTATION_OVERRIDES = deepFreeze({
  "bitcoin-atlas": {
    "blurb": {
      "ru": "История, технология и культура Bitcoin в 11 главах.",
      "en": "Bitcoin history, technology and culture in 11 chapters."
    }
  },
  "bitcoin-atlas-v2-ch06": {
    "title": {
      "ru": "Глава 6 · Квантовая угроза",
      "en": "Chapter 6 · The Quantum Threat",
      "uk": "Розділ 6 · Квантова загроза",
      "kk": "6-тарау · Кванттық қатер",
      "uz": "6-bob · Kvant tahdidi",
      "es": "Capítulo 6 · La amenaza cuántica",
      "fr": "Chapitre 6 · La menace quantique",
      "hy": "Գլուխ 6 · Քվանտային սպառնալիքը"
    },
    "blurb": {
      "ru": "BIP-360 и границы защиты ключа",
      "en": "BIP-360 and the limits of key protection",
      "uk": "BIP-360 та обмеження захисту ключів",
      "kk": "BIP-360 және кілтті қорғаудың шектері",
      "uz": "BIP-360 va kalitlarni himoya qilish chegaralari",
      "es": "BIP-360 y los límites de la protección de claves",
      "fr": "BIP-360 et les limites de la protection des clés",
      "hy": "BIP-360 և բանալիների պաշտպանության սահմանները"
    }
  },
  "bitcoin-atlas-v2-ch07": {
    "title": {
      "ru": "Глава 7 · Карта Bitcoin L2",
      "en": "Chapter 7 · Mapping Bitcoin L2",
      "uk": "Розділ 7 · Карта Bitcoin L2",
      "kk": "7-тарау · Bitcoin L2 картасы",
      "uz": "7-bob · Bitcoin L2 xaritasi",
      "es": "Capítulo 7 · El mapa de Bitcoin L2",
      "fr": "Chapitre 7 · La carte des L2 de Bitcoin",
      "hy": "Գլուխ 7 · Bitcoin L2-ի քարտեզը"
    },
    "blurb": {
      "ru": "Пять вопросов к инфраструктуре",
      "en": "Five questions for infrastructure",
      "uk": "П'ять питань до інфраструктури",
      "kk": "Инфрақұрылымға арналған бес сұрақ",
      "uz": "Infratuzilma uchun beshta savol",
      "es": "Cinco preguntas para infraestructura",
      "fr": "Cinq questions pour les infrastructures",
      "hy": "Հինգ հարց ենթակառուցվածքների համար"
    }
  },
  "bitcoin-atlas-v2-ch08": {
    "title": {
      "ru": "Глава 8 · Сайдчейны, резервы и выход",
      "en": "Chapter 8 · Sidechains, reserves and exit",
      "uk": "Розділ 8 · Сайдчейни, резерви та вихід",
      "kk": "8 тарау · Бүйірлік тізбектер, резервтер және шығу",
      "uz": "8 bob · Yon zanjirlar, zahiralar va chiqish",
      "es": "Capítulo 8 · Cadenas laterales, reservas y salida",
      "fr": "Chapitre 8 · Sidechains, réserves et sortie",
      "hy": "Գլուխ 8 · Սայդչեյններ, պահուստներ և ելք"
    },
    "blurb": {
      "ru": "Сайдчейн и резерв BTC",
      "en": "A sidechain and its BTC reserve",
      "uk": "Сайдчейн і його BTC резерв",
      "kk": "Бүйірлік тізбек және оның BTC резерві",
      "uz": "Yon zanjir va uning BTC zaxirasi",
      "es": "Una cadena lateral y su reserva BTC",
      "fr": "Une sidechain et sa réserve BTC",
      "hy": "Կողային շղթան և դրա BTC պահուստը"
    }
  },
  "bitcoin-atlas-v2-ch09": {
    "title": {
      "ru": "Глава 9 · BitVM и проверяемые мосты",
      "en": "Chapter 9 · BitVM and verifiable bridges",
      "uk": "Розділ 9 · BitVM і мости, які можна перевірити",
      "kk": "9 тарауы · BitVM және тексерілетін көпірлер",
      "uz": "9 bob · BitVM va tekshiriladigan koʻpriklar",
      "es": "Capítulo 9 · BitVM y puentes verificables",
      "fr": "Chapitre 9 · BitVM et ponts vérifiables",
      "hy": "Գլուխ 9 · BitVM և ստուգելի կամուրջներ"
    },
    "blurb": {
      "ru": "Что доказывает мост",
      "en": "What a bridge proves",
      "uk": "Що доводить міст",
      "kk": "Көпір нені дәлелдейді",
      "uz": "Koʻprik nimani isbotlaydi",
      "es": "Lo que prueba un puente",
      "fr": "Ce qu'un pont prouve",
      "hy": "Ինչ է ապացուցում կամուրջը"
    }
  },
  "bitcoin-atlas-v2-ch10": {
    "title": {
      "ru": "Глава 10 · Платежи Bitcoin и модели хранения",
      "en": "Chapter 10 · Bitcoin payments and custody models",
      "uk": "Розділ 10 · Bitcoin платежі та моделі зберігання",
      "kk": "10 тарауы · Bitcoin төлемдер және сақтау үлгілері",
      "uz": "10 bobi · Bitcoin toʻlovlar va saqlash modellari",
      "es": "Capítulo 10 · Bitcoin modelos de pagos y custodia",
      "fr": "Chapitre 10 · Bitcoin modèles de paiement et de garde",
      "hy": "Գլուխ 10 · Bitcoin վճարումներ և պահպանման մոդելներ"
    },
    "blurb": {
      "ru": "Пять вопросов к платёжному кошельку",
      "en": "Five questions for a payment wallet",
      "uk": "П'ять питань для платіжного гаманця",
      "kk": "Төлем әмиянына арналған бес сұрақ",
      "uz": "Toʻlov hamyoni uchun beshta savol",
      "es": "Cinco preguntas para una billetera de pagos",
      "fr": "Cinq questions pour un portefeuille de paiement",
      "hy": "Հինգ հարց վճարման դրամապանակի համար"
    }
  },
  "bitcoin-atlas-v2-ch11": {
    "title": {
      "ru": "Глава 11 · Рынок и проверка протокола",
      "en": "Chapter 11 · Markets and protocol verification",
      "uk": "Розділ 11 · Перевірка ринків і протоколів",
      "kk": "11 тарауы · Нарықтар және хаттамаларды тексеру",
      "uz": "11 bob · Bozorlar va protokollarni tekshirish",
      "es": "Capítulo 11 · Verificación de mercados y protocolos",
      "fr": "Chapitre 11 · Marchés et vérification des protocoles",
      "hy": "Գլուխ 11 · Շուկաներ և արձանագրության ստուգում"
    },
    "blurb": {
      "ru": "Цена, майнинг и правила сети",
      "en": "Price, mining and network rules",
      "uk": "Правила ціни, майнінгу та мережі",
      "kk": "Баға, өндіру және желі ережелері",
      "uz": "Narx, qazib olish va tarmoq qoidalari",
      "es": "Precio, minería y reglas de red.",
      "fr": "Règles de prix, de minage et de réseau",
      "hy": "Գինը, հանքարդյունաբերությունը և ցանցի կանոնները"
    }
  },
  "bitcoin-atlas-v2-ch12": {
    "title": {
      "ru": "Глава 12 · Собственная инфраструктура Bitcoin",
      "en": "Chapter 12 · Your own Bitcoin infrastructure",
      "uk": "Розділ 12 · Ваша власна інфраструктура Bitcoin",
      "kk": "12 тарау · Өзіңіздің Bitcoin инфрақұрылымыңыз",
      "uz": "12 boʻlimi · Oʻzingizning Bitcoin infratuzilmangiz",
      "es": "Capítulo 12 · Tu propia infraestructura Bitcoin",
      "fr": "Chapitre 12 · Votre propre infrastructure Bitcoin",
      "hy": "Գլուխ 12 · Սեփական Bitcoin ենթակառուցվածքը"
    },
    "blurb": {
      "ru": "Проверка без реальных средств",
      "en": "Testing without real funds",
      "uk": "Тестування без реальних коштів",
      "kk": "Нақты қаражатсыз тестілеу",
      "uz": "Haqiqiy mablagʻlarsiz sinov",
      "es": "Pruebas sin fondos reales",
      "fr": "Tests sans fonds réels",
      "hy": "Թեստավորում առանց իրական միջոցների"
    }
  },
  "bitcoin-atlas-v2-ch13": {
    "title": {
      "ru": "Глава 13 · План безопасности и восстановления",
      "en": "Chapter 13 · A security and recovery plan",
      "uk": "Розділ 13 · План безпеки та відновлення",
      "kk": "13 тарауы · Қауіпсіздік және қалпына келтіру жоспары",
      "uz": "13 bob · Xavfsizlik va tiklash rejasi",
      "es": "Capítulo 13 · Un plan de seguridad y recuperación",
      "fr": "Chapitre 13 · Un plan de sécurité et de récupération",
      "hy": "Գլուխ 13 · Անվտանգության և վերականգնման ծրագիր"
    },
    "blurb": {
      "ru": "Три сценария отказа",
      "en": "Three failure scenarios",
      "uk": "Три сценарії невдачі",
      "kk": "Үш сәтсіздік сценарийі",
      "uz": "Uchta muvaffaqiyatsizlik stsenariysi",
      "es": "Tres escenarios de falla",
      "fr": "Trois scénarios d'échec",
      "hy": "Երեք ձախողման սցենար"
    }
  },
});

// Exact internal substitutions: preserve bookmarks without serving shared text.
export const BTC_MAP_OVERRIDES = deepFreeze({
  '/maps/preinternet.ru.html': '/maps/preinternet.ru.btc.html',
  '/maps/preinternet.en.html': '/maps/preinternet.en.btc.html',
  '/maps/preinternet.uk.html': '/maps/preinternet.uk.btc.html',
  '/maps/preinternet.kk.html': '/maps/preinternet.kk.btc.html',
  '/maps/preinternet.uz.html': '/maps/preinternet.uz.btc.html',
  '/maps/preinternet.es.html': '/maps/preinternet.es.btc.html',
  '/maps/preinternet.fr.html': '/maps/preinternet.fr.btc.html',
  '/maps/preinternet.hy.html': '/maps/preinternet.hy.btc.html',
});

// ── construction-time assertions ─────────────────────────────────────────────
// A malformed manifest must fail at import, not at the first request.
const fail = (message) => { throw new Error(`btc-content-manifest: ${message}`); };
const isStableId = (value) => typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value);

const seenSections = new Set();
const courseOwner = new Map();
for (const section of SECTIONS) {
  if (!isStableId(section.id)) fail(`section id is missing or malformed: ${JSON.stringify(section.id)}`);
  if (seenSections.has(section.id)) fail(`duplicate section id: ${section.id}`);
  seenSections.add(section.id);
  if (typeof section.label !== 'string' || !section.label.trim()) {
    fail(`section ${section.id} has no display label`);
  }
  if (!Array.isArray(section.courses) || section.courses.length === 0) {
    fail(`section ${section.id} must declare a non-empty course catalogue`);
  }
  const seenInSection = new Set();
  for (const course of section.courses) {
    if (!course || !isStableId(course.id)) {
      fail(`course id is missing or malformed in section ${section.id}: ${JSON.stringify(course && course.id)}`);
    }
    if (seenInSection.has(course.id)) fail(`duplicate course id in section ${section.id}: ${course.id}`);
    seenInSection.add(course.id);
    if (courseOwner.has(course.id)) {
      fail(`course ${course.id} appears in both ${courseOwner.get(course.id)} and ${section.id}`);
    }
    courseOwner.set(course.id, section.id);
  }
}
if (new Set(INTERFACE_LOCALES).size !== INTERFACE_LOCALES.length) fail('duplicate interface locale');

for (const [topic, owner] of Object.entries(BTC_TOPIC_OWNERS)) {
  if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(topic) || courseOwner.has(topic)
      || !courseOwner.has(owner)) fail(`invalid lesson ownership: ${topic}`);
}

const EXCLUDED_SCENES = new Set(BTC_EXCLUDED_SCENE_KEYS);
if (EXCLUDED_SCENES.size !== BTC_EXCLUDED_SCENE_KEYS.length) fail('duplicate excluded scene key');
for (const ck of BTC_EXCLUDED_SCENE_KEYS) {
  if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*:[a-z0-9]+(?:[-_][a-z0-9]+)*$/.test(ck)) {
    fail(`invalid excluded scene key: ${ck}`);
  }
}

if (OVERRIDE_BY_CK.size !== BTC_SCENE_OVERRIDE_PAIRS.length) fail('duplicate scene override');
for (const pair of BTC_SCENE_OVERRIDE_PAIRS) {
  const topic = pair.ck.split(':')[0];
  if (!isApprovedScene(pair.ck, topic) || !Number.isSafeInteger(pair.source_id) || pair.source_id <= 0
      || !/^[a-f0-9]{64}$/.test(pair.source_hash) || !pair.chunk) fail(`invalid scene override: ${pair.ck}`);
}

for (const [ck, presentation] of Object.entries(BTC_SCENE_PRESENTATION_OVERRIDES)) {
  if (!OVERRIDE_BY_CK.has(ck) || presentation.topic_key !== ck.split(':')[0]
      || !Number.isInteger(presentation.sort) || presentation.sort < 0
      || !presentation.title || Object.keys(presentation.title).length !== INTERFACE_LOCALES.length
      || INTERFACE_LOCALES.some(locale => typeof presentation.title[locale] !== 'string'
        || !presentation.title[locale].trim())) fail(`invalid scene presentation: ${ck}`);
}

/** Resolve a topic to its approved parent without changing its canonical key. */
export function courseIdForTopic(topic) {
  if (typeof topic !== 'string') return null;
  return courseOwner.has(topic) ? topic
    : (Object.prototype.hasOwnProperty.call(BTC_TOPIC_OWNERS, topic) ? BTC_TOPIC_OWNERS[topic] : null);
}

/** Exact exception lookup; a scene key never determines course ownership. */
export function isExcludedSceneKey(ck) {
  return typeof ck === 'string' && EXCLUDED_SCENES.has(ck);
}

/** Approved authoritative owner AND an exact, non-excluded canonical scene key. */
export function isApprovedScene(ck, topic) {
  const owner = courseIdForTopic(topic);
  if (typeof ck !== 'string' || !ck || owner === null || isExcludedSceneKey(ck)) return false;
  if (owner === BTC_INFRASTRUCTURE_COURSE_ID || INFRASTRUCTURE_TOPIC_BY_CK.has(ck)) {
    return INFRASTRUCTURE_TOPIC_BY_CK.get(ck) === topic;
  }
  return true;
}

/** The immutable manifest. Deep-frozen: sections, courses and locales all resist mutation. */
export const BTC_CONTENT_MANIFEST = deepFreeze({
  manifestId: MANIFEST_ID,
  version: VERSION,
  siteProfile: SITE_PROFILE,
  siteId: SITE_ID,
  accessPolicy: ACCESS_POLICY,
  topicOwners: BTC_TOPIC_OWNERS,
  chapteredCourses: [BTC_INFRASTRUCTURE_COURSE_ID],
  excludedSceneKeys: BTC_EXCLUDED_SCENE_KEYS,
  sceneOverrides: BTC_SCENE_OVERRIDE_PAIRS,
  mapOverrides: BTC_MAP_OVERRIDES,
  interfaceLocales: INTERFACE_LOCALES.slice(),
  // The requested/interface vocabulary is separate from per-course availability.
  // Coverage, licensing and attribution evidence are explicitly still pending.
  localeCoverage: {
    status: 'pending',
    ownedBy: '95D',
    // No course is asserted here to be fully translated or rights-cleared.
    perCourseEvidence: null,
  },
  sections: SECTIONS.map((section) => ({
    id: section.id,
    label: section.label,
    courses: section.courses.map((course) => ({ id: course.id })),
  })),
});

// Internal lookup structures. They are never exported and never returned, so no
// caller can reach a mutable Set or Map through this module.
const APPROVED_SECTIONS = new Set(SECTIONS.map((section) => section.id));
const APPROVED_COURSES = new Set(courseOwner.keys());

/** Ordered approved course ids, frozen. */
export const APPROVED_COURSE_IDS = deepFreeze([...courseOwner.keys()]);
/** Ordered approved section ids, frozen. */
export const APPROVED_SECTION_IDS = deepFreeze(SECTIONS.map((section) => section.id));

/**
 * Exact-membership predicate for a course id.
 *
 * Takes an id and nothing else. There is no overload that accepts a request, a
 * Directus record or an options bag, so no caller can widen membership by handing
 * this function a payload. A non-string, an object, an inherited property name and
 * anything not listed above all answer false.
 */
export function isApprovedCourseId(courseId) {
  if (typeof courseId !== 'string') return false;
  return APPROVED_COURSES.has(courseId);
}

/** Exact-membership predicate for a section id, with the same rules. */
export function isApprovedSectionId(sectionId) {
  if (typeof sectionId !== 'string') return false;
  return APPROVED_SECTIONS.has(sectionId);
}

/** The section owning an approved course, or null. Never throws on hostile input. */
export function sectionForCourseId(courseId) {
  if (typeof courseId !== 'string' || !APPROVED_COURSES.has(courseId)) return null;
  return courseOwner.get(courseId);
}

// The serializable public view. Built once, deep-frozen and returned by reference:
// deterministic across calls, JSON-safe, and containing only plain objects, arrays,
// strings, numbers and null — never a Set, a Map or a class instance.
const PUBLIC_VIEW = deepFreeze(JSON.parse(JSON.stringify(BTC_CONTENT_MANIFEST)));

/** A safe, deterministic, JSON-serializable view of the manifest. */
export function publicManifestView() {
  return PUBLIC_VIEW;
}
