import type { AuditMeta, Region, University } from './types'

export function normalizeUniversityAliasKey(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .trim()
}

/**
 * Verified aliases, spelling variants, missing-English-name mappings, and
 * affiliated colleges/campuses that map directly to existing active entries
 * in `content/data/universities.json`.
 */
export const UNIVERSITY_ALIAS_TO_ID: Readonly<Record<string, string>> = {
  // Missing name.en on MOE entries in universities.json (name.zh exists)
  capitalmedicaluniversity: 'uni-moe-4111010025',
  capitaluniversityofphysicaleducationandsports: 'uni-moe-4111010029',
  capitalinstituteofphysicaleducation: 'uni-moe-4111010029',
  beijingunionuniversity: 'uni-moe-4111011417',
  beijingunionuniversitytheinstituteoftourism: 'uni-moe-4111011417',
  shanghaiuniversityofmedicineandhealthsciences: 'uni-moe-4131010262',

  // Punctuation / ampersand / article variants
  zhejiangagricultureandforestryuniversity: 'uni-zhejiang-af-university',
  zhejianguniversityoffinanceeconomics: 'uni-zhejiang-university-of-finance-and-economics',
  hongkonguniversityofscienceandtechnologyguangzhou: 'uni-hkust-guangzhou',
  shanxiuniversityoftraditionalchinesemedicine: 'uni-shanxi-university-of-chinese-medicine',

  // Verified campus / sub-college / alternate-romanization mappings
  chinauniversityofpetroleumhuadong: 'uni-china-university-of-petroleum-east-china',
  harbininstituteoftechnologyshenzhencampus: 'uni-harbin-institute-of-technology',
  thesinobritishcollegeusst: 'uni-university-of-shanghai-for-science-and-technology',
  thesinobritishcollegeuniversityofshanghaiforscienceandtechnology: 'uni-university-of-shanghai-for-science-and-technology',
  shanghaiadvancedinstituteoffinance: 'uni-shanghai-jiao-tong-university',
  beijingforeignstudiesuniversityinternationalbusinessschool: 'uni-beijing-foreign-studies-university',
  lawschoolofbeijingforeignstudiesuniversity: 'uni-beijing-foreign-studies-university',
  northeasternuniversityatqinhuangdao: 'uni-northeastern-university-china',
  shandonguniversityweihai: 'uni-shandong-university',
  chinauniversityofgeosciences: 'uni-china-university-of-geosciences-wuhan',
}

const EXTERNAL_AUDIT: AuditMeta = {
  sourceIds: ['external-collected-directory'],
  verifiedAt: '2026-12-14',
  reviewAfter: '2026-12-14',
  status: 'verified',
}

function externalUniversity(
  slug: string,
  en: string,
  zh: string,
  cityId: string,
  region: Region | null,
  officialUrl: string,
): University {
  return {
    ...EXTERNAL_AUDIT,
    id: `ext-${slug}`,
    slug,
    name: { en, zh },
    cityId,
    region,
    officialUrl,
    admissionsUrl: null,
    summary: null,
    featured: false,
  }
}

/**
 * Verified MOE-accredited institutions present in third-party collected feeds
 * that are not yet modeled as full official entities in `content/data/universities.json`.
 * Kept separate from `content/data/universities.json` so `validate:directory`
 * and official entity counts remain unaffected. Every `cityId` exists in
 * `content/data/cities.json` (using same-province capital when the prefecture
 * city is not yet in `cities.json`).
 */
export const EXTERNAL_COLLECTED_UNIVERSITIES: readonly University[] = [
  externalUniversity('shenyang-university-of-technology', 'Shenyang University of Technology', '沈阳工业大学', 'city-shenyang', 'northeast', 'https://www.sut.edu.cn'),
  externalUniversity('shandong-university-of-science-and-technology', 'Shandong University of Science and Technology', '山东科技大学', 'city-qingdao', 'east', 'https://www.sdust.edu.cn'),
  externalUniversity('yanshan-university', 'Yanshan University', '燕山大学', 'city-shijiazhuang', 'north', 'https://www.ysu.edu.cn'),
  externalUniversity('bohai-university', 'Bohai University', '渤海大学', 'city-shenyang', 'northeast', 'https://www.bhu.edu.cn'),
  externalUniversity('anhui-normal-university', 'Anhui Normal University', '安徽师范大学', 'city-hefei', 'east', 'https://www.ahnu.edu.cn'),
  externalUniversity('tianjin-university-of-technology', 'Tianjin University of Technology', '天津理工大学', 'city-tianjin', 'north', 'https://www.tjut.edu.cn'),
  externalUniversity('shandong-university-of-technology', 'Shandong University of Technology', '山东理工大学', 'city-jinan', 'east', 'https://www.sdut.edu.cn'),
  externalUniversity('nanchang-hangkong-university', 'Nanchang Hangkong University', '南昌航空大学', 'city-nanchang', 'east', 'https://www.nchu.edu.cn'),
  externalUniversity('qingdao-binhai-university', 'Qingdao Binhai University', '青岛滨海学院', 'city-qingdao', 'east', 'https://www.qdbhu.edu.cn'),
  externalUniversity('tianjin-university-of-science-and-technology', 'Tianjin University of Science and Technology', '天津科技大学', 'city-tianjin', 'north', 'https://www.tust.edu.cn'),
  externalUniversity('southwest-minzu-university', 'Southwest Minzu University', '西南民族大学', 'city-chengdu', 'southwest', 'https://www.swun.edu.cn'),
  externalUniversity('ludong-university', 'Ludong University', '鲁东大学', 'city-yantai', 'east', 'https://www.ldu.edu.cn'),
  externalUniversity('qingdao-technological-university', 'Qingdao University of Technology', '青岛理工大学', 'city-qingdao', 'east', 'https://www.qut.edu.cn'),
  externalUniversity('jinzhou-medical-university', 'Jinzhou Medical University', '锦州医科大学', 'city-shenyang', 'northeast', 'https://www.jzmu.edu.cn'),
  externalUniversity('chongqing-jiaotong-university', 'Chongqing Jiaotong University', '重庆交通大学', 'city-chongqing', 'southwest', 'https://www.cqjtu.edu.cn'),
  externalUniversity('shenyang-university', 'Shenyang University', '沈阳大学', 'city-shenyang', 'northeast', 'https://www.syu.edu.cn'),
  externalUniversity('liaoning-petrochemical-university', 'Liaoning Petrochemical University', '辽宁石油化工大学', 'city-shenyang', 'northeast', 'https://www.lnpu.edu.cn'),
  externalUniversity('changchun-university-of-technology', 'Changchun University of Technology', '长春工业大学', 'city-changchun', 'northeast', 'https://www.ccut.edu.cn'),
  externalUniversity('qilu-university-of-technology', 'Qilu University of Technology', '齐鲁工业大学', 'city-jinan', 'east', 'https://www.qlu.edu.cn'),
  externalUniversity('shaanxi-university-of-science-and-technology', 'Shaanxi University of Science and Technology', '陕西科技大学', 'city-xian', 'northwest', 'https://www.sust.edu.cn'),
  externalUniversity('jiangxi-university-of-science-and-technology', 'Jiangxi University of Science and Technology', '江西理工大学', 'city-nanchang', 'east', 'https://www.jxust.edu.cn'),
  externalUniversity('xian-shiyou-university', "Xi'an Shiyou University", '西安石油大学', 'city-xian', 'northwest', 'https://www.xsyu.edu.cn'),
  externalUniversity('north-china-university-of-science-and-technology', 'North China University of Science and Technology', '华北理工大学', 'city-shijiazhuang', 'north', 'https://www.ncst.edu.cn'),
  externalUniversity('hebei-university-of-science-and-technology', 'Hebei University of Science and Technology', '河北科技大学', 'city-shijiazhuang', 'north', 'https://www.hebust.edu.cn'),
  externalUniversity('shijiazhuang-tiedao-university', 'Shijiazhuang Tiedao University', '石家庄铁道大学', 'city-shijiazhuang', 'north', 'https://www.stdu.edu.cn'),
  externalUniversity('chengdu-university', 'Chengdu University', '成都大学', 'city-chengdu', 'southwest', 'https://www.cdu.edu.cn'),
  externalUniversity('hunan-university-of-chinese-medicine', 'Hunan University of Chinese Medicine', '湖南中医药大学', 'city-changsha', 'central', 'https://www.hnucm.edu.cn'),
  externalUniversity('shandong-first-medical-university', 'Shandong First Medical University', '山东第一医科大学', 'city-jinan', 'east', 'https://www.sdfmu.edu.cn'),
  externalUniversity('hubei-normal-university', 'Hubei Normal University', '湖北师范大学', 'city-wuhan', 'central', 'https://www.hbnu.edu.cn'),
  externalUniversity('liaoning-technical-university', 'Liaoning Technical University', '辽宁工程技术大学', 'city-shenyang', 'northeast', 'https://www.lntu.edu.cn'),
  externalUniversity('harbin-university-of-science-and-technology', 'Harbin University of Science and Technology', '哈尔滨理工大学', 'city-harbin', 'northeast', 'https://www.hrbust.edu.cn'),
  externalUniversity('shenyang-university-of-chemical-technology', 'Shenyang University of Chemical Technology', '沈阳化工大学', 'city-shenyang', 'northeast', 'https://www.syuct.edu.cn'),
  externalUniversity('changchun-university-of-chinese-medicine', 'Changchun University of Chinese Medicine', '长春中医药大学', 'city-changchun', 'northeast', 'https://www.ccucm.edu.cn'),
  externalUniversity('weifang-university', 'Weifang University', '潍坊学院', 'city-jinan', 'east', 'https://www.wfu.edu.cn'),
  externalUniversity('zhongyuan-university-of-technology', 'Zhongyuan University of Technology', '中原工学院', 'city-zhengzhou', 'central', 'https://www.zut.edu.cn'),
  externalUniversity('qingdao-city-university', 'Qingdao City University', '青岛城市学院', 'city-qingdao', 'east', 'https://www.qdc.edu.cn'),
  externalUniversity('liaoning-university-of-technology', 'Liaoning University of Technology', '辽宁工业大学', 'city-shenyang', 'northeast', 'https://www.lnut.edu.cn'),
  externalUniversity('beijing-university-of-civil-engineering-and-architecture', 'Beijing University of Civil Engineering and Architecture', '北京建筑大学', 'city-beijing', 'north', 'https://www.bucea.edu.cn'),
  externalUniversity('east-china-jiaotong-university', 'East China Jiaotong University', '华东交通大学', 'city-nanchang', 'east', 'https://www.ecjtu.edu.cn'),
  externalUniversity('shenyang-medical-college', 'Shenyang Medical College', '沈阳医学院', 'city-shenyang', 'northeast', 'https://www.symc.edu.cn'),
  externalUniversity('binzhou-medical-university', 'Binzhou Medical University', '滨州医学院', 'city-yantai', 'east', 'https://www.bzmc.edu.cn'),
  externalUniversity('yunnan-minzu-university', 'Yunnan Minzu University', '云南民族大学', 'city-kunming', 'southwest', 'https://www.ymu.edu.cn'),
  externalUniversity('changsha-medical-university', 'Changsha Medical University', '长沙医学院', 'city-changsha', 'central', 'https://www.csmu.edu.cn'),
  externalUniversity('liaoning-university-of-traditional-chinese-medicine', 'Liaoning University of Traditional Chinese Medicine', '辽宁中医药大学', 'city-shenyang', 'northeast', 'https://www.lnutcm.edu.cn'),
  externalUniversity('qingdao-agricultural-university', 'Qingdao Agricultural University', '青岛农业大学', 'city-qingdao', 'east', 'https://www.qau.edu.cn'),
  externalUniversity('xian-international-university', "Xi'an International University", '西安外事学院', 'city-xian', 'northwest', 'https://www.xaiu.edu.cn'),
  externalUniversity('shandong-jiaotong-university', 'Shandong Jiaotong University', '山东交通学院', 'city-jinan', 'east', 'https://www.sdjtu.edu.cn'),
  externalUniversity('china-three-gorges-university', 'China Three Gorges University', '三峡大学', 'city-wuhan', 'central', 'https://www.ctgu.edu.cn'),
  externalUniversity('hebei-finance-university', 'Hebei Finance University', '河北金融学院', 'city-baoding', 'north', 'https://www.hbfu.edu.cn'),
  externalUniversity('liaocheng-university', 'Liaocheng University', '聊城大学', 'city-jinan', 'east', 'https://www.lcu.edu.cn'),
  externalUniversity('xian-university-of-posts-and-telecommunications', "Xi'an University of Posts and Telecommunications", '西安邮电大学', 'city-xian', 'northwest', 'https://www.xupt.edu.cn'),
  externalUniversity('chifeng-university', 'Chifeng University', '赤峰学院', 'city-hohhot', 'north', 'https://www.cfxy.cn'),
  externalUniversity('xuzhou-university-of-technology', 'Xuzhou University of Technology', '徐州工程学院', 'city-xuzhou', 'east', 'https://www.xzit.edu.cn'),
  externalUniversity('jingdezhen-ceramic-university', 'Jingdezhen Ceramic University', '景德镇陶瓷大学', 'city-nanchang', 'east', 'https://www.jcu.edu.cn'),
  externalUniversity('hubei-university-of-automotive-technology', 'Hubei University of Automotive Technology', '湖北汽车工业学院', 'city-wuhan', 'central', 'https://www.huat.edu.cn'),
  externalUniversity('wuchang-university-of-technology', 'Wuchang University of Technology', '武昌工学院', 'city-wuhan', 'central', 'https://www.wut.edu.cn'),
  externalUniversity('guangdong-technion-israel-institute-of-technology', 'Guangdong Technion - Israel Institute of Technology', '广东以色列理工学院', 'city-shantou', 'south', 'https://www.gtiit.edu.cn'),
  externalUniversity('taizhou-university', 'Taizhou University', '台州学院', 'city-hangzhou', 'east', 'https://www.tzc.edu.cn'),
  externalUniversity('nanjing-xiaozhuang-university', 'Nanjing Xiaozhuang University', '南京晓庄学院', 'city-nanjing', 'east', 'https://www.njxzc.edu.cn'),
  externalUniversity('wuhan-sports-university', 'Wuhan Sports University', '武汉体育学院', 'city-wuhan', 'central', 'https://www.whsu.edu.cn'),
  externalUniversity('zhengzhou-university-of-light-industry', 'Zhengzhou University of Light Industry', '郑州轻工业大学', 'city-zhengzhou', 'central', 'https://www.zzuli.edu.cn'),
  externalUniversity('nanjing-vocational-university-of-industry-technology', 'Nanjing Vocational University of Industry Technology', '南京工业职业技术大学', 'city-nanjing', 'east', 'https://www.niit.edu.cn'),
  externalUniversity('jiaozuo-university', 'Jiaozuo University', '焦作大学', 'city-zhengzhou', 'central', 'https://www.jzu.edu.cn'),
  externalUniversity('henan-university-of-economics-and-law', 'Henan University of Economics and Law', '河南财经政法大学', 'city-zhengzhou', 'central', 'https://www.huel.edu.cn'),
  externalUniversity('shenyang-jianzhu-university', 'Shenyang Jianzhu University', '沈阳建筑大学', 'city-shenyang', 'northeast', 'https://www.sjzu.edu.cn'),
  externalUniversity('china-womens-university', "China Women's University", '中华女子学院', 'city-beijing', 'north', 'https://www.cwu.edu.cn'),
  externalUniversity('shenyang-urban-construction-university', 'Shenyang Urban Construction University', '沈阳城市建设学院', 'city-shenyang', 'northeast', 'https://www.syucu.edu.cn'),
  externalUniversity('shenyang-ligong-university', 'Shenyang Ligong University', '沈阳理工大学', 'city-shenyang', 'northeast', 'https://www.sylu.edu.cn'),
  externalUniversity('sias-university', 'Sias University', '郑州西亚斯学院', 'city-zhengzhou', 'central', 'https://www.sias.edu.cn'),
  externalUniversity('dalian-polytechnic-university', 'Dalian Polytechnic University', '大连工业大学', 'city-dalian', 'northeast', 'https://www.depu.edu.cn'),
  externalUniversity('civil-aviation-university-of-china', 'Civil Aviation University of China', '中国民航大学', 'city-tianjin', 'north', 'https://www.cauc.edu.cn'),
  externalUniversity('xian-conservatory-of-music', "Xi'an Conservatory of Music", '西安音乐学院', 'city-xian', 'northwest', 'https://www.xacom.edu.cn'),
  externalUniversity('dalian-jiaotong-university', 'Dalian Jiaotong University', '大连交通大学', 'city-dalian', 'northeast', 'https://www.djtu.edu.cn'),
  externalUniversity('hunan-agricultural-university', 'Hunan Agricultural University', '湖南农业大学', 'city-changsha', 'central', 'https://www.hunau.edu.cn'),
  externalUniversity('hebei-academy-of-fine-arts', 'Hebei Academy of Fine Arts', '河北美术学院', 'city-shijiazhuang', 'north', 'https://www.hbafa.com'),
  externalUniversity('chongqing-university-of-education', 'Chongqing University of Education', '重庆第二师范学院', 'city-chongqing', 'southwest', 'https://www.cque.edu.cn'),
  externalUniversity('liaoning-communication-university', 'Liaoning Communication University', '辽宁传媒学院', 'city-shenyang', 'northeast', 'https://www.lncu.cn'),
  externalUniversity('shenyang-city-university', 'Shenyang City University', '沈阳城市学院', 'city-shenyang', 'northeast', 'https://www.sycu.edu.cn'),
  externalUniversity('henan-polytechnic-university', 'Henan Polytechnic University', '河南理工大学', 'city-zhengzhou', 'central', 'https://www.hpu.edu.cn'),
  externalUniversity('jiangxi-university-of-chinese-medicine', 'Jiangxi University of Chinese Medicine', '江西中医药大学', 'city-nanchang', 'east', 'https://www.jxutcm.edu.cn'),
  externalUniversity('beihua-university', 'Beihua University', '北华大学', 'city-jilin', 'northeast', 'https://www.beihua.edu.cn'),
  externalUniversity('beijing-film-academy', 'Beijing Film Academy', '北京电影学院', 'city-beijing', 'north', 'https://www.bfa.edu.cn'),
  externalUniversity('jinggangshan-university', 'Jinggangshan University', '井冈山大学', 'city-nanchang', 'east', 'https://www.jgsu.edu.cn'),
  externalUniversity('shenyang-agricultural-university', 'Shenyang Agricultural University', '沈阳农业大学', 'city-shenyang', 'northeast', 'https://www.syau.edu.cn'),
  externalUniversity('huzhou-university', 'Huzhou University', '湖州师范学院', 'city-hangzhou', 'east', 'https://www.zjhu.edu.cn'),
  externalUniversity('shandong-university-of-aeronautics', 'Shandong University of Aeronautics', '山东航空学院', 'city-jinan', 'east', 'https://www.sdua.edu.cn'),
  externalUniversity('henan-university-of-chinese-medicine', 'Henan University of Chinese Medicine', '河南中医药大学', 'city-zhengzhou', 'central', 'https://www.hactcm.edu.cn'),
  externalUniversity('shandong-second-medical-university', 'Shandong Second Medical University', '山东第二医科大学', 'city-jinan', 'east', 'https://www.sdsmu.edu.cn'),
  externalUniversity('hebei-north-university', 'Hebei North University', '河北北方学院', 'city-shijiazhuang', 'north', 'https://www.hebeinu.edu.cn'),
  externalUniversity('jiangsu-ocean-university', 'Jiangsu Ocean University', '江苏海洋大学', 'city-nanjing', 'east', 'https://www.jou.edu.cn'),
  externalUniversity('zaozhuang-university', 'Zaozhuang University', '枣庄学院', 'city-jinan', 'east', 'https://www.uzz.edu.cn'),
  externalUniversity('beijing-information-science-and-technology-university', 'Beijing Information Science and Technology University', '北京信息科技大学', 'city-beijing', 'north', 'https://www.bistu.edu.cn'),
  externalUniversity('shanxi-normal-university', 'Shanxi Normal University', '山西师范大学', 'city-taiyuan', 'north', 'https://www.sxnu.edu.cn'),
  externalUniversity('dezhou-university', 'Dezhou University', '德州学院', 'city-jinan', 'east', 'https://www.dzu.edu.cn'),
  externalUniversity('leshan-normal-university', 'Leshan Normal University', '乐山师范学院', 'city-chengdu', 'southwest', 'https://www.lsnu.edu.cn'),
  externalUniversity('university-of-international-relations', 'University of International Relations', '国际关系学院', 'city-beijing', 'north', 'https://www.uir.cn'),
  externalUniversity('qiqihar-medical-university', 'Qiqihar Medical University', '齐齐哈尔医学院', 'city-harbin', 'northeast', 'https://www.qmu.edu.cn'),
  externalUniversity('inner-mongolia-medical-university', 'Inner Mongolia Medical University', '内蒙古医科大学', 'city-hohhot', 'north', 'https://www.immc.edu.cn'),
  externalUniversity('the-university-of-hong-kong', 'The University of Hong Kong', '香港大学', 'city-hong-kong', null, 'https://www.hku.hk'),
  externalUniversity('jilin-jianzhu-university', 'Jilin Jianzhu University', '吉林建筑大学', 'city-changchun', 'northeast', 'https://www.jlju.edu.cn'),
  externalUniversity('jiangsu-university-of-technology', 'Jiangsu University of Technology', '江苏理工学院', 'city-nanjing', 'east', 'https://www.jsut.edu.cn'),
  externalUniversity('xian-university-of-finance-and-economics', "Xi'an University of Finance and Economics", '西安财经大学', 'city-xian', 'northwest', 'https://www.xaufe.edu.cn'),
  externalUniversity('zhejiang-international-studies-university', 'Zhejiang International Studies University', '浙江外国语学院', 'city-hangzhou', 'east', 'https://www.zisu.edu.cn'),
  externalUniversity('guangzhou-maritime-university', 'Guangzhou Maritime University', '广州航海学院', 'city-guangzhou', 'south', 'https://www.gzmtu.edu.cn'),
  externalUniversity('jiujiang-university', 'Jiujiang University', '九江学院', 'city-nanchang', 'east', 'https://www.jju.edu.cn'),
  externalUniversity('gannan-medical-university', 'Gannan Medical University', '赣南医科大学', 'city-nanchang', 'east', 'https://www.gmu.cn'),
  externalUniversity('north-sichuan-medical-college', 'North Sichuan Medical College', '川北医学院', 'city-chengdu', 'southwest', 'https://www.nsmc.edu.cn'),
  externalUniversity('jiamusi-university', 'Jiamusi University', '佳木斯大学', 'city-harbin', 'northeast', 'https://www.jmsu.edu.cn'),
  externalUniversity('university-of-south-china', 'University of South China', '南华大学', 'city-changsha', 'central', 'https://www.usc.edu.cn'),
  externalUniversity('hubei-university-of-medicine', 'Hubei University of Medicine', '湖北医药学院', 'city-wuhan', 'central', 'https://www.hbmu.edu.cn'),
  externalUniversity('dali-university', 'Dali University', '大理大学', 'city-kunming', 'southwest', 'https://www.dali.edu.cn'),
  externalUniversity('taishan-university', 'Taishan University', '泰山学院', 'city-jinan', 'east', 'https://www.tsu.edu.cn'),
  externalUniversity('hunan-university-of-humanities-science-and-technology', 'Hunan University of Humanities, Science and Technology', '湖南人文科技学院', 'city-changsha', 'central', 'https://www.huhst.edu.cn'),
  externalUniversity('fuzhou-university-of-international-studies-and-trade', 'Fuzhou University of International Studies and Trade', '福州外语外贸学院', 'city-fuzhou', 'east', 'https://www.fzfu.edu.cn'),
  externalUniversity('lanzhou-university-of-technology', 'Lanzhou University of Technology', '兰州理工大学', 'city-lanzhou', 'northwest', 'https://www.lut.edu.cn'),
  externalUniversity('university-of-science-and-technology-liaoning', 'University of Science and Technology Liaoning', '辽宁科技大学', 'city-shenyang', 'northeast', 'https://www.ustl.edu.cn'),
  externalUniversity('guangdong-university-of-finance', 'Guangdong University of Finance', '广东金融学院', 'city-guangzhou', 'south', 'https://www.gduf.edu.cn'),
  externalUniversity('foshan-university', 'Foshan University', '佛山大学', 'city-guangzhou', 'south', 'https://www.fosu.edu.cn'),
  externalUniversity('beijing-polytechnic', 'Beijing Polytechnic', '北京电子科技职业学院', 'city-beijing', 'north', 'https://www.bpi.edu.cn'),
  externalUniversity('beijing-chinese-language-and-culture-college', 'Beijing Chinese Language and Culture College', '北京华文学院', 'city-beijing', 'north', 'https://www.blcc.edu.cn'),
  externalUniversity('shanghai-publishing-and-printing-college', 'Shanghai Publishing and Printing College', '上海出版印刷高等专科学校', 'city-shanghai', 'east', 'https://www.sppc.edu.cn'),
  externalUniversity('beijing-institute-of-economics-and-management', 'Beijing Institute of Economics and Management', '北京经济管理职业学院', 'city-beijing', 'north', 'https://www.biem.edu.cn'),
  externalUniversity('chengdu-aeronautic-polytechnic-university', 'Chengdu Aeronautic Polytechnic University', '成都航空职业技术学院', 'city-chengdu', 'southwest', 'https://www.cap.edu.cn'),
  externalUniversity('beijing-information-technology-college', 'Beijing Information Technology College', '北京信息职业技术学院', 'city-beijing', 'north', 'https://www.bitc.edu.cn'),
  externalUniversity('guangxi-international-business-vocational-college', 'Guangxi International Business Vocational College', '广西国际商务职业技术学院', 'city-nanning', 'south', 'https://www.gxibvc.net'),
  externalUniversity('yantai-vocational-college', 'Yantai Vocational College', '烟台职业学院', 'city-yantai', 'east', 'https://www.ytvc.edu.cn'),
  externalUniversity('guizhou-communications-polytechnic-university', 'Guizhou Communications Polytechnic University', '贵州交通职业大学', 'city-guiyang', 'southwest', 'https://www.gzjtzy.net'),
  externalUniversity('guangzhou-city-university-of-technology', 'Guangzhou City University of Technology', '广州城市理工学院', 'city-guangzhou', 'south', 'https://www.gcu.edu.cn'),
  externalUniversity('guangzhou-college-of-commerce', 'Guangzhou College of Commerce', '广州商学院', 'city-guangzhou', 'south', 'https://www.gcc.edu.cn'),
  externalUniversity('shandong-vocational-university-of-science-and-technology', 'Shandong Vocational University of Science and Technology', '山东科技职业学院', 'city-jinan', 'east', 'https://www.sdkjvc.cn'),
  externalUniversity('shandong-vocational-and-technical-university-of-international-studies', 'Shandong Vocational and Technical University of International Studies', '山东外国语职业技术大学', 'city-jinan', 'east', 'https://www.swy.edu.cn'),
]

/**
 * Aliases, typos, former names, and affiliated colleges mapping to
 * `EXTERNAL_COLLECTED_UNIVERSITIES` entries.
 */
export const EXTERNAL_UNIVERSITY_ALIAS_TO_ID: Readonly<Record<string, string>> = {
  anhuinormaluniversity: 'ext-anhui-normal-university',
  shandonguniversityofsciencetechnology: 'ext-shandong-university-of-science-and-technology',
  qingdaotechnologicaluniversity: 'ext-qingdao-technological-university',
  southwestuniversityfornationalities: 'ext-southwest-minzu-university',
  shenyangunversity: 'ext-shenyang-university',
  shandongpolytechnicuniversity: 'ext-qilu-university-of-technology',
  collegeofchineseaseanartschengduuniversity: 'ext-chengdu-university',
  shandongfirstmedicaluniversityshandongacademyofmedicalsciences: 'ext-shandong-first-medical-university',
  shenyangmedicaluniversity: 'ext-shenyang-medical-college',
  qingdaoagricultureuniversity: 'ext-qingdao-agricultural-university',
  israelinstituteoftechnology: 'ext-guangdong-technion-israel-institute-of-technology',
  jiangxiuniversityoftraditionalchinesemedicine: 'ext-jiangxi-university-of-chinese-medicine',
  binzhouuniversity: 'ext-shandong-university-of-aeronautics',
  henanuniversityoftraditionalchinesemedicine: 'ext-henan-university-of-chinese-medicine',
  beijinginformationofscienceandtechnologyuniversity: 'ext-beijing-information-science-and-technology-university',
  beijinginstituteofeconomicmanagement: 'ext-beijing-institute-of-economics-and-management',
}

const EXTERNAL_BY_ID = new Map(EXTERNAL_COLLECTED_UNIVERSITIES.map((u) => [u.id, u]))
const EXTERNAL_BY_KEY = new Map<string, University>()
for (const u of EXTERNAL_COLLECTED_UNIVERSITIES) {
  if (u.name.en) EXTERNAL_BY_KEY.set(normalizeUniversityAliasKey(u.name.en), u)
  if (u.name.zh) EXTERNAL_BY_KEY.set(normalizeUniversityAliasKey(u.name.zh), u)
}

export type CollectedUniversityResolver = {
  resolve: (schoolName: string) => University | undefined
  officialAndExternalUniversities: University[]
}

/**
 * Builds an invocation-local resolver for collected program `schoolName`s:
 * 1. Exact compact key match against official `universities`
 * 2. Verified `UNIVERSITY_ALIAS_TO_ID` lookup into official `universities`
 * 3. `EXTERNAL_COLLECTED_UNIVERSITIES` exact key or `EXTERNAL_UNIVERSITY_ALIAS_TO_ID` lookup
 */
export function buildCollectedUniversityResolver(
  officialUniversities: readonly University[],
): CollectedUniversityResolver {
  const officialByKey = new Map<string, University | null>()
  const officialById = new Map<string, University>()
  for (const university of officialUniversities) {
    officialById.set(university.id, university)
    for (const name of [university.name.en, university.name.zh]) {
      if (!name) continue
      const key = normalizeUniversityAliasKey(name)
      if (!key) continue
      if (!officialByKey.has(key)) officialByKey.set(key, university)
      else if (officialByKey.get(key)?.id !== university.id) officialByKey.set(key, null)
    }
  }

  const resolve = (schoolName: string): University | undefined => {
    const key = normalizeUniversityAliasKey(schoolName)
    if (!key) return undefined

    const direct = officialByKey.get(key)
    if (direct !== undefined) return direct ?? undefined

    const aliasId = UNIVERSITY_ALIAS_TO_ID[key]
    if (aliasId) return officialById.get(aliasId)

    const externalDirect = EXTERNAL_BY_KEY.get(key)
    if (externalDirect) return externalDirect

    const externalAliasId = EXTERNAL_UNIVERSITY_ALIAS_TO_ID[key]
    if (externalAliasId) return EXTERNAL_BY_ID.get(externalAliasId)

    return undefined
  }

  const seenIds = new Set(officialUniversities.map((u) => u.id))
  const seenKeys = new Set(officialByKey.keys())
  const officialAndExternalUniversities = [
    ...officialUniversities,
    ...EXTERNAL_COLLECTED_UNIVERSITIES.filter((ext) => {
      if (seenIds.has(ext.id)) return false
      const enKey = ext.name.en ? normalizeUniversityAliasKey(ext.name.en) : ''
      if (enKey && seenKeys.has(enKey)) return false
      return true
    }),
  ]

  return { resolve, officialAndExternalUniversities }
}

export function resolveCollectedUniversity(
  schoolName: string,
  officialUniversities: readonly University[],
): University | undefined {
  return buildCollectedUniversityResolver(officialUniversities).resolve(schoolName)
}
