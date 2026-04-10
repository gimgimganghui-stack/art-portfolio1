import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ko' | 'ja' | 'zh' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home', 'nav.gallery': 'Gallery', 'nav.about': 'About', 'nav.journal': 'Journal', 'nav.support': 'Support', 'nav.contact': 'Contact',
    'home.hero.title': 'NOAH KIMKANGHEE', 'home.hero.sub': 'Seoul South Korea / 2026', 'home.archive.title': 'Portfolio / Archive',
    'home.bio.desc': 'I am Noah Kim, a 2008-born creative bridging the gap between artistic expression and technological function.',
    'home.bio.cta': 'READ FULL BIO →', 'about.title': 'About Kimkanghee (Noah)', 'about.edu': 'Graduated from Yongsan High School',
    'about.interests': 'Core Interests', 'about.interests.ux': 'Interactive UX/UI', 'about.interests.code': 'Creative Coding', 'about.interests.human': 'Human-Centered Tech',
    'about.tools': 'Tools & Stack', 'about.goals': 'Future Vision', 'support.title': 'Support the Vision', 'support.desc': 'Your support helps me continue pushing the boundaries of design and technology.',
    'support.tier1.name': 'Coffee Support', 'support.tier1.desc': 'A small gesture to keep the creative energy flowing.',
    'support.tier2.name': 'Creative Tools', 'support.tier2.desc': 'Contribute to software subscriptions and art materials.',
    'support.tier3.name': 'Project Patron', 'support.tier3.desc': 'Become a major sponsor for my next big project.',
    'support.select': 'SELECT', 'support.copy': 'COPY ACCOUNT NUMBER', 'support.copied': 'COPIED!', 
    'support.modal.transfer': 'Transfer Details', 'support.thanks': 'Thank you for supporting my creative journey.',
    'support.other': 'Other ways to support: Share my work on Instagram or reach out for collaboration.',
    'contact.title': 'Get in Touch', 'contact.desc': 'Feel free to reach out for collaborations or just a friendly hello.'
  },
  ko: {
    'nav.home': '홈', 'nav.gallery': '갤러리', 'nav.about': '소개', 'nav.journal': '저널', 'nav.support': '후원', 'nav.contact': '연락처',
    'home.hero.title': '김강희 (NOAH)', 'home.hero.sub': '대한민국 서울 / 2026', 'home.archive.title': '포트폴리오 / 아카이브',
    'home.bio.desc': '2008년생 크리에이티브로서 예술적 표현과 기술적 기능 사이의 가교 역할을 하고 있습니다.',
    'home.bio.cta': '프로필 더보기 →', 'about.title': '김강희(Noah) 소개', 'about.edu': '용산고등학교 졸업',
    'about.interests': '주요 관심 분야', 'about.interests.ux': '인터랙티브 UX/UI', 'about.interests.code': '크리에이티브 코딩', 'about.interests.human': '인간 중심 기술',
    'about.tools': '사용 도구 및 기술', 'about.goals': '미래 비전', 'support.title': '비전을 응원해주세요', 'support.desc': '여러분의 후원은 제가 디자인과 기술의 경계를 넓혀가는 데 큰 힘이 됩니다.',
    'support.tier1.name': '커피 후원', 'support.tier1.desc': '창작 활동을 위한 가벼운 응원의 마음입니다.',
    'support.tier2.name': '창작 도구 지원', 'support.tier2.desc': '소프트웨어 구독 및 미술 재료 구매에 큰 도움이 됩니다.',
    'support.tier3.name': '프로젝트 파트너', 'support.tier3.desc': '다음 대규모 프로젝트를 위한 주요 후원자가 되어주세요.',
    'support.select': '선택하기', 'support.copy': '계좌번호 복사', 'support.copied': '복사 완료!', 
    'support.modal.transfer': '송금 정보', 'support.thanks': '창작 여정을 지원해주셔서 감사합니다.',
    'support.other': '기타 후원 방법: 인스타그램 공유 또는 협업 제안도 큰 힘이 됩니다.',
    'contact.title': '문의하기', 'contact.desc': '협업 제안이나 인사는 언제든 환영합니다.'
  },
  ja: {
    'nav.home': 'ホーム', 'nav.gallery': 'ギャラリー', 'nav.about': '紹介', 'nav.journal': 'ジャーナル', 'nav.support': '支援', 'nav.contact': '連絡先',
    'home.hero.title': 'キム・ガンヒ (NOAH)', 'home.hero.sub': '韓国ソウル / 2026', 'home.archive.title': 'ポートフォリオ / アーカイブ',
    'home.bio.desc': '2008年生まれのクリエイティブとして、芸術的表現と技術的機能の架け橋を築いています。',
    'home.bio.cta': '詳細を見る →', 'about.title': 'キム・ガンヒ (Noah) 紹介', 'about.edu': '龍山高等学校 卒業',
    'about.interests': '主な関心事', 'about.interests.ux': 'インタラクティブUX/UI', 'about.interests.code': 'クリエイティブ・コー딩', 'about.interests.human': '人間中心の技術',
    'about.tools': 'ツールとスタック', 'about.goals': '将来のビジョン', 'support.title': 'ビジョンを応援する', 'support.desc': '皆様のご支援は、私がデザインと技術の境界を広げ続ける助けとなります。',
    'support.tier1.name': 'コーヒー支援', 'support.tier1.desc': '創作活動のためのささやかな応援です。',
    'support.tier2.name': 'クリエイティブツール', 'support.tier2.desc': 'ソフトウェアの購読や美術材料の購入に役立ちます。',
    'support.tier3.name': 'プロジェクトパトロン', 'support.tier3.desc': '次の大規模プロジェクトの主要な後援者になってください。',
    'support.select': '選択する', 'support.copy': '口座番号をコピー', 'support.copied': 'コピー完了！', 
    'support.modal.transfer': '振込詳細', 'support.thanks': '創作活動をご支援いただきありがとうございます。',
    'support.other': 'その他の支援方法：Instagramでの共有やコラボレーションの提案も歓迎します。',
    'contact.title': 'お問い合わせ', 'contact.desc': 'コラボレーションや挨拶など、お気軽にご連絡ください。'
  },
  zh: {
    'nav.home': '首页', 'nav.gallery': '画廊', 'nav.about': '关于', 'nav.journal': '日志', 'nav.support': '赞助', 'nav.contact': '联系',
    'home.hero.title': '金康熙 (NOAH)', 'home.hero.sub': '韩国首尔 / 2026', 'home.archive.title': '作品集 / 存档',
    'home.bio.desc': '作为一名2008年出生的创意人士，我致力于在艺术表达与技术功能之间架起桥梁。',
    'home.bio.cta': '查看详情 →', 'about.title': '金康熙 (Noah) 简介', 'about.edu': '龙山高中毕业',
    'about.interests': '核心兴趣', 'about.interests.ux': '交互式 UX/UI', 'about.interests.code': '创意编程', 'about.interests.human': '以人为本的技术',
    'about.tools': '工具与技术栈', 'about.goals': '未来愿景', 'support.title': '支持愿景', 'support.desc': '您的支持帮助我继续挑战设计与技术的边界。',
    'support.tier1.name': '咖啡支持', 'support.tier1.desc': '为创作活动提供的一点小小支持。',
    'support.tier2.name': '创意工具', 'support.tier2.desc': '有助于购买软件订阅和艺术材料。',
    'support.tier3.name': '项目赞助人', 'support.tier3.desc': '成为我下一个大项目的核心赞助人。',
    'support.select': '选择', 'support.copy': '复制账号', 'support.copied': '已复制！', 
    'support.modal.transfer': '转账详情', 'support.thanks': '感谢您支持我的创作之旅。',
    'support.other': '其他支持方式：在 Instagram 上分享或进行合作洽谈。',
    'contact.title': '联系我', 'contact.desc': '欢迎随时联系我进行合作或简单的问候。'
  },
  hi: {
    'nav.home': 'होम', 'nav.gallery': 'गैलरी', 'nav.about': 'परिचय', 'nav.journal': 'जर्नल', 'nav.support': 'समर्थन', 'nav.contact': 'संपर्क',
    'home.hero.title': 'नोआ किमकांगही', 'home.hero.sub': 'सियोल दक्षिण कोरिया / 2026', 'home.archive.title': 'पोर्टफोलियो / संग्रह',
    'home.bio.desc': 'मैं 2008 में पैदा हुआ एक रचनात्मक व्यक्ति हूं जो कलात्मक अभिव्यक्ति और तकनीकी कार्य के बीच की खाई को पाट रहा हूं।',
    'home.bio.cta': 'पूरा परिचय पढ़ें →', 'about.title': 'किमकांगही (नोआ) के बारे में', 'about.edu': 'योंगसन हाई स्कूल से स्नातक',
    'about.interests': 'मुख्य रुचियां', 'about.interests.ux': 'इंटरैक्टिव UX/UI', 'about.interests.code': 'रचनात्मक को딩', 'about.interests.human': 'मानव-केंद्रित तकनीक',
    'about.tools': 'उपकरण और तकनीक', 'about.goals': 'भविष्य की दृष्टि', 'support.title': 'दृष्टि का समर्थन करें', 'support.desc': 'आपका समर्थन मुझे डिजाइन और तकनीक की सीमाओं को आगे बढ़ाने में मदद करता है।',
    'support.tier1.name': 'कॉफी समर्थन', 'support.tier1.desc': 'रचनात्मक ऊर्जा को प्रवाहित रखने के लिए एक छोटा सा इशारा।',
    'support.tier2.name': 'रचनात्मक उपकरण', 'support.tier2.desc': 'सॉफ्टवेयर सब्स기्रिप्शन और कला सामग्री में योगदान करें।',
    'support.tier3.name': 'परियोजना संरक्षक', 'support.tier3.desc': 'मेरी अगली बड़ी परियोजना के लिए एक प्रमुख प्रायोजक बनें।',
    'support.select': 'चुनें', 'support.copy': 'खाता संख्या कॉपी करें', 'support.copied': 'कॉपी किया गया!', 
    'support.modal.transfer': 'स्थानांतरण विवरण', 'support.thanks': 'मेरी रचनात्मक यात्रा का समर्थन करने के लिए धन्यवाद।',
    'support.other': 'समर्थन के अन्य तरीके: इंस्टाग्राम पर साझा करें या सहयोग के लिए संपर्क करें।',
    'contact.title': 'संपर्क करें', 'contact.desc': 'सहयोग या सिर्फ नमस्ते कहने के लिए बेझि졸क संपर्क करें।'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');
  const t = (key: string) => (translations[language] as any)[key] || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
