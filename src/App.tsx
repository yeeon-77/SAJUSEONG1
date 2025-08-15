import React, { useState } from 'react';
import { Heart, Users, Star, Calendar, Sparkles, Clock, User, Sun, Moon, Crown, Zap, Gift, Check, ArrowLeft } from 'lucide-react';

interface SajuResult {
  element: string;
  personality: string;
  loveStyle: string;
  idealPartner: string;
  luckyColor: string;
  compatibility: string;
  todayFortune: string;
  monthFortune: string;
  yearFortune: string;
}

const elements = ['목', '화', '토', '금', '수'];
const elementColors = {
  '목': 'from-green-400 to-green-600',
  '화': 'from-red-400 to-red-600', 
  '토': 'from-yellow-400 to-yellow-600',
  '금': 'from-yellow-300 to-yellow-500',
  '수': 'from-blue-400 to-blue-600'
};

const personalities = {
  '목': {
    personality: '성장하고 발전하는 것을 좋아하는 당신은 항상 앞으로 나아가려는 의지가 강합니다. 새로운 것을 배우고 경험하는 것을 즐기며, 주변 사람들에게 긍정적인 에너지를 전달합니다.',
    loveStyle: '진실하고 꾸준한 사랑을 추구하며, 서로의 성장을 도와주는 관계를 원합니다. 연인과 함께 꿈을 키워나가고, 서로를 발전시키는 건설적인 관계를 만들어갑니다.',
    idealPartner: '화(火) 기운이 강한 사람 - 열정적이고 적극적인 성격으로 당신의 성장 욕구를 자극하고 함께 발전해나갈 수 있는 파트너가 이상적입니다.',
    luckyColor: '초록색',
    compatibility: '화(火) 운의 상대와 좋은 궁합을 이룹니다.',
    todayFortune: '새로운 인연이 찾아올 수 있는 날입니다. 적극적으로 소통해보세요.',
    monthFortune: '연인과의 관계가 한 단계 발전할 수 있는 시기입니다.',
    yearFortune: '올해는 진정한 사랑을 만날 가능성이 높은 해입니다.'
  },
  '화': {
    personality: '열정적이고 활동적인 당신은 에너지가 넘치고 표현력이 풍부합니다. 감정을 솔직하게 드러내며, 주변을 밝게 만드는 매력적인 성격을 가지고 있습니다.',
    loveStyle: '뜨겁고 역동적인 사랑을 하며, 상대방에게 에너지를 주는 타입입니다. 로맨틱한 순간을 만들어내고, 감정 표현에 적극적입니다.',
    idealPartner: '토(土) 기운이 강한 사람 - 안정적이고 차분한 성격으로 당신의 열정을 받아주고 균형을 맞춰줄 수 있는 파트너가 좋습니다.',
    luckyColor: '빨간색',
    compatibility: '토(土) 운의 상대와 안정적인 관계를 만듭니다.',
    todayFortune: '연인에게 특별한 이벤트를 준비해보세요. 큰 감동을 줄 수 있습니다.',
    monthFortune: '열정적인 사랑이 시작될 수 있는 달입니다.',
    yearFortune: '올해는 사랑에 있어서 적극적으로 행동하면 좋은 결과가 있을 것입니다.'
  },
  '토': {
    personality: '안정감 있고 신뢰할 수 있는 당신은 차근차근 관계를 쌓아가는 스타일입니다. 현실적이면서도 따뜻한 마음을 가지고 있어 주변 사람들이 편안함을 느낍니다.',
    loveStyle: '든든하고 포근한 사랑을 하며, 상대방에게 안정감을 주는 존재입니다. 오래도록 지속되는 깊은 사랑을 추구합니다.',
    idealPartner: '금(金) 기운이 강한 사람 - 세련되고 품격 있는 성격으로 당신의 안정감과 조화를 이루며 서로를 보완할 수 있는 파트너입니다.',
    luckyColor: '노란색',
    compatibility: '금(金) 운의 상대와 서로를 보완하는 관계가 됩니다.',
    todayFortune: '진실한 마음으로 다가가면 상대방의 마음을 얻을 수 있습니다.',
    monthFortune: '안정적인 관계 발전이 기대되는 시기입니다.',
    yearFortune: '올해는 결혼이나 동거 등 관계의 안정화가 이루어질 수 있는 해입니다.'
  },
  '금': {
    personality: '세련되고 품격 있는 당신은 고급스럽고 우아한 매력을 가지고 있습니다. 완벽주의적 성향이 있으며, 질 높은 관계를 추구합니다.',
    loveStyle: '절제되면서도 깊이 있는 사랑을 하며, 상대방을 존중하는 관계를 중요시합니다. 품격 있는 연애를 추구하며 서로의 가치를 높여줍니다.',
    idealPartner: '수(水) 기운이 강한 사람 - 지혜롭고 유연한 성격으로 당신의 완벽주의를 이해하고 조화로운 관계를 만들어갈 수 있는 파트너입니다.',
    luckyColor: '흰색/금색',
    compatibility: '수(水) 운의 상대와 조화로운 관계를 이룹니다.',
    todayFortune: '품격 있는 만남이 기다리고 있습니다. 자신감을 가지세요.',
    monthFortune: '고급스러운 데이트나 특별한 경험을 통해 관계가 깊어질 것입니다.',
    yearFortune: '올해는 이상적인 파트너를 만날 가능성이 높은 해입니다.'
  },
  '수': {
    personality: '지혜롭고 유연한 당신은 상황에 맞게 적응하며 깊이 있는 관계를 만듭니다. 직관력이 뛰어나고 상대방의 마음을 잘 이해하는 능력이 있습니다.',
    loveStyle: '깊고 은은한 사랑을 하며, 상대방의 마음을 잘 이해하는 타입입니다. 감정의 깊이를 중요시하며 정신적 교감을 추구합니다.',
    idealPartner: '목(木) 기운이 강한 사람 - 성장 지향적이고 긍정적인 성격으로 당신의 지혜와 함께 서로를 성장시킬 수 있는 파트너가 이상적입니다.',
    luckyColor: '파란색/검은색',
    compatibility: '목(木) 운의 상대와 서로를 성장시키는 관계가 됩니다.',
    todayFortune: '직감을 믿고 행동하면 좋은 인연을 만날 수 있습니다.',
    monthFortune: '깊이 있는 대화를 통해 특별한 인연이 시작될 것입니다.',
    yearFortune: '올해는 정신적으로 통하는 진정한 파트너를 만날 수 있는 해입니다.'
  }
};

function App() {
  const [activeTab, setActiveTab] = useState<'personal' | 'compatibility' | 'today' | 'premium'>('personal');
  const [showDetailedFortune, setShowDetailedFortune] = useState(false);
  const [showCompatibilityResult, setShowCompatibilityResult] = useState(false);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [showPremiumContent, setShowPremiumContent] = useState(false);
  const [personalInfo, setPersonalInfo] = useState({
    name: '',
    gender: '',
    birthDate: '',
    birthTime: { hour: '', minute: '' },
    isLunar: false,
    timeUnknown: false
  });
  const [name, setName] = useState('');
  const [birthYear, setBirthYear] = useState('');
  const [birthMonth, setBirthMonth] = useState('');
  const [birthDay, setBirthDay] = useState('');
  const [birthHour, setBirthHour] = useState('');
  const [birthMinute, setBirthMinute] = useState('');
  const [isLunar, setIsLunar] = useState(false);
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [partnerYear, setPartnerYear] = useState('');
  const [partnerMonth, setPartnerMonth] = useState('');
  const [partnerDay, setPartnerDay] = useState('');
  const [partnerHour, setPartnerHour] = useState('');
  const [partnerMinute, setPartnerMinute] = useState('');
  const [partnerIsLunar, setPartnerIsLunar] = useState(false);
  const [partnerTimeUnknown, setPartnerTimeUnknown] = useState(false);
  const [result, setResult] = useState<SajuResult | null>(null);
  const [compatibilityResult, setCompatibilityResult] = useState<any>(null);

  const today = new Date();
  const currentMonth = today.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' });
  const currentYear = today.getFullYear();
  const todayString = today.toLocaleDateString('ko-KR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    weekday: 'long'
  });

  const getCompatibilityAnalysis = (myElement: string, partnerElement: string, myName: string, partnerName: string) => {
    const compatibilityData = {
      '목-목': {
        myTendency: '자연스럽고 성장 지향적인 성격으로, 꾸준한 발전을 추구합니다. 감정이 풍부하고 이해심이 깊어 상대방의 마음을 잘 헤아립니다. 창의적이고 유연한 사고를 가지고 있어 새로운 아이디어를 잘 받아들입니다.',
        partnerTendency: '당신과 같은 목 기운을 가진 상대방도 성장과 발전을 중시하는 성향입니다. 자연스럽고 부드러운 성격으로 조화를 추구하며, 감정적으로 안정적인 관계를 선호합니다. 창의성과 상상력이 풍부합니다.',
        myLoveStyle: '연애할 때 천천히 깊어지는 관계를 선호하며, 상대방과 함께 성장하고 발전하는 것을 중요하게 생각합니다. 로맨틱하고 감성적인 분위기를 좋아하며, 자연스러운 스킨십과 따뜻한 대화를 통해 사랑을 표현합니다. 상대방의 꿈과 목표를 응원하고 지지하는 것을 사랑의 표현으로 여깁니다.',
        partnerLoveStyle: '상대방도 안정적이고 지속적인 관계를 추구하며, 급작스러운 변화보다는 점진적인 발전을 선호합니다. 감정적인 교감을 중시하고, 서로의 성장을 도와주는 관계를 이상적으로 생각합니다. 자연스럽고 편안한 분위기에서 사랑을 키워나가는 스타일입니다.',
        compatibility: '두 분 모두 목 기운을 가지고 있어 매우 조화로운 관계를 형성할 수 있습니다. 서로의 성장을 응원하고 지지하는 관계로, 함께 발전해나가는 모습이 아름답습니다. 감정적으로 깊이 이해하며, 자연스럽고 편안한 관계를 유지할 수 있습니다. 다만 때로는 너무 안정적이어서 자극이 부족할 수 있으니, 새로운 경험을 함께 시도해보는 것이 좋겠습니다. 궁합도: 85%'
      },
      '목-화': {
        myTendency: '차분하고 성장 지향적인 성격으로, 꾸준함과 인내력이 강점입니다. 감정이 풍부하고 상대방을 배려하는 마음이 깊습니다. 안정적인 관계를 추구하며, 조화로운 분위기를 만드는 것을 좋아합니다.',
        partnerTendency: '열정적이고 활동적인 화 기운의 상대방은 에너지가 넘치고 적극적인 성향입니다. 리더십이 강하고 추진력이 있어 목표를 향해 빠르게 나아갑니다. 감정 표현이 직접적이고 솔직한 편입니다.',
        myLoveStyle: '연애할 때 상대방을 따뜻하게 감싸주고 지지하는 역할을 합니다. 꾸준하고 변함없는 사랑을 보여주며, 상대방의 열정을 이해하고 받아들이려 노력합니다. 갈등이 생겨도 참을성 있게 해결하려 하며, 관계의 안정성을 중시합니다.',
        partnerLoveStyle: '열정적이고 직접적인 사랑 표현을 하는 스타일입니다. 적극적으로 관심을 표현하고, 로맨틱한 이벤트나 깜짝 선물을 좋아합니다. 때로는 성급할 수 있지만, 진심 어린 마음으로 상대방을 사랑합니다.',
        compatibility: '목과 화는 서로를 보완하는 완벽한 조합입니다. 목이 화를 키워주듯, 당신의 안정적인 에너지가 상대방의 열정을 더욱 빛나게 해줍니다. 상대방의 활동적인 에너지는 당신에게 새로운 자극과 성장의 기회를 제공합니다. 서로 다른 매력으로 끌어당기는 관계로, 균형 잡힌 사랑을 만들어갈 수 있습니다. 궁합도: 92%'
      },
      '화-목': {
        myTendency: '열정적이고 에너지가 넘치는 성격으로, 목표 지향적이고 추진력이 강합니다. 리더십이 있고 적극적이며, 감정 표현이 직접적이고 솔직합니다. 새로운 도전을 즐기고 변화를 두려워하지 않습니다.',
        partnerTendency: '차분하고 안정적인 목 기운의 상대방은 성장과 조화를 추구하는 성향입니다. 인내심이 강하고 배려심이 깊어, 상대방을 이해하고 지지하는 능력이 뛰어납니다. 꾸준함과 일관성이 특징입니다.',
        myLoveStyle: '연애할 때 열정적이고 적극적으로 사랑을 표현합니다. 로맨틱한 이벤트를 기획하고, 깜짝 선물이나 서프라이즈를 좋아합니다. 직접적이고 솔직한 감정 표현을 하며, 상대방과 함께 새로운 경험을 하는 것을 즐깁니다.',
        partnerLoveStyle: '안정적이고 꾸준한 사랑을 보여주는 스타일입니다. 상대방의 열정을 이해하고 지지해주며, 관계의 균형을 맞추려 노력합니다. 따뜻하고 포용력 있는 사랑으로 상대방을 감싸줍니다.',
        compatibility: '화와 목의 조합은 매우 이상적인 관계입니다. 당신의 열정적인 에너지가 상대방에게 활력을 주고, 상대방의 안정적인 에너지가 당신을 차분하게 만들어줍니다. 서로의 부족한 부분을 채워주는 완벽한 보완 관계로, 함께 성장하며 발전할 수 있는 궁합입니다. 궁합도: 92%'
      },
      '화-화': {
        myTendency: '열정적이고 활동적인 성격으로, 에너지가 넘치고 추진력이 강합니다. 리더십이 있고 목표 지향적이며, 감정 표현이 직접적이고 솔직합니다. 새로운 도전을 즐기고 변화를 추구합니다.',
        partnerTendency: '당신과 같은 화 기운을 가진 상대방도 열정적이고 에너지가 넘치는 성향입니다. 적극적이고 활동적이며, 목표를 향해 빠르게 나아가는 추진력을 가지고 있습니다. 감정이 풍부하고 표현력이 뛰어납니다.',
        myLoveStyle: '연애할 때 매우 열정적이고 적극적으로 사랑을 표현합니다. 로맨틱한 이벤트와 깜짝 선물을 좋아하며, 상대방과 함께 새로운 모험을 즐깁니다. 직접적이고 솔직한 감정 표현을 하며, 드라마틱한 사랑을 추구합니다.',
        partnerLoveStyle: '상대방도 열정적이고 적극적인 사랑 표현을 하는 스타일입니다. 서로에게 강한 끌림을 느끼며, 역동적이고 활기찬 관계를 만들어갑니다. 함께 새로운 경험을 하고 도전하는 것을 즐깁니다.',
        compatibility: '두 분 모두 화 기운을 가지고 있어 매우 열정적이고 역동적인 관계를 형성합니다. 서로의 에너지가 시너지를 일으켜 더욱 강력한 사랑을 만들어냅니다. 함께 있을 때 활력이 넘치고 즐거운 시간을 보낼 수 있습니다. 다만 때로는 너무 강한 에너지로 인해 충돌할 수 있으니, 서로를 이해하고 배려하는 마음이 필요합니다. 궁합도: 88%'
      },
      '토-토': {
        myTendency: '안정적이고 신뢰할 수 있는 성격으로, 책임감이 강하고 현실적입니다. 차분하고 인내심이 있으며, 꾸준함과 일관성을 중시합니다. 실용적이고 합리적인 판단을 하는 편입니다.',
        partnerTendency: '당신과 같은 토 기운을 가진 상대방도 안정성과 신뢰성을 중시하는 성향입니다. 현실적이고 실용적이며, 꾸준하고 일관된 행동을 보입니다. 책임감이 강하고 믿을 수 있는 사람입니다.',
        myLoveStyle: '연애할 때 안정적이고 신뢰할 수 있는 관계를 추구합니다. 급작스러운 변화보다는 천천히 깊어지는 사랑을 선호하며, 실질적이고 현실적인 사랑 표현을 합니다. 상대방을 위해 실용적인 도움을 주는 것을 사랑의 표현으로 여깁니다.',
        partnerLoveStyle: '상대방도 안정적이고 지속적인 관계를 원하며, 신뢰를 바탕으로 한 사랑을 추구합니다. 꾸준하고 변함없는 사랑을 보여주며, 실질적인 관심과 배려를 통해 사랑을 표현합니다.',
        compatibility: '두 분 모두 토 기운을 가지고 있어 매우 안정적이고 신뢰할 수 있는 관계를 형성합니다. 서로를 깊이 이해하고 신뢰하며, 현실적이고 실용적인 사랑을 나눕니다. 꾸준하고 지속적인 관계를 유지할 수 있는 최고의 궁합입니다. 다만 때로는 너무 안정적이어서 로맨스가 부족할 수 있으니, 가끔은 특별한 이벤트를 만들어보는 것이 좋겠습니다. 궁합도: 90%'
      }
    };

    const key = `${myElement}-${partnerElement}` as keyof typeof compatibilityData;
    return compatibilityData[key] || compatibilityData['목-목'];
  };

  const getDailyDetailedFortune = (element: string) => {
    const today = new Date();
    const fortuneData = {
      '목': {
        love: `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일, 목 기운을 가진 당신의 연애운은 매우 긍정적인 흐름을 보이고 있습니다. 아침 시간대(6-10시)에는 새로운 인연을 만날 가능성이 높으니, 평소보다 조금 더 신경 써서 외출 준비를 해보세요. 특히 자연스러운 미소와 따뜻한 인사가 상대방에게 좋은 인상을 남길 것입니다. 점심 시간(11-14시)에는 기존 연인이나 관심 있는 상대와의 대화에서 깊이 있는 소통이 이루어질 수 있습니다. 당신의 진솔한 마음을 표현하기에 좋은 시간이니, 평소 하고 싶었던 이야기를 꺼내보세요. 오후 시간(15-18시)에는 연애와 관련된 중요한 결정을 내리기에 적합한 때입니다. 상대방과의 관계를 한 단계 발전시키거나, 새로운 만남에 대한 계획을 세워보는 것이 좋겠습니다. 저녁 시간(19-22시)에는 로맨틱한 분위기 조성에 집중해보세요. 촛불 저녁식사나 산책 등 자연스럽고 편안한 데이트가 특히 효과적일 것입니다.`,
        charm: `오늘 당신의 매력운은 자연스러운 친화력과 따뜻한 에너지로 빛을 발할 것입니다. 목 기운의 특성상 오늘은 특히 성장과 발전에 대한 이야기를 할 때 가장 매력적으로 보일 것입니다. 상대방의 꿈이나 목표에 대해 진심으로 관심을 보이고 응원하는 모습이 큰 호감을 불러일으킬 것입니다. 패션 면에서는 자연스러운 색상인 초록색, 베이지색, 브라운 계열이 당신의 매력을 더욱 돋보이게 할 것입니다. 액세서리는 과하지 않은 자연스러운 소재의 것을 선택하세요. 대화할 때는 상대방의 이야기를 끝까지 들어주는 경청의 자세가 당신의 가장 큰 매력 포인트가 될 것입니다. 또한 오늘은 당신의 창의적인 아이디어나 독특한 관점이 상대방에게 신선한 자극을 줄 수 있는 날입니다. 평소 관심 있던 취미나 특기에 대한 이야기를 자연스럽게 꺼내보세요. 저녁 시간에는 당신의 따뜻하고 포근한 에너지가 최고조에 달할 것이니, 중요한 만남이나 고백을 계획하고 있다면 이 시간을 활용해보세요.`
      },
      '화': {
        love: `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일, 화 기운을 가진 당신의 연애운은 역동적이고 열정적인 에너지로 가득합니다. 오전 시간대(7-11시)에는 당신의 적극적인 에너지가 최고조에 달해, 평소 망설였던 고백이나 데이트 신청을 하기에 완벽한 타이밍입니다. 상대방도 당신의 열정적인 에너지에 긍정적으로 반응할 가능성이 높습니다. 점심 시간(12-15시)에는 연인과의 관계에서 새로운 활동이나 모험을 계획해보세요. 함께 새로운 장소를 탐험하거나 스릴 있는 활동을 하면 관계가 더욱 돈독해질 것입니다. 오후 시간(16-19시)에는 연애와 관련된 창의적인 아이디어가 떠오를 것입니다. 특별한 이벤트나 깜짝 선물을 준비하기에 좋은 시간이니, 상대방을 놀라게 할 로맨틱한 계획을 세워보세요. 저녁 시간(20-23시)에는 열정적인 대화와 깊은 감정 교류가 이루어질 것입니다. 당신의 진심을 솔직하고 직접적으로 표현하면 상대방의 마음을 움직일 수 있을 것입니다. 늦은 밤에는 둘만의 특별한 시간을 만들어 관계를 한층 더 깊게 발전시킬 수 있습니다.`,
        charm: `오늘 당신의 매력운은 강렬하고 카리스마 넘치는 에너지로 모든 사람의 시선을 사로잡을 것입니다. 화 기운의 특성상 오늘은 리더십을 발휘하고 주도적인 모습을 보일 때 가장 매력적으로 보일 것입니다. 자신감 넘치는 태도와 당당한 걸음걸이가 상대방에게 강한 인상을 남길 것입니다. 패션 면에서는 빨간색, 주황색, 골드 계열의 화려하고 눈에 띄는 색상이 당신의 매력을 극대화할 것입니다. 액세서리도 과감하고 독특한 디자인의 것을 선택하면 더욱 돋보일 것입니다. 대화할 때는 열정적이고 에너지 넘치는 목소리 톤이 상대방을 매료시킬 것입니다. 또한 오늘은 당신의 도전 정신과 모험심이 큰 매력 포인트가 될 것입니다. 새로운 시도나 흥미진진한 계획에 대한 이야기를 할 때 상대방이 당신에게 더욱 끌릴 것입니다. 저녁 시간에는 당신의 로맨틱하면서도 열정적인 면이 빛을 발할 것이니, 특별한 만남이나 데이트를 계획하고 있다면 이 시간을 놓치지 마세요.`
      },
      '토': {
        love: `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일, 토 기운을 가진 당신의 연애운은 안정적이고 신뢰할 수 있는 에너지로 둘러싸여 있습니다. 아침 시간대(6-9시)에는 차분하고 진중한 대화를 통해 상대방과의 관계를 더욱 깊게 만들 수 있는 기회가 찾아올 것입니다. 서두르지 말고 천천히 마음을 열어보세요. 오전 시간(10-13시)에는 실질적이고 현실적인 계획을 세우기에 좋은 때입니다. 연인과 함께 미래에 대한 구체적인 이야기를 나누거나, 새로운 인연과는 진솔한 자기소개를 하는 것이 효과적일 것입니다. 점심 시간(14-17시)에는 당신의 배려심과 세심함이 빛을 발할 것입니다. 상대방의 작은 변화나 기분을 알아차리고 따뜻한 관심을 보여주면 큰 감동을 줄 수 있습니다. 오후 시간(18-21시)에는 편안하고 아늑한 분위기에서 데이트를 즐기기에 완벽한 시간입니다. 집에서 함께 요리를 하거나 조용한 카페에서 대화를 나누는 것이 특히 좋을 것입니다. 저녁 늦은 시간에는 당신의 진실한 마음을 표현하기에 적합한 때이니, 평소 전하고 싶었던 진심을 차분하게 이야기해보세요.`,
        charm: `오늘 당신의 매력운은 안정감과 신뢰감을 바탕으로 한 깊이 있는 매력으로 빛날 것입니다. 토 기운의 특성상 오늘은 책임감 있고 성숙한 모습을 보일 때 가장 매력적으로 보일 것입니다. 차분하고 신중한 말투, 깊이 있는 사고가 상대방에게 큰 인상을 남길 것입니다. 패션 면에서는 베이지색, 브라운색, 카키색 등 자연스럽고 차분한 색상이 당신의 매력을 더욱 돋보이게 할 것입니다. 클래식하고 품격 있는 스타일이 특히 효과적일 것입니다. 대화할 때는 상대방의 이야기를 진심으로 들어주고 공감하는 모습이 가장 큰 매력 포인트가 될 것입니다. 또한 오늘은 당신의 실용적이고 현실적인 조언이 상대방에게 큰 도움이 될 것입니다. 인생 경험이나 지혜로운 조언을 자연스럽게 나누면 상대방이 당신을 더욱 신뢰하고 의지하게 될 것입니다. 저녁 시간에는 당신의 따뜻하고 포근한 에너지가 상대방을 편안하게 만들어 줄 것이니, 깊은 대화나 진솔한 만남을 계획하고 있다면 이 시간을 활용해보세요.`
      },
      '금': {
        love: `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일, 금 기운을 가진 당신의 연애운은 세련되고 우아한 에너지로 가득합니다. 아침 시간대(7-10시)에는 당신의 지적이고 논리적인 면이 상대방에게 강한 인상을 남길 것입니다. 깊이 있는 대화나 흥미로운 주제로 상대방의 관심을 끌어보세요. 오전 시간(11-14시)에는 완벽주의적인 성향이 긍정적으로 작용하여, 데이트 계획이나 선물 준비에서 세심한 배려가 상대방을 감동시킬 것입니다. 점심 시간(15-18시)에는 당신의 독립적이고 자주적인 모습이 매력적으로 보일 것입니다. 자신만의 확고한 가치관이나 취향을 자신 있게 표현해보세요. 오후 시간(19-22시)에는 고급스럽고 세련된 장소에서의 데이트가 특히 효과적일 것입니다. 미술관, 클래식 공연, 고급 레스토랑 등이 당신의 매력을 더욱 돋보이게 할 것입니다. 저녁 늦은 시간에는 당신의 진지하고 성실한 면이 상대방에게 깊은 신뢰감을 줄 것입니다. 미래에 대한 진지한 대화나 관계에 대한 솔직한 이야기를 나누기에 좋은 시간입니다.`,
        charm: `오늘 당신의 매력운은 세련된 품격과 지적인 매력으로 빛날 것입니다. 금 기운의 특성상 오늘은 완벽하고 정제된 모습을 보일 때 가장 매력적으로 보일 것입니다. 단정하고 깔끔한 외모, 우아한 매너가 상대방에게 강한 인상을 남길 것입니다. 패션 면에서는 화이트, 실버, 네이비 등 깔끔하고 고급스러운 색상이 당신의 매력을 극대화할 것입니다. 미니멀하면서도 세련된 스타일이 특히 효과적일 것입니다. 대화할 때는 논리적이고 체계적인 말솜씨가 상대방을 매료시킬 것입니다. 또한 오늘은 당신의 전문성과 능력이 큰 매력 포인트가 될 것입니다. 자신의 전문 분야나 특기에 대한 이야기를 자신 있게 나누면 상대방이 당신을 더욱 존경하고 매력적으로 느낄 것입니다. 예술적 감각이나 미적 센스를 발휘할 수 있는 상황에서는 특히 빛을 발할 것입니다. 저녁 시간에는 당신의 신비롭고 고급스러운 분위기가 최고조에 달할 것이니, 특별한 만남이나 중요한 대화를 계획하고 있다면 이 시간을 놓치지 마세요.`
      },
      '수': {
        love: `오늘 ${today.getMonth() + 1}월 ${today.getDate()}일, 수 기운을 가진 당신의 연애운은 유연하고 적응력 있는 에너지로 흘러갑니다. 아침 시간대(6-9시)에는 직관력이 특히 예리해져서 상대방의 마음을 잘 읽을 수 있을 것입니다. 상대방의 미묘한 신호나 감정 변화를 놓치지 말고 적절히 반응해보세요. 오전 시간(10-13시)에는 창의적이고 독특한 아이디어로 상대방을 즐겁게 해줄 수 있을 것입니다. 평범하지 않은 데이트 코스나 재미있는 활동을 제안해보세요. 점심 시간(14-17시)에는 당신의 유머 감각과 재치가 빛을 발할 것입니다. 자연스러운 농담이나 위트 있는 대화로 상대방과의 거리를 좁혀보세요. 오후 시간(18-21시)에는 감성적이고 로맨틱한 분위기 조성에 집중해보세요. 물가나 바다, 강변 등 물과 관련된 장소에서의 데이트가 특히 효과적일 것입니다. 저녁 늦은 시간에는 당신의 신비롭고 깊이 있는 면이 상대방을 매혹시킬 것입니다. 평소 잘 드러내지 않았던 내면의 이야기를 조금씩 나누어보세요.`,
        charm: `오늘 당신의 매력운은 신비롭고 변화무쌍한 매력으로 모든 사람을 사로잡을 것입니다. 수 기운의 특성상 오늘은 유연하고 적응력 있는 모습을 보일 때 가장 매력적으로 보일 것입니다. 상황에 따라 다양한 면모를 보여주는 것이 상대방에게 신선한 자극을 줄 것입니다. 패션 면에서는 블루, 네이비, 터콰이즈 등 물을 연상시키는 색상이 당신의 매력을 더욱 돋보이게 할 것입니다. 흐르는 듯한 실루엣이나 물결 무늬 등이 특히 효과적일 것입니다. 대화할 때는 상대방의 감정에 공감하고 이해하는 모습이 가장 큰 매력 포인트가 될 것입니다. 또한 오늘은 당신의 직감력과 통찰력이 상대방을 놀라게 할 것입니다. 상대방의 마음을 정확히 읽어내거나 예상치 못한 조언을 해주면 큰 감동을 줄 수 있습니다. 예술적 감성이나 창의적인 아이디어를 발휘할 수 있는 상황에서는 특히 빛을 발할 것입니다. 저녁 시간에는 당신의 몽환적이고 로맨틱한 분위기가 최고조에 달할 것이니, 특별한 만남이나 깊은 대화를 계획하고 있다면 이 시간을 활용해보세요.`
      }
    };

    return fortuneData[element as keyof typeof fortuneData] || fortuneData['목'];
  };

  const calculateSaju = (year: string, month: string, day: string, hour?: string, minute?: string): SajuResult => {
    const yearNum = parseInt(year);
    const monthNum = parseInt(month);
    const dayNum = parseInt(day);
    const hourNum = hour ? parseInt(hour) : 12;
    const minuteNum = minute ? parseInt(minute) : 0;
    
    const elementIndex = (yearNum + monthNum + dayNum + hourNum + minuteNum) % 5;
    const element = elements[elementIndex];
    const info = personalities[element];
    
    return {
      element,
      ...info
    };
  };

  const calculateCompatibility = () => {
    if (!partnerYear || !partnerMonth || !partnerDay || !birthYear || !birthMonth || !birthDay) return;
    
    const myElement = calculateSaju(
      birthYear, 
      birthMonth, 
      birthDay, 
      timeUnknown ? undefined : birthHour, 
      timeUnknown ? undefined : birthMinute
    ).element;
    
    const partnerElement = calculateSaju(
      partnerYear, 
      partnerMonth, 
      partnerDay, 
      partnerTimeUnknown ? undefined : partnerHour, 
      partnerTimeUnknown ? undefined : partnerMinute
    ).element;
    
    const compatibilityScore = Math.floor(Math.random() * 40) + 60; // 60-99%
    
    const compatibilityTexts = [
      '천생연분! 서로를 완벽하게 보완하는 최고의 궁합입니다.',
      '매우 좋은 궁합! 서로를 이해하고 발전시키는 관계입니다.',
      '좋은 궁합! 서로 다른 점을 인정하면 행복한 관계가 될 수 있습니다.',
      '무난한 궁합! 노력한다면 좋은 관계를 만들어갈 수 있습니다.'
    ];
    
    const textIndex = Math.floor((compatibilityScore - 60) / 10);
    const compatibilityText = compatibilityTexts[Math.min(textIndex, 3)];
    
    setCompatibilityResult({
      myName: name,
      partnerName: partnerName,
      myElement,
      partnerElement,
      score: compatibilityScore,
      text: compatibilityText
    });
  };

  const handlePersonalAnalysis = () => {
    if (name && birthYear && birthMonth && birthDay) {
      setResult(calculateSaju(
        birthYear, 
        birthMonth, 
        birthDay, 
        timeUnknown ? undefined : birthHour, 
        timeUnknown ? undefined : birthMinute
      ));
      setShowDetailedFortune(true);
    }
  };

  const analyzeCompatibility = () => {
    if (!name || !birthYear || !birthMonth || !birthDay || 
        !partnerName || !partnerYear || !partnerMonth || !partnerDay) {
      alert('두 사람의 모든 정보를 입력해주세요.');
      return;
    }
    setShowCompatibilityResult(true);
  };

  const handlePremiumPurchase = () => {
    // 실제로는 결제 API 연동
    setIsPremiumUser(true);
    alert('프리미엄 사주 구매가 완료되었습니다! 🎉');
  };

  const getTodayFortune = () => {
    const fortunes = [
      '오늘은 새로운 인연을 만날 수 있는 좋은 날입니다. 활짝 웃어보세요!',
      '연인과의 깊은 대화가 관계를 한층 발전시킬 것입니다.',
      '작은 배려와 관심이 큰 감동을 줄 수 있는 날입니다.',
      '과거의 인연이 다시 찾아올 수도 있는 특별한 하루입니다.',
      '자신감을 가지고 적극적으로 다가가면 좋은 결과가 있을 것입니다.'
    ];
    
    const fortuneIndex = today.getDate() % fortunes.length;
    return fortunes[fortuneIndex];
  };

  const getDetailedDailyFortune = (element: string) => {
    const dailyFortunes = {
      '목': `오늘은 새로운 시작과 성장의 에너지가 강하게 흐르는 날입니다. 목(木)의 기운을 가진 당신에게는 특히 의미 있는 하루가 될 것입니다. 아침부터 활기찬 에너지를 느끼며, 연인이나 좋아하는 사람과의 관계에서 긍정적인 변화를 경험할 수 있습니다. 

오늘 오후 2시에서 4시 사이에는 특별한 인연이나 깜짝 놀랄 만한 소식이 있을 수 있으니 마음을 열고 기다려보세요. 만약 현재 연인이 있다면, 함께 새로운 계획을 세우거나 미래에 대한 이야기를 나누기에 좋은 시기입니다. 서로의 꿈과 목표를 공유하며 관계가 한층 더 깊어질 것입니다.

솔로인 분들에게는 오늘 우연한 만남이나 지인의 소개를 통해 좋은 인연을 만날 가능성이 높습니다. 특히 도서관, 카페, 공원 같은 자연스러운 공간에서의 만남이 길조입니다. 첫인상보다는 대화를 통해 서로를 알아가는 과정에서 특별한 감정이 싹틀 수 있습니다. 오늘은 평소보다 적극적으로 행동하되, 자연스럽게 다가가는 것이 중요합니다.`,
      
      '화': `열정의 화(火) 기운이 오늘 최고조에 달하는 날입니다. 당신의 매력이 평소보다 두 배로 빛나며, 주변 사람들의 시선을 사로잡을 것입니다. 오늘은 자신감을 가지고 당당하게 행동하세요. 연애에 있어서 주도권을 잡기에 완벽한 타이밍입니다.

현재 연인이 있는 분들은 오늘 로맨틱한 서프라이즈를 준비해보세요. 갑작스러운 데이트 제안이나 특별한 선물이 상대방에게 큰 감동을 줄 것입니다. 저녁 시간대에는 둘만의 시간을 가지며 깊은 대화를 나누기에 좋습니다. 평소 말하지 못했던 진심을 전하면 관계가 더욱 돈독해질 것입니다.

솔로인 분들에게는 오늘 대담한 고백이나 적극적인 어프로치가 성공할 확률이 높습니다. 특히 오후 6시 이후부터는 연애운이 절정에 달하니, 마음에 두고 있던 사람이 있다면 용기를 내어 연락해보세요. SNS를 통한 소통이나 메시지 전송도 좋은 결과를 가져올 것입니다. 오늘 하루는 당신의 열정이 상대방의 마음을 움직일 수 있는 특별한 날입니다.`,
      
      '토': `안정과 신뢰의 토(土) 기운이 오늘 당신을 감싸고 있습니다. 평온하면서도 따뜻한 에너지가 흐르는 하루로, 연애에 있어서도 차분하고 진실한 접근이 빛을 발할 것입니다. 오늘은 급하게 서두르기보다는 천천히, 그러나 확실하게 관계를 발전시켜 나가는 것이 좋습니다.

연인이 있는 분들은 오늘 집에서 함께 시간을 보내거나, 조용한 곳에서 데이트를 즐기기에 완벽한 날입니다. 홈쿡을 함께 만들어 먹거나, 영화를 보며 편안한 시간을 보내세요. 이런 소소한 일상 속에서 서로에 대한 애정이 더욱 깊어질 것입니다. 상대방의 작은 변화나 노력을 알아차리고 고마움을 표현하면 관계가 더욱 단단해집니다.

솔로인 분들에게는 오늘 진정성 있는 만남이 기다리고 있습니다. 화려한 만남보다는 진솔한 대화를 나눌 수 있는 상대를 만날 가능성이 높습니다. 특히 오랜 친구나 동료 중에서 새로운 감정이 싹틀 수 있으니 주변을 다시 한번 살펴보세요. 오늘은 외모보다는 마음이 통하는 사람과의 만남이 더욱 의미 있을 것입니다.`,
      
      '금': `품격과 우아함의 금(金) 기운이 오늘 당신을 빛나게 합니다. 세련된 매력이 돋보이는 하루로, 고급스러운 분위기에서의 만남이나 데이트가 특히 좋은 결과를 가져올 것입니다. 오늘은 평소보다 조금 더 신경 써서 옷차림을 하고, 자신만의 스타일을 어필해보세요.

연인과 함께라면 오늘은 특별한 장소에서 데이트를 즐겨보세요. 고급 레스토랑, 미술관, 콘서트홀 같은 문화적인 공간에서의 시간이 두 사람의 관계를 한층 더 성숙하게 만들어줄 것입니다. 서로의 취향과 가치관을 공유하며 정신적인 교감을 나누는 것이 오늘의 포인트입니다. 상대방의 의견을 존중하고 배려하는 모습을 보여주면 더욱 사랑받을 것입니다.

솔로인 분들에게는 오늘 품격 있는 만남이 예상됩니다. 교양 있고 매너 좋은 상대를 만날 가능성이 높으니, 자신도 그에 걸맞은 모습을 보여주세요. 첫 만남에서는 너무 많은 것을 드러내기보다는 신비로운 매력을 유지하는 것이 좋습니다. 오늘 만나는 사람과는 장기적인 관계로 발전할 가능성이 높으니 진중하게 접근해보세요.`,
      
      '수': `지혜와 직감의 수(水) 기운이 오늘 당신의 연애운을 이끌어갑니다. 평소보다 감수성이 예민해지고 상대방의 마음을 읽는 능력이 뛰어난 하루입니다. 오늘은 논리보다는 직감을 믿고 행동하는 것이 좋은 결과를 가져올 것입니다.

연인이 있는 분들은 오늘 상대방의 숨겨진 마음이나 진심을 발견할 수 있을 것입니다. 깊이 있는 대화를 통해 서로를 더욱 잘 이해하게 되고, 정신적인 유대감이 강해질 것입니다. 물가나 바다, 강 근처에서의 데이트가 특히 로맨틱할 것입니다. 상대방의 이야기에 귀 기울이고 공감해주는 모습이 관계를 더욱 돈독하게 만들어줄 것입니다.

솔로인 분들에게는 오늘 운명적인 만남이 기다리고 있을 수 있습니다. 예상치 못한 곳에서, 예상치 못한 방식으로 특별한 사람을 만날 가능성이 높습니다. 첫 만남에서부터 묘한 끌림이나 데자뷰 같은 느낌을 받을 수 있으니, 이런 직감을 무시하지 마세요. 오늘은 마음의 소리에 귀 기울이며 자연스럽게 흘러가는 대로 행동하는 것이 최선입니다.`
    };
    return dailyFortunes[element] || dailyFortunes['목'];
  };

  const getDetailedMonthlyFortune = (element: string) => {
    const monthlyFortunes = {
      '목': `이번 달은 목(木)의 성장 에너지가 당신의 연애운에 강력한 영향을 미치는 시기입니다. 새로운 시작과 발전의 기운이 가득한 한 달로, 연애에 있어서도 중요한 전환점을 맞이할 가능성이 높습니다. 특히 이번 달 중순 이후부터는 연애운이 급상승하며, 기다려왔던 좋은 소식이나 변화가 찾아올 것입니다.

현재 연인이 있는 분들에게는 관계의 새로운 단계로 나아갈 수 있는 기회가 주어집니다. 동거, 결혼, 약혼 등 중요한 결정을 내리기에 좋은 시기이며, 서로의 미래에 대해 진지하게 논의할 수 있는 분위기가 조성될 것입니다. 이번 달 말경에는 두 사람의 관계가 한층 더 성숙해지고 안정적인 모습을 보일 것입니다. 함께 새로운 취미를 시작하거나 여행을 계획하는 것도 관계 발전에 도움이 될 것입니다.

솔로인 분들에게는 이번 달이 새로운 인연을 만나기에 최적의 시기입니다. 특히 학습이나 자기계발과 관련된 장소에서 좋은 만남이 있을 것입니다. 어학원, 도서관, 세미나, 온라인 강의 등을 통해 비슷한 관심사를 가진 사람과 만날 가능성이 높습니다. 이번 달에 만나는 사람과는 정신적인 교감이 깊어 장기적인 관계로 발전할 가능성이 매우 높습니다. 월 중순경에는 특별한 이벤트나 모임을 통해 운명적인 만남이 있을 수 있으니 적극적으로 참여해보세요.`,
      
      '화': `열정의 화(火) 기운이 이번 달 내내 당신의 연애운을 뜨겁게 달굴 것입니다. 매력이 절정에 달하는 한 달로, 주변 사람들의 관심과 사랑을 한 몸에 받게 될 것입니다. 이번 달은 연애에 있어서 주도적인 역할을 하며, 원하는 것을 적극적으로 추진하기에 완벽한 시기입니다.

연인이 있는 분들은 이번 달 관계에 새로운 활력이 불어넣어질 것입니다. 평소보다 더 로맨틱하고 열정적인 시간을 보낼 수 있으며, 서로에 대한 사랑이 더욱 깊어질 것입니다. 특별한 기념일이나 이벤트를 계획하여 상대방에게 깊은 인상을 남겨보세요. 이번 달 하순경에는 두 사람만의 특별한 추억을 만들 수 있는 기회가 찾아올 것입니다. 때로는 작은 갈등이 있을 수 있지만, 이는 서로를 더 잘 이해하게 되는 계기가 될 것입니다.

솔로인 분들에게는 이번 달이 연애의 황금기가 될 것입니다. 여러 명의 이성으로부터 관심을 받을 가능성이 높으며, 그 중에서 진정한 인연을 찾아야 하는 행복한 고민을 하게 될 것입니다. 파티, 모임, 소개팅 등 사람들이 많이 모이는 곳에서 좋은 만남이 있을 것입니다. 이번 달 초순에 만나는 사람과는 즉석에서 강한 끌림을 느낄 수 있으니, 첫 느낌을 믿고 적극적으로 다가가보세요. 당신의 열정과 에너지가 상대방의 마음을 사로잡을 것입니다.`,
      
      '토': `안정과 신뢰의 토(土) 기운이 이번 달 당신의 연애운에 든든한 기반을 제공할 것입니다. 급작스러운 변화보다는 차근차근 관계를 쌓아가는 것이 좋은 결과를 가져오는 한 달입니다. 진실하고 성실한 마음가짐으로 연애에 임하면 상대방으로부터 깊은 신뢰를 얻을 수 있을 것입니다.

연인이 있는 분들에게는 관계의 안정화가 이루어지는 시기입니다. 서로에 대한 이해가 깊어지고, 일상 속에서 소소한 행복을 찾아가는 시간이 될 것입니다. 이번 달에는 함께 미래를 계획하거나 실질적인 문제들을 논의하기에 좋은 시기입니다. 집안일을 함께 하거나, 가족들과의 만남을 갖는 것도 관계 발전에 도움이 될 것입니다. 월 말경에는 두 사람의 관계가 한층 더 성숙하고 안정적인 모습을 보일 것입니다.

솔로인 분들에게는 이번 달 진정성 있는 만남이 기다리고 있습니다. 화려하거나 자극적인 만남보다는 마음이 편안하고 신뢰할 수 있는 사람과의 인연이 시작될 것입니다. 직장 동료, 오랜 친구, 또는 지인의 소개를 통해 좋은 사람을 만날 가능성이 높습니다. 첫 만남에서부터 편안함을 느낄 수 있는 상대와는 천천히 시간을 두고 관계를 발전시켜 나가세요. 이번 달 중순 이후에는 상대방과의 관계가 한층 더 깊어질 수 있는 기회가 찾아올 것입니다.`,
      
      '금': `품격과 완벽함의 금(金) 기운이 이번 달 당신의 연애운을 우아하게 이끌어갈 것입니다. 세련되고 고급스러운 만남이나 관계가 주를 이루는 한 달로, 질 높은 연애를 추구하는 당신에게는 매우 만족스러운 시기가 될 것입니다. 이번 달은 외적인 아름다움뿐만 아니라 내적인 성숙함도 함께 어필할 수 있는 시기입니다.

연인이 있는 분들은 이번 달 관계의 품격이 한층 더 높아질 것입니다. 문화적인 활동을 함께 하거나, 고급스러운 장소에서의 데이트가 두 사람의 관계를 더욱 특별하게 만들어줄 것입니다. 서로의 취향과 가치관을 존중하며, 정신적인 교감을 나누는 시간이 많아질 것입니다. 이번 달 말경에는 두 사람만의 특별한 전통이나 추억을 만들 수 있는 기회가 찾아올 것입니다. 상대방에게 세심한 배려와 관심을 보여주면 더욱 깊은 사랑을 받을 수 있을 것입니다.

솔로인 분들에게는 이번 달 이상형에 가까운 사람과의 만남이 예상됩니다. 교양 있고 매너 좋은 상대를 만날 가능성이 높으며, 첫 만남에서부터 서로에게 좋은 인상을 줄 수 있을 것입니다. 갤러리, 박물관, 클래식 공연장 등 문화적인 공간에서의 만남이 특히 좋은 결과를 가져올 것입니다. 이번 달 중순경에는 소개팅이나 미팅을 통해 운명적인 만남이 있을 수 있으니, 평소보다 조금 더 신경 써서 준비해보세요. 당신의 세련된 매력이 상대방의 마음을 사로잡을 것입니다.`,
      
      '수': `지혜와 직감의 수(水) 기운이 이번 달 당신의 연애운에 깊이 있는 변화를 가져올 것입니다. 표면적인 만남보다는 정신적인 교감과 영혼의 만남을 추구하게 되는 한 달입니다. 직감력이 예민해지고 상대방의 진심을 꿰뚫어 보는 능력이 뛰어난 시기이므로, 마음의 소리에 귀 기울이며 연애에 임하세요.

연인이 있는 분들은 이번 달 관계의 깊이가 한층 더해질 것입니다. 서로의 내면을 더 깊이 이해하게 되고, 정신적인 유대감이 강해질 것입니다. 깊이 있는 대화를 나누거나, 함께 명상이나 요가 같은 정신적인 활동을 하는 것이 관계 발전에 도움이 될 것입니다. 이번 달에는 상대방의 숨겨진 면이나 진심을 발견할 수 있는 기회가 많아질 것입니다. 때로는 감정의 기복이 있을 수 있지만, 이를 통해 서로를 더욱 깊이 이해하게 될 것입니다.

솔로인 분들에게는 이번 달 운명적인 만남이 기다리고 있을 수 있습니다. 예상치 못한 곳에서, 예상치 못한 방식으로 특별한 사람을 만날 가능성이 높습니다. 첫 만남에서부터 묘한 끌림이나 데자뷰 같은 느낌을 받을 수 있으니, 이런 직감을 무시하지 마세요. 물가나 조용한 카페, 도서관 같은 차분한 분위기의 장소에서 좋은 만남이 있을 것입니다. 이번 달 하순경에는 깊이 있는 대화를 통해 서로의 마음을 확인할 수 있는 기회가 찾아올 것입니다.`
    };
    return monthlyFortunes[element] || monthlyFortunes['목'];
  };

  const getDetailedYearlyFortune = (element: string) => {
    const yearlyFortunes = {
      '목': `${currentYear}년은 목(木)의 성장과 발전 에너지가 당신의 연애운에 지속적으로 영향을 미치는 한 해입니다. 새로운 시작과 변화의 기운이 가득한 해로, 연애에 있어서도 중요한 전환점들을 맞이하게 될 것입니다. 올해는 특히 자기계발과 성장을 통해 더욱 매력적인 사람이 되어, 이상적인 파트너를 만날 가능성이 높은 해입니다.

연초부터 3월까지는 새로운 인연을 만나거나 기존 관계에 활력을 불어넣을 수 있는 시기입니다. 4월부터 6월까지는 관계의 발전과 성숙이 이루어지는 시기로, 연인이 있는 분들은 더욱 깊은 사랑을 확인하게 될 것입니다. 7월부터 9월까지는 약간의 시련이나 갈등이 있을 수 있지만, 이를 통해 서로를 더욱 잘 이해하게 되는 계기가 될 것입니다. 10월부터 연말까지는 관계의 안정화와 미래에 대한 구체적인 계획을 세우는 시기가 될 것입니다.

솔로인 분들에게는 올해가 인생의 반려자를 만날 수 있는 중요한 해가 될 것입니다. 특히 봄과 가을에 좋은 인연이 많이 찾아올 것이며, 그 중에서도 가을에 만나는 사람과는 장기적인 관계로 발전할 가능성이 매우 높습니다. 올해는 외모보다는 내면의 성숙함과 지적인 매력이 더욱 빛을 발하는 해이므로, 꾸준한 자기계발과 학습을 통해 자신을 발전시켜 나가세요. 연말경에는 중요한 결정을 내려야 하는 상황이 올 수 있으니, 신중하게 판단하시기 바랍니다.`,
      
      '화': `${currentYear}년은 화(火)의 열정과 에너지가 당신의 연애운을 뜨겁게 달구는 한 해입니다. 매력이 절정에 달하고 주변의 관심을 한 몸에 받게 되는 해로, 연애에 있어서 주도적인 역할을 하며 원하는 것을 이룰 수 있는 시기입니다. 올해는 특히 적극적이고 열정적인 접근이 좋은 결과를 가져올 것입니다.

연초부터 여름까지는 새로운 만남과 로맨스가 가득한 시기가 될 것입니다. 여러 명의 이성으로부터 관심을 받을 가능성이 높으며, 그 중에서 진정한 사랑을 찾아야 하는 행복한 고민을 하게 될 것입니다. 여름철에는 휴가나 여행을 통해 특별한 인연을 만날 수 있으니, 적극적으로 새로운 환경에 노출되어 보세요. 가을에는 관계의 깊이가 더해지고, 겨울에는 따뜻한 사랑으로 한 해를 마무리하게 될 것입니다.

연인이 있는 분들은 올해 관계에 새로운 활력이 불어넣어질 것입니다. 함께 새로운 도전을 하거나 모험을 떠나는 것이 관계 발전에 큰 도움이 될 것입니다. 때로는 열정이 지나쳐 작은 갈등이 생길 수 있지만, 이는 서로를 더 잘 알아가는 과정이므로 너무 걱정하지 마세요. 올해 말경에는 두 사람의 관계가 한층 더 성숙하고 안정적인 모습을 보일 것입니다. 중요한 것은 상대방에 대한 배려와 이해를 잃지 않는 것입니다.`,
      
      '토': `${currentYear}년은 토(土)의 안정과 신뢰 에너지가 당신의 연애운에 든든한 기반을 제공하는 한 해입니다. 급작스러운 변화보다는 차근차근 관계를 쌓아가며, 진실하고 성실한 사랑을 추구하게 되는 해입니다. 올해는 특히 장기적인 관점에서 연애를 바라보며, 결혼이나 동거 등 안정적인 관계로의 발전을 고려하게 될 것입니다.

올해 상반기에는 기존 관계의 안정화가 이루어지거나, 새로운 인연과의 만남에서도 신중하고 진중한 접근을 하게 될 것입니다. 여름철에는 가족이나 친구들의 소개를 통해 좋은 사람을 만날 가능성이 높으며, 첫 만남에서부터 편안함과 신뢰감을 느낄 수 있을 것입니다. 가을에는 관계가 한층 더 깊어지고, 겨울에는 미래에 대한 구체적인 계획을 세우게 될 것입니다.

연인이 있는 분들에게는 올해가 관계의 결실을 맺는 해가 될 수 있습니다. 결혼, 약혼, 동거 등 중요한 결정을 내리기에 좋은 시기이며, 서로의 가족들과도 좋은 관계를 맺을 수 있을 것입니다. 일상 속에서 소소한 행복을 찾아가며, 서로에 대한 이해와 배려가 깊어질 것입니다. 솔로인 분들은 올해 만나는 사람과 천천히 시간을 두고 관계를 발전시켜 나가세요. 성급하게 서두르기보다는 서로를 충분히 알아가는 시간을 갖는 것이 중요합니다.`,
      
      '금': `${currentYear}년은 금(金)의 품격과 완벽함이 당신의 연애운을 우아하게 이끌어가는 한 해입니다. 세련되고 고급스러운 만남과 관계가 주를 이루며, 질 높은 연애를 추구하게 되는 해입니다. 올해는 특히 외적인 아름다움과 내적인 성숙함이 조화를 이루어, 이상적인 파트너를 만날 가능성이 높은 해입니다.

연초부터 봄까지는 자신을 가꾸고 발전시키는 시기로, 이 시기의 노력이 연중 내내 좋은 결과를 가져올 것입니다. 여름에는 문화적인 활동이나 고급스러운 장소에서의 만남을 통해 특별한 인연을 만날 수 있을 것입니다. 가을에는 관계의 품격이 한층 더 높아지고, 겨울에는 서로의 가치관과 취향을 공유하며 깊은 정신적 교감을 나누게 될 것입니다.

연인이 있는 분들은 올해 관계가 한층 더 세련되고 성숙해질 것입니다. 함께 문화생활을 즐기거나, 새로운 취미를 개발하는 것이 관계 발전에 도움이 될 것입니다. 서로에 대한 존중과 배려가 깊어지며, 정신적인 동반자로서의 관계가 강화될 것입니다. 솔로인 분들은 올해 이상형에 가까운 사람과의 만남이 예상됩니다. 첫 인상이 매우 중요한 해이므로, 항상 최선의 모습을 보여줄 수 있도록 준비하세요. 올해 만나는 사람과는 장기적인 관계로 발전할 가능성이 매우 높습니다.`,
      
      '수': `${currentYear}년은 수(水)의 지혜와 직감이 당신의 연애운에 깊이 있는 변화를 가져오는 한 해입니다. 표면적인 만남보다는 정신적인 교감과 영혼의 만남을 추구하게 되며, 운명적인 인연을 만날 가능성이 높은 해입니다. 올해는 특히 직감력이 예민해지고 상대방의 진심을 꿰뚫어 보는 능력이 뛰어난 시기입니다.

올해 전반기에는 예상치 못한 만남이나 우연한 인연이 많이 찾아올 것입니다. 이런 만남들 중에서 특별한 느낌을 주는 사람이 있다면, 그 직감을 믿고 관계를 발전시켜 나가세요. 여름철에는 감정의 기복이 있을 수 있지만, 이를 통해 자신의 진정한 마음을 발견하게 될 것입니다. 가을에는 깊이 있는 관계가 형성되고, 겨울에는 영혼의 동반자를 만날 수 있는 기회가 찾아올 것입니다.

연인이 있는 분들은 올해 관계의 깊이가 한층 더해질 것입니다. 서로의 내면을 더 깊이 이해하게 되고, 정신적인 유대감이 강해질 것입니다. 때로는 감정적인 갈등이 있을 수 있지만, 이를 통해 서로를 더욱 깊이 알아가게 될 것입니다. 솔로인 분들은 올해 운명적인 만남을 경험할 가능성이 높습니다. 첫 만남에서부터 묘한 끌림이나 데자뷰 같은 느낌을 받을 수 있으니, 이런 직감을 무시하지 마세요. 올해는 마음의 소리에 귀 기울이며 자연스럽게 흘러가는 대로 연애에 임하는 것이 최선입니다.`
    };
    return yearlyFortunes[element] || yearlyFortunes['목'];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-red-800 to-yellow-700">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Heart className="text-pink-300 mr-2" size={32} />
            <h1 className="text-4xl font-bold text-white">연애 사주</h1>
            <Heart className="text-pink-300 ml-2" size={32} />
          </div>
          <p className="text-pink-200 text-lg">사랑의 운명을 알아보세요</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-full p-2 flex flex-wrap justify-center">
            <button
              onClick={() => setActiveTab('personal')}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center mr-2 ${
                activeTab === 'personal' 
                ? 'bg-white text-purple-900 shadow-lg' 
                : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              <Star className="mr-2" size={20} />
              내 사주
            </button>
            <button
              onClick={() => setActiveTab('compatibility')}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center mr-2 ${
                activeTab === 'compatibility' 
                ? 'bg-white text-purple-900 shadow-lg' 
                : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              <Users className="mr-2" size={20} />
              궁합
            </button>
            <button
              onClick={() => setActiveTab('today')}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center ${
                activeTab === 'today' 
                ? 'bg-white text-purple-900 shadow-lg' 
                : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              <Calendar className="mr-2" size={20} />
              오늘의 운세
            </button>
            <button
              onClick={() => setActiveTab('premium')}
              className={`px-6 py-3 rounded-full transition-all duration-300 flex items-center ${
                activeTab === 'premium' 
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white shadow-lg' 
                : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              <Crown className="mr-2" size={20} />
              프리미엄 사주
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {showDetailedFortune && result ? (
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {name ? `${name}님의 상세 연애운` : '상세 연애운'}
                </h2>
                <button
                  onClick={() => setShowDetailedFortune(false)}
                  className="text-pink-200 hover:text-white transition-colors duration-300"
                >
                  ← 돌아가기
                </button>
              </div>

              <div className={`bg-gradient-to-r ${elementColors[result.element]} p-6 rounded-2xl shadow-lg mb-8`}>
                <h3 className="text-2xl font-bold text-white mb-2">오행: {result.element}(五行)</h3>
                <p className="text-white opacity-90">행운의 색깔: {result.luckyColor}</p>
              </div>

              {/* Daily Fortune */}
              <div className="bg-white bg-opacity-15 backdrop-blur-md p-8 rounded-2xl mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Calendar className="mr-3" size={28} />
                  오늘의 연애운
                </h3>
                <p className="text-pink-200 text-lg mb-4 font-semibold">{todayString}</p>
                <div className="text-pink-100 leading-relaxed text-lg whitespace-pre-line">
                  {getDetailedDailyFortune(result.element)}
                </div>
              </div>

              {/* Monthly Fortune */}
              <div className="bg-white bg-opacity-15 backdrop-blur-md p-8 rounded-2xl mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Calendar className="mr-3" size={28} />
                  이번달 연애운
                </h3>
                <p className="text-pink-200 text-lg mb-4 font-semibold">{currentMonth}</p>
                <div className="text-pink-100 leading-relaxed text-lg whitespace-pre-line">
                  {getDetailedMonthlyFortune(result.element)}
                </div>
              </div>

              {/* Yearly Fortune */}
              <div className="bg-white bg-opacity-15 backdrop-blur-md p-8 rounded-2xl mb-8">
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                  <Calendar className="mr-3" size={28} />
                  {currentYear}년 연애운
                </h3>
                <p className="text-pink-200 text-lg mb-4 font-semibold">{currentYear}년 전체 운세</p>
                <div className="text-pink-100 leading-relaxed text-lg whitespace-pre-line">
                  {getDetailedYearlyFortune(result.element)}
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={() => setShowDetailedFortune(false)}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-8 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  메인으로 돌아가기
                </button>
              </div>
            </div>
          ) : (
            <>
          {activeTab === 'personal' && (
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">나의 연애 사주 분석</h2>
              
              {/* Name Input */}
              <div className="mb-6">
                <label className="block text-pink-200 mb-2 flex items-center">
                  <User className="mr-2" size={20} />
                  이름
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                />
              </div>

              <div className="mb-6">
                <label className="block text-white text-sm font-medium mb-3">성별</label>
                <div className="flex space-x-6">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="personalGender"
                      value="male"
                      checked={personalInfo.gender === 'male'}
                      onChange={(e) => setPersonalInfo({...personalInfo, gender: e.target.value})}
                      className="mr-2 text-pink-400 focus:ring-pink-400"
                    />
                    <span className="text-white">남성</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="personalGender"
                      value="female"
                      checked={personalInfo.gender === 'female'}
                      onChange={(e) => setPersonalInfo({...personalInfo, gender: e.target.value})}
                      className="mr-2 text-pink-400 focus:ring-pink-400"
                    />
                    <span className="text-white">여성</span>
                  </label>
                </div>
              </div>

              {/* Birth Date */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-pink-200 mb-2">태어난 연도</label>
                  <input
                    type="number"
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="1990"
                    className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-pink-200 mb-2">월</label>
                  <input
                    type="number"
                    value={birthMonth}
                    onChange={(e) => setBirthMonth(e.target.value)}
                    placeholder="12"
                    min="1"
                    max="12"
                    className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-pink-200 mb-2">일</label>
                  <input
                    type="number"
                    value={birthDay}
                    onChange={(e) => setBirthDay(e.target.value)}
                    placeholder="25"
                    min="1"
                    max="31"
                    className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Calendar Type */}
              <div className="mb-6">
                <label className="block text-pink-200 mb-3">달력 종류</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setIsLunar(false)}
                    className={`flex items-center px-4 py-2 rounded-xl transition-all duration-300 ${
                      !isLunar 
                      ? 'bg-white bg-opacity-30 text-white' 
                      : 'bg-white bg-opacity-10 text-pink-200 hover:bg-white hover:bg-opacity-20'
                    }`}
                  >
                    <Sun className="mr-2" size={20} />
                    양력
                  </button>
                  <button
                    onClick={() => setIsLunar(true)}
                    className={`flex items-center px-4 py-2 rounded-xl transition-all duration-300 ${
                      isLunar 
                      ? 'bg-white bg-opacity-30 text-white' 
                      : 'bg-white bg-opacity-10 text-pink-200 hover:bg-white hover:bg-opacity-20'
                    }`}
                  >
                    <Moon className="mr-2" size={20} />
                    음력
                  </button>
                </div>
              </div>

              {/* Birth Time */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-pink-200 flex items-center">
                    <Clock className="mr-2" size={20} />
                    태어난 시간
                  </label>
                  <label className="flex items-center text-pink-200">
                    <input
                      type="checkbox"
                      checked={timeUnknown}
                      onChange={(e) => setTimeUnknown(e.target.checked)}
                      className="mr-2 rounded"
                    />
                    시간 모름
                  </label>
                </div>
                
                {!timeUnknown && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <input
                        type="number"
                        value={birthHour}
                        onChange={(e) => setBirthHour(e.target.value)}
                        placeholder="시 (0-23)"
                        min="0"
                        max="23"
                        className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        value={birthMinute}
                        onChange={(e) => setBirthMinute(e.target.value)}
                        placeholder="분 (0-59)"
                        min="0"
                        max="59"
                        className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-pink-200 border border-pink-300 focus:border-pink-400 focus:outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handlePersonalAnalysis}
                disabled={!personalInfo.name || !personalInfo.birthDate || !personalInfo.gender}
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold py-4 px-6 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {name ? `${name}님의 상세 연애 사주 보기` : '내 상세 연애 사주 보기'} ✨
              </button>
            </div>
          )}

          {activeTab === 'compatibility' && (
            <>
              {!showCompatibilityResult ? (
                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
                  <h2 className="text-2xl font-bold text-white mb-6 text-center">궁합 분석</h2>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-white mb-4">나의 정보</h3>
                      <input
                        type="text"
                        placeholder="이름"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="number"
                          placeholder="년도"
                          value={birthYear}
                          onChange={(e) => setBirthYear(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <input
                          type="number"
                          placeholder="월"
                          value={birthMonth}
                          onChange={(e) => setBirthMonth(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <input
                          type="number"
                          placeholder="일"
                          value={birthDay}
                          onChange={(e) => setBirthDay(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center text-white">
                          <input
                            type="radio"
                            name="calendar"
                            value="solar"
                            checked={!isLunar}
                            onChange={() => setIsLunar(false)}
                            className="mr-2"
                          />
                          양력
                        </label>
                        <label className="flex items-center text-white">
                          <input
                            type="radio"
                            name="calendar"
                            value="lunar"
                            checked={isLunar}
                            onChange={() => setIsLunar(true)}
                            className="mr-2"
                          />
                          음력
                        </label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="timeUnknown"
                          checked={timeUnknown}
                          onChange={(e) => setTimeUnknown(e.target.checked)}
                          className="rounded"
                        />
                        <label htmlFor="timeUnknown" className="text-white text-sm">시간 모름</label>
                      </div>

                      {!timeUnknown && (
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            placeholder="시 (0-23)"
                            value={birthHour}
                            onChange={(e) => setBirthHour(e.target.value)}
                            min="0"
                            max="23"
                            className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                          />
                          <input
                            type="number"
                            placeholder="분 (0-59)"
                            value={birthMinute}
                            onChange={(e) => setBirthMinute(e.target.value)}
                            min="0"
                            max="59"
                            className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                          />
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-white mb-4">상대방 정보</h3>
                      <input
                        type="text"
                        placeholder="상대방 이름"
                        value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        className="w-full p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="number"
                          placeholder="년도"
                          value={partnerYear}
                          onChange={(e) => setPartnerYear(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <input
                          type="number"
                          placeholder="월"
                          value={partnerMonth}
                          onChange={(e) => setPartnerMonth(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                        <input
                          type="number"
                          placeholder="일"
                          value={partnerDay}
                          onChange={(e) => setPartnerDay(e.target.value)}
                          className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <label className="flex items-center text-white">
                          <input
                            type="radio"
                            name="partnerCalendar"
                            value="solar"
                            checked={!partnerIsLunar}
                            onChange={() => setPartnerIsLunar(false)}
                            className="mr-2"
                          />
                          양력
                        </label>
                        <label className="flex items-center text-white">
                          <input
                            type="radio"
                            name="partnerCalendar"
                            value="lunar"
                            checked={partnerIsLunar}
                            onChange={() => setPartnerIsLunar(true)}
                            className="mr-2"
                          />
                          음력
                        </label>
                      </div>

                      <div className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id="partnerTimeUnknown"
                          checked={partnerTimeUnknown}
                          onChange={(e) => setPartnerTimeUnknown(e.target.checked)}
                          className="rounded"
                        />
                        <label htmlFor="partnerTimeUnknown" className="text-white text-sm">시간 모름</label>
                      </div>

                      {!partnerTimeUnknown && (
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            placeholder="시 (0-23)"
                            value={partnerHour}
                            onChange={(e) => setPartnerHour(e.target.value)}
                            min="0"
                            max="23"
                            className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                          />
                          <input
                            type="number"
                            placeholder="분 (0-59)"
                            value={partnerMinute}
                            onChange={(e) => setPartnerMinute(e.target.value)}
                            min="0"
                            max="59"
                            className="p-3 rounded-xl bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-pink-400"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={analyzeCompatibility}
                    className="w-full mt-8 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:from-pink-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    <Heart className="inline-block mr-2" size={20} />
                    궁합 분석하기
                  </button>
                </div>
              ) : (
                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-white">상세 궁합 분석</h2>
                    <button
                      onClick={() => setShowCompatibilityResult(false)}
                      className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-xl hover:bg-opacity-30 transition-all duration-300"
                    >
                      <ArrowLeft className="inline-block mr-2" size={16} />
                      돌아가기
                    </button>
                  </div>

                  {(() => {
                    const myElement = calculateSaju(birthYear, birthMonth, birthDay, timeUnknown ? undefined : birthHour, timeUnknown ? undefined : birthMinute).element;
                    const partnerElement = calculateSaju(partnerYear, partnerMonth, partnerDay, partnerTimeUnknown ? undefined : partnerHour, partnerTimeUnknown ? undefined : partnerMinute).element;
                    const analysis = getCompatibilityAnalysis(myElement, partnerElement, name, partnerName);
                    
                    return (
                      <div className="space-y-6">
                        <div className="text-center mb-8">
                          <h3 className="text-xl font-bold text-white mb-2">
                            {name}님({myElement}) ♥ {partnerName}님({partnerElement})
                          </h3>
                          <div className="flex items-center justify-center space-x-2">
                            <Heart className="text-pink-400" size={20} />
                            <span className="text-white text-lg">궁합 분석 결과</span>
                            <Heart className="text-pink-400" size={20} />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="bg-white bg-opacity-5 rounded-2xl p-6">
                            <h4 className="text-lg font-bold text-pink-300 mb-3 flex items-center">
                              <User className="mr-2" size={18} />
                              {name}님의 성향
                            </h4>
                            <p className="text-white text-sm leading-relaxed">{analysis.myTendency}</p>
                          </div>

                          <div className="bg-white bg-opacity-5 rounded-2xl p-6">
                            <h4 className="text-lg font-bold text-purple-300 mb-3 flex items-center">
                              <User className="mr-2" size={18} />
                              {partnerName}님의 성향
                            </h4>
                            <p className="text-white text-sm leading-relaxed">{analysis.partnerTendency}</p>
                          </div>

                          <div className="bg-white bg-opacity-5 rounded-2xl p-6">
                            <h4 className="text-lg font-bold text-pink-300 mb-3 flex items-center">
                              <Heart className="mr-2" size={18} />
                              {name}님의 연애 스타일
                            </h4>
                            <p className="text-white text-sm leading-relaxed">{analysis.myLoveStyle}</p>
                          </div>

                          <div className="bg-white bg-opacity-5 rounded-2xl p-6">
                            <h4 className="text-lg font-bold text-purple-300 mb-3 flex items-center">
                              <Heart className="mr-2" size={18} />
                              {partnerName}님의 연애 스타일
                            </h4>
                            <p className="text-white text-sm leading-relaxed">{analysis.partnerLoveStyle}</p>
                          </div>
                        </div>

                        <div className="bg-gradient-to-r from-pink-500 to-purple-600 bg-opacity-20 rounded-2xl p-6 mt-6">
                          <h4 className="text-xl font-bold text-white mb-4 text-center flex items-center justify-center">
                            <Sparkles className="mr-2" size={20} />
                            두 분의 궁합 분석
                            <Sparkles className="ml-2" size={20} />
                          </h4>
                          <p className="text-white leading-relaxed text-center">{analysis.compatibility}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </>
          )}

          {activeTab === 'today' && (
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl text-center">
              <h2 className="text-2xl font-bold text-white mb-6">오늘의 연애 운세</h2>
              
              <div className="mb-8">
                <div className="text-6xl mb-4">🌟</div>
                <p className="text-white text-lg font-semibold mb-2">
                  {todayString}
                </p>
                <p className="text-pink-200 text-sm opacity-75">
                  매일 새로운 운세로 업데이트됩니다
                </p>
              </div>

              <div className="bg-white bg-opacity-15 backdrop-blur-md p-8 rounded-2xl mb-8">
                <p className="text-pink-100 text-lg leading-relaxed">
                  {getTodayFortune()}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white bg-opacity-10 p-6 rounded-xl">
                  <div className="text-3xl mb-3">💖</div>
                  <div className="text-pink-200 text-sm mb-2">연애 운</div>
                  <div className="text-white font-bold text-lg">★★★★☆</div>
                </div>
                <div className="bg-white bg-opacity-10 p-6 rounded-xl">
                  <div className="text-3xl mb-3">🌸</div>
                  <div className="text-pink-200 text-sm mb-2">매력 운</div>
                  <div className="text-white font-bold text-lg">★★★★★</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'premium' && (
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 shadow-2xl">
              {!isPremiumUser ? (
                <>
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full mb-4">
                      <Crown className="text-white" size={40} />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-4">프리미엄 연애 사주</h2>
                    <p className="text-pink-200 text-lg">더 정확하고 상세한 사주 분석을 경험해보세요</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* 무료 버전 */}
                    <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-pink-300">
                      <div className="text-center mb-6">
                        <Star className="text-pink-300 mx-auto mb-3" size={32} />
                        <h3 className="text-xl font-bold text-white mb-2">무료 버전</h3>
                        <div className="text-3xl font-bold text-pink-200 mb-4">₩0</div>
                      </div>
                      <ul className="space-y-3 mb-6">
                        <li className="flex items-center text-pink-200">
                          <Check className="text-green-400 mr-3" size={16} />
                          기본 사주 분석
                        </li>
                        <li className="flex items-center text-pink-200">
                          <Check className="text-green-400 mr-3" size={16} />
                          간단한 궁합 분석
                        </li>
                        <li className="flex items-center text-pink-200">
                          <Check className="text-green-400 mr-3" size={16} />
                          오늘의 운세
                        </li>
                        <li className="flex items-center text-gray-400">
                          <span className="text-red-400 mr-3">✕</span>
                          상세 운세 (제한적)
                        </li>
                        <li className="flex items-center text-gray-400">
                          <span className="text-red-400 mr-3">✕</span>
                          전문가 해석
                        </li>
                      </ul>
                      <button className="w-full bg-gray-600 text-white py-3 rounded-xl cursor-not-allowed">
                        현재 사용 중
                      </button>
                    </div>

                    {/* 프리미엄 버전 */}
                    <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-6 border-2 border-yellow-300 relative overflow-hidden">
                      <div className="absolute top-0 right-0 bg-red-500 text-white px-3 py-1 text-sm font-bold transform rotate-12 translate-x-2 -translate-y-1">
                        인기!
                      </div>
                      <div className="text-center mb-6">
                        <Crown className="text-white mx-auto mb-3" size={32} />
                        <h3 className="text-xl font-bold text-white mb-2">프리미엄</h3>
                        <div className="text-3xl font-bold text-white mb-1">₩9,900</div>
                        <div className="text-sm text-yellow-100">일회성 결제</div>
                      </div>
                      <ul className="space-y-3 mb-6">
                        <li className="flex items-center text-white">
                          <Check className="text-green-200 mr-3" size={16} />
                          모든 무료 기능 포함
                        </li>
                        <li className="flex items-center text-white">
                          <Zap className="text-yellow-200 mr-3" size={16} />
                          상세한 일/월/년 운세
                        </li>
                        <li className="flex items-center text-white">
                          <Sparkles className="text-yellow-200 mr-3" size={16} />
                          전문가 해석 및 조언
                        </li>
                        <li className="flex items-center text-white">
                          <Gift className="text-yellow-200 mr-3" size={16} />
                          맞춤형 연애 가이드
                        </li>
                        <li className="flex items-center text-white">
                          <Heart className="text-pink-200 mr-3" size={16} />
                          궁합 상세 분석
                        </li>
                      </ul>
                      <button 
                        onClick={handlePremiumPurchase}
                        className="w-full bg-white text-yellow-600 font-bold py-3 rounded-xl hover:bg-yellow-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
                      >
                        프리미엄 구매하기
                      </button>
                    </div>
                  </div>

                  {/* 프리미엄 특별 혜택 */}
                  <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-8 mb-8">
                    <h3 className="text-2xl font-bold text-white mb-6 text-center">프리미엄만의 특별 혜택</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-purple-400 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Sparkles className="text-white" size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">전문가 해석</h4>
                        <p className="text-pink-200 text-sm">20년 경력의 사주 전문가가 직접 해석한 상세한 분석을 제공합니다.</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-pink-400 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Heart className="text-white" size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">맞춤형 조언</h4>
                        <p className="text-pink-200 text-sm">당신만을 위한 개인화된 연애 조언과 실용적인 팁을 제공합니다.</p>
                      </div>
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-blue-400 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Zap className="text-white" size={24} />
                        </div>
                        <h4 className="text-lg font-bold text-white mb-2">실시간 업데이트</h4>
                        <p className="text-pink-200 text-sm">매일 업데이트되는 상세한 운세와 특별한 날의 연애 조언을 받아보세요.</p>
                      </div>
                    </div>
                  </div>

                  {/* 고객 후기 */}
                  <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-8 mb-8">
                    <h3 className="text-2xl font-bold text-white mb-6 text-center">고객 후기</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-white bg-opacity-10 p-6 rounded-xl">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full flex items-center justify-center mr-4">
                            <span className="text-white font-bold">김</span>
                          </div>
                          <div>
                            <div className="text-white font-bold">김○○님</div>
                            <div className="text-yellow-300">★★★★★</div>
                          </div>
                        </div>
                        <p className="text-pink-100 text-sm leading-relaxed">
                          "프리미엄 사주를 보고 정말 놀랐어요! 제 성격과 연애 스타일이 정확히 맞아떨어져서 소름이 돋았습니다. 덕분에 현재 연인과 더 좋은 관계를 유지하고 있어요."
                        </p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-6 rounded-xl">
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mr-4">
                            <span className="text-white font-bold">이</span>
                          </div>
                          <div>
                            <div className="text-white font-bold">이○○님</div>
                            <div className="text-yellow-300">★★★★★</div>
                          </div>
                        </div>
                        <p className="text-pink-100 text-sm leading-relaxed">
                          "무료 버전도 좋았지만 프리미엄은 정말 차원이 달라요. 상세한 분석과 조언 덕분에 이상형을 만날 수 있었고, 지금은 행복한 연애를 하고 있습니다!"
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* FAQ */}
                  <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-white mb-6 text-center">자주 묻는 질문</h3>
                    <div className="space-y-4">
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <h4 className="text-white font-bold mb-2">Q. 프리미엄 결제는 한 번만 하면 되나요?</h4>
                        <p className="text-pink-200 text-sm">A. 네, 일회성 결제로 평생 프리미엄 기능을 이용하실 수 있습니다.</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <h4 className="text-white font-bold mb-2">Q. 무료 버전과 어떤 차이가 있나요?</h4>
                        <p className="text-pink-200 text-sm">A. 프리미엄은 전문가 해석, 상세한 운세, 맞춤형 조언 등 훨씬 깊이 있는 분석을 제공합니다.</p>
                      </div>
                      <div className="bg-white bg-opacity-10 p-4 rounded-xl">
                        <h4 className="text-white font-bold mb-2">Q. 환불이 가능한가요?</h4>
                        <p className="text-pink-200 text-sm">A. 결제 후 7일 이내에 만족하지 않으시면 100% 환불해드립니다.</p>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center mb-8">
                    <Crown className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-white mb-4">프리미엄 컨텐츠</h2>
                    <p className="text-white text-lg opacity-90">축하합니다! 프리미엄 회원이 되셨습니다 🎉</p>
                  </div>

                  {/* 프리미엄 컨텐츠 메뉴 */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <button
                      onClick={() => setShowPremiumContent('detailed-fortune')}
                      className="bg-gradient-to-br from-purple-500 to-pink-500 p-6 rounded-2xl text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                    >
                      <Calendar className="w-12 h-12 mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2">상세 운세</h3>
                      <p className="opacity-90">이번달, 올해 연애운세</p>
                    </button>
                    
                    <button
                      onClick={() => setShowPremiumContent('love-destiny')}
                      className="bg-gradient-to-br from-red-500 to-pink-500 p-6 rounded-2xl text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                    >
                      <Heart className="w-12 h-12 mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2">인연 운세</h3>
                      <p className="opacity-90">좋아하는 사람과의 인연</p>
                    </button>
                  </div>

                  {/* 프리미엄 컨텐츠 표시 */}
                  {showPremiumContent === 'detailed-fortune' && (
                    <div className="mt-8 bg-white bg-opacity-20 rounded-2xl p-6">
                      <button
                        onClick={() => setShowPremiumContent(false)}
                        className="mb-4 text-white opacity-70 hover:opacity-100"
                      >
                        ← 돌아가기
                      </button>
                      <h3 className="text-2xl font-bold text-white mb-6">상세 연애 운세</h3>
                      
                      <div className="space-y-6">
                        <div className="bg-white bg-opacity-20 rounded-xl p-4">
                          <h4 className="text-xl font-bold text-white mb-3">이번달 연애운 ({today.getMonth() + 1}월)</h4>
                          <p className="text-white opacity-90 leading-relaxed">
                            이번 달은 당신에게 특별한 연애의 기회가 찾아올 시기입니다. 특히 {today.getMonth() + 1}월 중순 이후부터는 새로운 만남의 가능성이 높아지며, 기존에 관심 있던 사람과의 관계가 한 단계 발전할 수 있는 절호의 기회가 될 것입니다. 
                             
                            당신의 매력이 최고조에 달하는 시기로, 평소보다 자신감 있게 행동하는 것이 좋습니다. 특히 주말이나 저녁 시간대에 좋은 인연을 만날 확률이 높으니, 적극적으로 사교 활동에 참여해보세요. 
                            
                            하지만 {today.getMonth() + 1}월 말경에는 약간의 오해나 갈등이 생길 수 있으니, 상대방의 말을 끝까지 들어주고 이해하려는 자세가 중요합니다. 진정성 있는 대화를 통해 더욱 깊은 관계로 발전할 수 있을 것입니다.
                          </p>
                        </div>
                        
                        <div className="bg-white bg-opacity-20 rounded-xl p-4">
                          <h4 className="text-xl font-bold text-white mb-3">올해 연애운 ({currentYear}년)</h4>
                          <p className="text-white opacity-90 leading-relaxed">
                            {currentYear}년은 당신에게 있어 연애 운세가 전반적으로 상승하는 해입니다. 특히 봄과 가을에 큰 변화와 기회가 찾아올 것으로 예상됩니다. 
                            
                            상반기에는 새로운 사람들과의 만남이 활발해지며, 그 중에서 특별한 인연을 만날 가능성이 높습니다. 하반기로 갈수록 기존 관계가 더욱 안정되고 깊어지는 시기가 될 것입니다.
                            
                            올해는 특히 자기계발과 내면의 성장에 집중하는 것이 연애운 상승의 열쇠가 될 것입니다. 새로운 취미나 관심사를 통해 만나는 사람들 중에서 운명적인 인연을 발견할 수 있습니다. 
                            
                            다만 여름철에는 감정의 기복이 클 수 있으니, 차분하고 신중한 판단을 하는 것이 중요합니다. 전체적으로는 매우 긍정적인 연애운을 가진 한 해가 될 것입니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {showPremiumContent === 'love-destiny' && (
                    <div className="mt-8 bg-white bg-opacity-20 rounded-2xl p-6">
                      <button
                        onClick={() => setShowPremiumContent(false)}
                        className="mb-4 text-white opacity-70 hover:opacity-100"
                      >
                        ← 돌아가기
                      </button>
                      <h3 className="text-2xl font-bold text-white mb-6">좋아하는 사람과의 인연</h3>
                      
                      <div className="space-y-6">
                        <div className="bg-white bg-opacity-20 rounded-xl p-4">
                          <h4 className="text-xl font-bold text-white mb-3">현재 인연의 흐름</h4>
                          <p className="text-white opacity-90 leading-relaxed">
                            현재 당신이 마음에 두고 있는 그 사람과의 인연은 매우 특별한 의미를 가지고 있습니다. 두 사람 사이에는 보이지 않는 강한 끌림이 존재하며, 이는 단순한 호감을 넘어선 깊은 차원의 연결고리입니다.
                            
                            최근 들어 상대방도 당신에 대해 관심을 보이기 시작했을 것입니다. 작은 신호들을 놓치지 마세요. 우연한 만남이나 메시지, 시선의 교환 등이 모두 긍정적인 신호입니다.
                            
                            하지만 서두르지 마세요. 이 인연은 천천히 익어가는 과일과 같아서, 적절한 시기를 기다리는 것이 중요합니다. 너무 급하게 마음을 표현하기보다는 자연스럽게 관계를 발전시켜 나가는 것이 좋습니다.
                          </p>
                        </div>
                        
                        <div className="bg-white bg-opacity-20 rounded-xl p-4">
                          <h4 className="text-xl font-bold text-white mb-3">앞으로의 전개 예상</h4>
                          <p className="text-white opacity-90 leading-relaxed">
                            앞으로 2-3개월 내에 두 사람의 관계에 중요한 전환점이 찾아올 것입니다. 특히 다음 달 중순경에는 서로의 진심을 확인할 수 있는 기회가 생길 것으로 보입니다.
                            
                            상대방은 당신의 진정성과 따뜻함에 점점 더 끌리고 있습니다. 당신이 보여주는 작은 배려와 관심이 상대방의 마음을 움직이고 있으니, 지금처럼 자연스럽고 진실된 모습을 보여주세요.
                            
                            올 가을경에는 두 사람의 관계가 한층 더 깊어질 가능성이 높습니다. 함께하는 시간이 늘어나고, 서로에 대해 더 많은 것을 알게 되면서 특별한 감정이 싹틀 것입니다. 
                            
                            다만 중간에 작은 오해나 갈등이 있을 수 있지만, 이는 오히려 두 사람이 더 가까워지는 계기가 될 것입니다. 솔직한 대화를 통해 모든 것이 해결될 것이니 걱정하지 마세요.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-pink-200 opacity-75">
            ✨ 사랑은 운명이지만, 행복은 선택입니다 ✨
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;