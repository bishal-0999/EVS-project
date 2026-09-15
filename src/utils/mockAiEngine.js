// EcoGen Mock AI Generation Engine with Multilingual & Social Platform Content

export const generateEcoContent = async ({
  topic = 'Plastic Pollution',
  customTopic = '',
  targetAudience = 'College Students',
  language = 'English',
  contentType = 'Social Media Post',
  tone = 'Educational',
  customInstructions = ''
}) => {
  await new Promise(resolve => setTimeout(resolve, 600));

  const effectiveTopic = topic === 'Custom Topic' ? (customTopic.trim() || 'Environmental Conservation') : topic;

  if (language === 'Hindi') {
    return generateHindiContent(effectiveTopic, targetAudience, contentType, tone);
  } else if (language === 'Kannada') {
    return generateKannadaContent(effectiveTopic, targetAudience, contentType, tone);
  } else if (language === 'Telugu') {
    return generateTeluguContent(effectiveTopic, targetAudience, contentType, tone);
  } else if (language === 'Tamil') {
    return generateTamilContent(effectiveTopic, targetAudience, contentType, tone);
  } else if (language === 'Assamese') {
    return generateAssameseContent(effectiveTopic, targetAudience, contentType, tone);
  } else {
    return generateEnglishContent(effectiveTopic, targetAudience, contentType, tone);
  }
};

/**
 * Mock generator for platform-specific social media posts (Instagram, LinkedIn, X, WhatsApp)
 */
export const generateMockSocialPlatforms = async ({
  topic = 'Plastic Pollution',
  audience = 'College Students',
  language = 'English',
  tone = 'Motivational'
}) => {
  await new Promise(resolve => setTimeout(resolve, 650));

  const cleanTopic = topic.trim() || 'Environmental Action';

  if (language === 'Hindi') {
    return {
      instagram: {
        caption: `🌿✨ प्लास्टिक को कहें 'ना', पृथ्वी को दें नया जीवन! 🌍\n\nकॉलेज कैंटीन हो या हमारा कमरा, प्लास्टिक कचरा हमारी नदियों और महासागरों को दमघोंटू बना रहा है।\n\n📌 3 सरल हरित कदम:\n1️⃣ अपनी रीयूज़ेबल स्टील की बोतल साथ रखें।\n2️⃣ प्लास्टिक स्ट्रॉ और थैलियों का बहिष्कार करें।\n3️⃣ दोस्तों के साथ मिलकर कैंपस क्लीन-अप ड्राइव चलाएं!\n\n👇 क्या आप आज प्लास्टिक छोड़ने का संकल्प लेते हैं? कमेंट में 💚 लिखें!`,
        shortMessage: `बदलाव की शुरुआत आपसे है! प्लास्टिक-मुक्त कल के लिए आज ही पहला कदम उठाएं।`,
        callToAction: `इस पोस्ट को अपनी स्टोरी में शेयर करें और 3 दोस्तों को टैग करें!`,
        hashtags: ['#प्लास्टिक_प्रदूषण_रोकें', '#EcoGenAI', '#स्वच्छभारत', '#हरितक्रांति', '#SaveEnvironment']
      },
      linkedin: {
        caption: `पर्यावरणीय स्थिरता केवल एक विचार नहीं, बल्कि हमारे भविष्य की सबसे बड़ी आवश्यकता है।\n\nहाल के अध्ययनों के अनुसार, ${cleanTopic} जैसे पर्यावरणीय मुद्दे सीधे तौर पर सार्वजनिक स्वास्थ्य, आर्थिक विकास और जैव विविधता को प्रभावित कर रहे हैं। शैक्षणिक संस्थानों और युवा पेशेवरों के रूप में, हमें सतत विकास लक्ष्यों (SDGs) को जमीनी स्तर पर लागू करने की दिशा में कार्य करना होगा।\n\nआइए, सक्रिय संवाद और ठोस कार्ययोजना के माध्यम से बदलाव के अग्रदूत बनें।`,
        shortMessage: `सतत विकास और ${cleanTopic} पर पेशेवर दृष्टिकोण।`,
        callToAction: `अपने संस्थान और कार्यस्थल में हरित नीतियों को लागू करने का संकल्प लें।`,
        hashtags: ['#Sustainability', '#Leadership', '#ClimateAction', '#EcoGenAI', '#SDG13']
      },
      x: {
        caption: `🚨 हर साल 80 लाख टन प्लास्टिक महासागरों में पहुँच रहा है! ${cleanTopic} के ख़िलाफ़ आवाज़ उठाना अब कोई विकल्प नहीं, ज़रूरत है। प्लास्टिक त्यागें, प्रकृति बचाएं! 🌎🌱 #BeatPlasticPollution #EcoGenAI`,
        shortMessage: `एकल-उपयोग प्लास्टिक पर पूर्ण विराम लगाएं।`,
        callToAction: `इस संदेश को री-ट्वीट करें और जागरूकता फैलाएं!`,
        hashtags: ['#ClimateAction', '#PlasticFree', '#EcoGenAI', '#ZeroWaste']
      },
      whatsapp: {
        caption: `🌱 *पर्यावरण जागरूकता संदेश: ${cleanTopic.toUpperCase()}*\n\nनमस्ते दोस्तों! 🙏\n\nक्या आप जानते हैं कि हमारी एक छोटी सी आदत धरती को बचा सकती है?\n\n• प्लास्टिक की जगह कपड़े के थैले अपनाएं\n• पानी और बिजली की बचत करें\n• अपने घर और कैंपस में पौधे लगाएं\n\n*धरती हमारी माँ है, इसे स्वच्छ और सुंदर बनाना हमारा कर्तव्य है!*\n\n👉 कृपया इस संदेश को अपने परिवार और दोस्तों के सभी ग्रुप्स में फॉरवर्ड करें।`,
        shortMessage: `पर्यावरण संरक्षण का पावन संदेश - आज ही अपनाएं!`,
        callToAction: `इस संदेश को कम से कम 5 व्हाट्सऐप ग्रुप्स में फॉरवर्ड करें।`,
        hashtags: ['#पर्यावरण_जागरूकता', '#हरित_भारत']
      }
    };
  }

  // Default English platforms
  return {
    instagram: {
      caption: `🌊 Stop the Tide on ${cleanTopic}! 🌿✨\n\nDid you know that everyday conscious choices can slash localized pollution by over 40%?\n\nHere is how you can spark real change on campus and beyond:\n🔹 Swap single-use plastics for durable steel alternatives\n🔹 Normalize waste segregation at source\n🔹 Rally your peers for weekend conservation cleanups\n\nSmall habits multiplied by millions of passionate students can reshape our biosphere! 💚\n\nDrop a 🌍 below if you are taking the green pledge this week!`,
      shortMessage: `Every conscious swap protects our planet. Act on ${cleanTopic} today!`,
      callToAction: `Save this post, tag 2 friends, and pledge one eco-friendly action today!`,
      hashtags: [`#${cleanTopic.replace(/\s+/g, '')}`, '#EcoGenAI', '#ClimateAction', '#SustainableLiving', '#ZeroWasteFuture', '#GenZForPlanet']
    },
    linkedin: {
      caption: `Addressing ${cleanTopic}: Why Environmental Literacy & Youth Innovation Are Key to Long-Term ESG Goals.\n\nEcosystem resilience is no longer an auxiliary discussion—it is fundamental to corporate governance, campus infrastructure, and societal well-being. By integrating circular economy principles and leveraging generative technologies like EcoGen AI, we empower the next generation of sustainability leaders to translate climate science into measurable grassroots impact.\n\nHow is your organization or academic institution championing measurable solutions for ${cleanTopic.toLowerCase()}?`,
      shortMessage: `Strategic environmental leadership on ${cleanTopic} for institutions and students.`,
      callToAction: `Share your insights in the comments and connect to collaborate on sustainability.`,
      hashtags: ['#Sustainability', '#ClimateAction', '#ESGLeadership', '#EcoGenAI', '#FutureOfWork']
    },
    x: {
      caption: `🚨 Unchecked ${cleanTopic.toLowerCase()} accelerates biodiversity loss across our biosphere. Small collective swaps yield massive impact. Refuse disposables, embrace renewables, protect tomorrow. 🌍⚡ #ActOnClimate #EcoGenAI`,
      shortMessage: `Real action on ${cleanTopic} begins with today's choices.`,
      callToAction: `Retweet to spread awareness across your network!`,
      hashtags: [`#${cleanTopic.replace(/[^\w]/g, '')}`, '#ClimateAction', '#EcoGenAI', '#NetZero']
    },
    whatsapp: {
      caption: `🌱 *URGENT ENVIRONMENTAL AWARENESS: ${cleanTopic.toUpperCase()}*\n\nHello everyone! 🌿\n\nOur environment needs our collective action today more than ever. Here is how we can make a difference right now:\n\n• *Reduce Waste:* Eliminate single-use disposables completely.\n• *Conserve:* Switch off standby power & optimize water usage.\n• *Inspire:* Plant native trees & share green habits with family.\n\n*"The greatest threat to our planet is the belief that someone else will save it."*\n\n👉 *Please forward this message to your friends, family, and group chats to keep the green momentum going!*`,
      shortMessage: `Important eco-action broadcast for our community.`,
      callToAction: `Forward this message to your WhatsApp family and student groups!`,
      hashtags: ['#EcoAwareness', '#GreenAction']
    }
  };
};

const generateEnglishContent = (topic, audience, contentType, tone) => {
  const titleMap = {
    'Awareness Article': `Protecting Our Future: A Comprehensive Guide to ${topic}`,
    'Educational Material': `Learning Module: Understanding ${topic} and Ecosystem Resilience`,
    'Poster Text': `Act on ${topic} Today: Preserve Tomorrow`,
    'Social Media Post': `🌍 Why ${topic} Demands Our Immediate Attention & Action`,
    'Environmental Tips': `7 Practical Daily Tips to Combat ${topic}`
  };

  const shortDescMap = {
    'Awareness Article': `An in-depth perspective on ${topic.toLowerCase()}, analyzing root causes, ecosystem impact, and collaborative solutions tailored for ${audience.toLowerCase()}.`,
    'Educational Material': `Structured educational content designed for ${audience.toLowerCase()} to develop critical environmental awareness and ecological stewardship.`,
    'Poster Text': `Punchy, high-impact headline and message designed for public awareness posters and digital campaign boards.`,
    'Social Media Post': `Engaging, viral-ready social media copy formatted with hashtags, targeted call-to-actions, and bite-sized insights.`,
    'Environmental Tips': `Actionable, everyday habits and eco-swaps for ${audience.toLowerCase()} to minimize environmental degradation.`
  };

  const mainContent = `Environmental balance is the cornerstone of human prosperity. When we examine **${topic}**, we uncover an urgent global challenge that directly impacts air quality, freshwater reserves, and biological habitats.

Over recent decades, unsustainable resource extraction and disposal patterns have accelerated ecosystem degradation. For **${audience.toLowerCase()}**, understanding this crisis is the first vital step. By bridging scientific insight with grassroots participation, we create lasting sustainable momentum.

From transitioning toward circular economic frameworks to championing community-led initiatives, our collective choices today will define the ecological vitality of future generations.`;

  return {
    title: titleMap[contentType] || `${topic} Awareness Guide`,
    shortDescription: shortDescMap[contentType] || `Awareness resource on ${topic}`,
    mainContent,
    keyFacts: [
      `Globally, issues surrounding ${topic.toLowerCase()} affect over 3.2 billion people directly or indirectly.`,
      `Adopting circular and sustainable solutions can reduce environmental damages by up to 45% by 2030.`,
      `Over 70% of ecological restoration depends on localized community participation and public awareness.`
    ],
    actionPoints: [
      `Conduct an immediate audit of daily consumption patterns relevant to ${topic.toLowerCase()}.`,
      `Participate in or organize local campus and neighborhood awareness drives.`,
      `Support policy initiatives aligned with UN Sustainable Development Goals (SDG 13, 14, 15).`,
      `Normalize low-impact eco-swaps among friends, colleagues, and family.`
    ],
    callToAction: `Be the catalyst for change. Share this guide, commit to one eco-friendly action today, and stand for our planet!`,
    hashtags: [`#${topic.replace(/[^\w]/g, '')}`, '#EcoGenAI', '#ClimateAction', '#Sustainability', '#GreenLiving'],
    metadata: { topic, targetAudience: audience, language: 'English', contentType, tone }
  };
};

const generateHindiContent = (topic, audience, contentType, tone) => {
  return {
    title: `पर्यावरण जागरूकता: ${topic} और हमारी सामूहिक ज़िम्मेदारी`,
    shortDescription: `${audience} के लिए ${topic} पर विशेष जागरूकता सामग्री, जो सरल और व्यावहारिक समाधान प्रस्तुत करती है।`,
    mainContent: `पर्यावरण संरक्षण हमारी आने वाली पीढ़ियों के सुरक्षित भविष्य की नींव है। **${topic}** आज के समय की एक गंभीर चुनौती बन चुका है, जिसका सीधा प्रभाव हमारे स्वास्थ्य, जैव विविधता और प्राकृतिक संसाधनों पर पड़ रहा है।

${audience} के रूप में हमारी छोटी-छोटी दैनिक आदतें इस समस्या के समाधान में क्रांतिकारी बदलाव ला सकती हैं। जब हम सतत और पर्यावरण-अनुकूल विकल्पों को अपनाते हैं, तो हम प्रकृति को पुनर्जनन का अवसर देते हैं।`,
    keyFacts: [
      `${topic} से जुड़े प्रदूषण और क्षरण से हर साल लाखों लोग प्रभावित होते हैं।`,
      `प्राकृतिक और पुनर्चक्रण योग्य विकल्पों को अपनाने से 40% तक कचरा और कार्बन उत्सर्जन कम किया जा सकता है।`,
      `सामुदायिक जागरूकता और जनभागीदारी किसी भी पर्यावरण आंदोलन की सबसे बड़ी शक्ति है।`
    ],
    actionPoints: [
      `दैनिक जीवन में प्लास्टिक और हानिकारक सामग्रियों का उपयोग तुरंत कम करें।`,
      `अपने आस-पास के लोगों और सहपाठियों को पर्यावरण संरक्षण के प्रति जागरूक करें।`,
      `पौधारोपण और जल संरक्षण जैसी गतिविधियों में सक्रिय भाग लें।`,
      `कचरे का सही पृथक्करण (गीला और सूखा कचरा) सुनिश्चित करें।`
    ],
    callToAction: `आज ही एक पौधा लगाने या पर्यावरण अनुकूल आदत अपनाने का संकल्प लें। धरती बचेगी, तभी जीवन बचेगा!`,
    hashtags: ['#पर्यावरण_जागरूकता', `#${topic.replace(/\s+/g, '_')}`, '#EcoGenAI', '#हरित_भारत', '#जलवायु_कार्रवाई'],
    metadata: { topic, targetAudience: audience, language: 'Hindi', contentType, tone }
  };
};

const generateKannadaContent = (topic, audience, contentType, tone) => {
  return {
    title: `ಪರಿಸರ ಜಾಗೃತಿ: ${topic} ಮತ್ತು ನಮ್ಮ ಜವಾಬ್ದಾರಿ`,
    shortDescription: `${audience} ಗಾಗಿ ${topic} ಕುರಿತು ವಿಶೇಷ ಜಾಗೃತಿ ಮಾಹಿತಿ ಮತ್ತು ಕ್ರಿಯಾಯೋಜನೆ.`,
    mainContent: `ನಮ್ಮ ನೈಸರ್ಗಿಕ ಪರಿಸರವನ್ನು ಸಂರಕ್ಷಿಸುವುದು ಪ್ರತಿಯೊಬ್ಬ ನಾಗರಿಕನ ಕರ್ತವ್ಯವಾಗಿದೆ. **${topic}** ಇಂದು ನಮ್ಮ ಜೀವವೈವಿಧ್ಯತೆ ಹಾಗೂ ನೈಸರ್ಗಿಕ ಸಂಪನ್ಮೂಲಗಳ ಮೇಲೆ ಗಂಭೀರ ಪರಿಣಾಮ ಬೀರುತ್ತಿದೆ.

${audience} ಆದ ನಾವು ಪರಿಸರ ಸ್ನೇಹಿ ಅಭ್ಯಾಸಗಳನ್ನು ರೂಢಿಸಿಕೊಂಡಾಗ ಮಾತ್ರ ಹಸಿರು ಭವಿಷ್ಯ ಸಾಧ್ಯ. ಸಣ್ಣ ಬದಲಾವಣೆಗಳು ದೊಡ್ಡ ಕ್ರಾಂತಿಗೆ ಕಾರಣವಾಗುತ್ತವೆ.`,
    keyFacts: [
      `${topic} ಸಮಸ್ಯೆಯನ್ನು ತಡೆಗಟ್ಟಲು ನೈಸರ್ಗಿಕ ಪರ್ಯಾಯಗಳ ಬಳಕೆ ಅತ್ಯಗತ್ಯ.`,
      `ಸ್ಥಳೀಯ ಸಸಿ ನೆಡುವಿಕೆ ಮತ್ತು ತ್ಯಾಜ್ಯ ನಿರ್ವಹಣೆಯು ಪರಿಸರದ ಹಾನಿಯನ್ನು ಗಣನೀಯವಾಗಿ ತಗ್ಗಿಸುತ್ತದೆ.`
    ],
    actionPoints: [
      `ಪ್ಲಾಸ್ಟಿಕ್ ಬದಲಿಗೆ ಬಟ್ಟೆಯ ಚೀಲಗಳು ಮತ್ತು ಮರುಬಳಕೆ ವಸ್ತುಗಳನ್ನು ಬಳಸಿ.`,
      `ನೀರು ಮತ್ತು ವಿದ್ಯುತ್ ಅನ್ನು ಮಿತವಾಗಿ ಬಳಸಿ ಸಂರಕ್ಷಿಸಿ.`,
      `ಪರಿಸರ ಸಂರಕ್ಷಣಾ ಅಭಿಯಾನಗಳಲ್ಲಿ ಸಕ್ರಿಯವಾಗಿ ಪಾಲ್ಗೊಳ್ಳಿ.`
    ],
    callToAction: `ಇಂದೇ ಪರಿಸರ ಸಂರಕ್ಷಣೆಗೆ ಕೈಜೋಡಿಸಿ. ಹಸಿರು ಭೂಮಿ, ಉಸಿರು ನಮಗೆ!`,
    hashtags: ['#ಪರಿಸರಜಾಗೃತಿ', `#${topic.replace(/\s+/g, '_')}`, '#EcoGenAI', '#ಹಸಿರುಕರ್ನಾಟಕ'],
    metadata: { topic, targetAudience: audience, language: 'Kannada', contentType, tone }
  };
};

const generateTeluguContent = (topic, audience, contentType, tone) => {
  return {
    title: `పర్యావరణ స్పృహ: ${topic} మరియు మన బాధ్యత`,
    shortDescription: `${audience} కోసం ${topic} పై సమగ్ర అవగాహన మరియు కార్యాచరణ ప్రణాళిక.`,
    mainContent: `భూమి మనందరి ఉమ్మడి ఇల్లు. **${topic}** వల్ల ప్రకృతి సమతుల్యత దెబ్బతింటోంది. 

${audience} గా మనం స్పందించి నిత్యజీవితంలో పర్యావరణ అనుకూల విధానాలను పాటించడం అత్యంత ఆవశ్యకం.`,
    keyFacts: [
      `${topic} పై అవగాహన పెంచుకోవడం ద్వారా పర్యావరణ కాలుష్యాన్ని 40% వరకు తగ్గించవచ్చు.`
    ],
    actionPoints: [
      `ఒకసారి వాడి పారేసే ప్లాస్టిక్‌ను నిషేధించండి.`,
      `మొక్కలు నాటడం మరియు నీటి సంరక్షణను అలవర్చుకోండి.`
    ],
    callToAction: `మన పర్యావరణాన్ని కాపాడుకుందాం, భావితరాలకు పచ్చని భవిష్యత్తును అందిద్దాం!`,
    hashtags: ['#పర్యావరణం', `#${topic.replace(/\s+/g, '_')}`, '#EcoGenAI', '#GreenIndia'],
    metadata: { topic, targetAudience: audience, language: 'Telugu', contentType, tone }
  };
};

const generateTamilContent = (topic, audience, contentType, tone) => {
  return {
    title: `சுற்றுச்சூழல் விழிப்புணர்வு: ${topic} மற்றும் நமது கடமை`,
    shortDescription: `${audience} க்கான ${topic} குறித்த நடைமுறை வழிகாட்டி.`,
    mainContent: `இயற்கையைப் பாதுகாப்பது நமது தலையாய கடமை. **${topic}** இன்று மனித குலத்திற்கும் பல்லுயிர்களுக்கும் பெரும் சவாலாக உருவெடுத்துள்ளது.

நாம் ஒவ்வொருவரும் அன்றாட வாழ்வில் சூழல் நட்பு பழக்கங்களை கடைப்பிடிப்பதன் மூலம் மட்டுமே நிலையான மாற்றத்தை உருவாக்க முடியும்.`,
    keyFacts: [
      `மறுசுழற்சி மற்றும் விழிப்புணர்வு மூலம் ${topic} பாதிப்புகளை பெருமளவு குறைக்கலாம்.`
    ],
    actionPoints: [
      `பிளாஸ்டிக் பயன்பாட்டைத் தவிர்த்து இயற்கை பொருட்களைப் பயன்படுத்துங்கள்.`,
      `மரம் நடுதல் மற்றும் இயற்கை வளங்களை சிக்கனமாகப் பயன்படுத்துங்கள்.`
    ],
    callToAction: `இயற்கையைக் காப்போம், வளமான எதிர்காலத்தை உருவாக்குவோம்!`,
    hashtags: ['#சுற்றுச்சூழல்', `#${topic.replace(/\s+/g, '_')}`, '#EcoGenAI', '#SaveEarth'],
    metadata: { topic, targetAudience: audience, language: 'Tamil', contentType, tone }
  };
};

const generateAssameseContent = (topic, audience, contentType, tone) => {
  return {
    title: `পৰিৱেশ সজাগতা: ${topic} আৰু আমাৰ দায়িত্ব`,
    shortDescription: `${audience}ৰ বাবে ${topic} সম্পৰ্কীয় প্ৰয়োজনীয় তথ্য আৰু সজাগতা বার্তা।`,
    mainContent: `প্ৰকৃতিৰ সুৰক্ষা আমাৰ সকলোৰে নৈতিক দায়িত্ব। **${topic}** বৰ্তমান সময়ত এক গুৰুতৰ সংকট হিচাপে দেখা দিছে.

আমি দৈনন্দিন জীৱনত পৰিৱেশ-অনুকূল অভ্যাস গঢ়ি তুলি আমাৰ জৈৱ বৈচিত্ৰ্য ৰক্ষা কৰিব লাগিব।`,
    keyFacts: [
      `${topic} ৰ প্ৰভাৱ হ্ৰাস কৰিবলৈ বৃক্ষৰোপণ আৰু আৱৰ্জনা ব্যৱস্থাপনা অপৰিহাৰ্য।`
    ],
    actionPoints: [
      `প্লাষ্টিকৰ ব্যৱহাৰ বৰ্জন কৰি পুনৰ্ব্যৱহাৰযোগ্য সামগ্ৰী গ্ৰহণ কৰক।`,
      `পানী আৰু শক্তিৰ সংৰক্ষণ নিশ্চিত কৰক।`
    ],
    callToAction: `সেউজীয়া ধৰিত্ৰীৰ বাবে আজিৰ পৰাই সজাগ হওক!`,
    hashtags: ['#পৰিৱেশসজাগতা', `#${topic.replace(/\s+/g, '_')}`, '#EcoGenAI'],
    metadata: { topic, targetAudience: audience, language: 'Assamese', contentType, tone }
  };
};
