import path from 'path';

export function getServerLanguage(): Promise<string> {
  return Promise.resolve('en');
}

const translations: Record<string, any> = {
  en: {
    selectLanguage: 'Select Language',
    allCategories: 'All Categories',
    heroFeatures: {
      generateIn2Minutes: 'Generate in 2 minutes',
      exactPromptIncluded: 'Exact prompt included',
      trainCustomAiActors: 'Train custom AI actors',
      studioGradeVideo: 'Studio-grade video'
    },
    hero: {
      title: 'Real video examples from',
      realBrands: 'real brands',
      subtitle: 'Every example came from a real brand brief. We anonymize the brand, ship you the exact prompt. Copy it, swap your product, generate in 2 minutes.',
      startCreating: 'Start creating for free',
      browseExamples: 'Browse examples',
      stats: {
        examplesPublished: 'examples published',
        formatsCovered: 'formats covered',
        industriesCovered: 'industries covered',
        socialPlatforms: 'social platforms'
      }
    },
    platforms: {
      title: 'Ship to every platform where short video lives'
    },
    categories: {
      'ugc-ads': { title: 'UGC Video Ads', desc: 'Scroll-stopping user-generated-style ads, generated with AI. Copy the prompt, adapt it to your brand, and ship your own in minutes.' },
      'ugc-product-demos': { title: 'UGC Product Demos', desc: 'User-generated-style product demos without filming, without actors, without waiting. Each example comes with the exact prompt used.' },
      'explainer-videos': { title: 'Explainer Videos', desc: 'Clear, structured explainer videos for SaaS, fintech, and B2B products. AI generates the visuals and the voiceover - you bring the idea.' },
      'talking-head-videos': { title: 'Talking Head Videos', desc: 'AI-generated talking head videos for content, coaching, and B2B. Script in, video out, none of the lighting, camera, or post-production.' },
      'ugc-testimonials': { title: 'UGC Testimonials', desc: 'AI-generated testimonial videos that look like real customers on camera. Use as social proof, ad creative, or landing page hero.' },
      'ugc-educational': { title: 'UGC Educational Videos', desc: 'AI-generated educational content with a casual creator vibe. Perfect for explaining a concept, technique, or how-to in under sixty seconds.' },
      'ugc-videos': { title: 'UGC Videos', desc: 'AI-generated UGC content that looks like a real creator filmed it. Casual, vertical, scroll-stopping.' },
      'beauty-ugc-videos': { title: 'Beauty UGC Videos', desc: 'AI-generated beauty UGC tuned for TikTok, Instagram, and Sephora in-store screens. Product application, skin close-ups, before and after.' },
      'skincare-ugc': { title: 'Skincare UGC Videos', desc: 'AI-generated skincare videos for ingredient explainers, routine walkthroughs, and before-and-after reveals. Without shipping free samples.' },
    },
    seeAll: 'See all'
  },
  hi: {
    selectLanguage: 'भाषा चुनें',
    allCategories: 'सभी श्रेणियां',
    heroFeatures: {
      generateIn2Minutes: '2 मिनट में बनाएं',
      exactPromptIncluded: 'सटीक प्रॉम्प्ट शामिल है',
      trainCustomAiActors: 'कस्टम AI एक्टर्स ट्रेन करें',
      studioGradeVideo: 'स्टूडियो ग्रेड वीडियो'
    },
    hero: {
      title: 'वास्तविक ब्रांडों के',
      realBrands: 'वास्तविक वीडियो उदाहरण',
      subtitle: 'प्रत्येक उदाहरण एक वास्तविक ब्रांड ब्रीफ से आया है। हम ब्रांड को गुमनाम करते हैं, आपको सटीक प्रॉम्प्ट भेजते हैं। इसे कॉपी करें, अपने उत्पाद को बदलें, 2 मिनट में बनाएं।',
      startCreating: 'मुफ्त में बनाना शुरू करें',
      browseExamples: 'उदाहरण ब्राउज़ करें',
      stats: {
        examplesPublished: 'उदाहरण प्रकाशित',
        formatsCovered: 'प्रारूप कवर',
        industriesCovered: 'उद्योग कवर',
        socialPlatforms: 'सोशल प्लेटफॉर्म'
      }
    },
    platforms: {
      title: 'हर उस प्लेटफॉर्म पर भेजें जहां शॉर्ट वीडियो होते हैं'
    },
    categories: {
      'ugc-ads': { title: 'UGC वीडियो विज्ञापन', desc: 'AI से बनाए गए स्क्रॉल-स्टॉपिंग यूजर-जेनरेटेड-स्टाइल विज्ञापन। प्रॉम्प्ट कॉपी करें, अपने ब्रांड के अनुसार बदलें, और मिनटों में अपना बनाएं।' },
      'ugc-product-demos': { title: 'UGC उत्पाद डेमो', desc: 'बिना फिल्माए, बिना एक्टर्स के, बिना प्रतीक्षा के यूजर-जेनरेटेड-स्टाइल उत्पाद डेमो। प्रत्येक उदाहरण के साथ सटीक प्रॉम्प्ट आता है।' },
      'explainer-videos': { title: 'व्याख्यात्मक वीडियो', desc: 'SaaS, फिनटेक और B2B उत्पादों के लिए स्पष्ट, संरचित व्याख्यात्मक वीडियो। AI विज़ुअल और वॉइसओवर बनाता है - आप आइडिया लाएं।' },
      'talking-head-videos': { title: 'टॉकिंग हेड वीडियो', desc: 'कंटेंट, कोचिंग और B2B के लिए AI द्वारा बनाए गए टॉकिंग हेड वीडियो। स्क्रिप्ट इन, वीडियो आउट, लाइटिंग, कैमरा या पोस्ट-प्रोडक्शन की कोई जरूरत नहीं।' },
      'ugc-testimonials': { title: 'UGC टेस्टिमोनियल्स', desc: 'AI द्वारा बनाए गए टेस्टिमोनियल वीडियो जो असली ग्राहकों जैसे दिखते हैं। सोशल प्रूफ, विज्ञापन क्रिएटिव या लैंडिंग पेज हीरो के रूप में उपयोग करें।' },
      'ugc-educational': { title: 'UGC शैक्षिक वीडियो', desc: 'आरामदायक क्रिएटर वाइब के साथ AI द्वारा बनाया गया शैक्षिक कंटेंट। साठ सेकंड से कम में कोई अवधारणा, तकनीक या हाउ-टू समझाने के लिए बिल्कुल सही।' },
      'ugc-videos': { title: 'UGC वीडियो', desc: 'AI से बनाया गया UGC कंटेंट जैसे कोई असली क्रिएटर ने फिल्माया हो। कैजुअल, वर्टिकल, स्क्रॉल-स्टॉपिंग।' },
      'beauty-ugc-videos': { title: 'ब्यूटी UGC वीडियो', desc: 'TikTok, Instagram और Sephora इन-स्टores स्क्रीन के लिए ट्यून किया गया AI द्वारा बनाया गया ब्यूटी UGC। उत्पाद एप्लिकेशन, स्किन क्लोज-अप, बिफोर और आफ्टर।' },
      'skincare-ugc': { title: 'स्किनकेयर UGC वीडियो', desc: 'इंग्रीडिएंट एक्सप्लेनर्स, रूटीन वॉकथ्रू और बिफोर-आफ्टर रिवील के लिए AI द्वारा बनाए गए स्किनकेयर वीडियो। मुफ्त नमूने भेजे बिना।' },
    },
    seeAll: 'सभी देखें'
  },
  es: {
    selectLanguage: 'Seleccionar idioma',
    allCategories: 'Todas las categorías',
    heroFeatures: {
      generateIn2Minutes: 'Generar en 2 minutos',
      exactPromptIncluded: 'Prompt exacto incluido',
      trainCustomAiActors: 'Entrena actores de IA personalizados',
      studioGradeVideo: 'Vídeo de calidad de estudio'
    },
    hero: {
      title: 'Ejemplos de vídeos reales de',
      realBrands: 'marcas reales',
      subtitle: 'Cada ejemplo vino de un brief de marca real. Anonimizamos la marca, te enviamos el prompt exacto. Cópialo, cambia tu producto, genera en 2 minutos.',
      startCreating: 'Empezar a crear gratis',
      browseExamples: 'Explorar ejemplos',
      stats: {
        examplesPublished: 'ejemplos publicados',
        formatsCovered: 'formatos cubiertos',
        industriesCovered: 'sectores cubiertos',
        socialPlatforms: 'plataformas sociales'
      }
    },
    platforms: {
      title: 'Envía a todas las plataformas donde vive el vídeo corto'
    },
    categories: {
      'ugc-ads': { title: 'Anuncios de vídeo UGC', desc: 'Anuncios al estilo de contenido generado por el usuario que detienen el scroll, generados con IA. Copia el prompt, adáptalo a tu marca y envía el tuyo en minutos.' },
      'ugc-product-demos': { title: 'Demos de productos UGC', desc: 'Demos de productos al estilo de contenido generado por el usuario sin filmar, sin actores, sin esperar. Cada ejemplo viene con el prompt exacto usado.' },
      'explainer-videos': { title: 'Vídeos explicativos', desc: 'Vídeos explicativos claros y estructurados para productos SaaS, fintech y B2B. La IA genera los vídeos y la voz en off - tú traes la idea.' },
      'talking-head-videos': { title: 'Vídeos de talking head', desc: 'Vídeos de talking head generados por IA para contenido, coaching y B2B. Guion entra, vídeo sale, nada de iluminación, cámara ni postproducción.' },
      'ugc-testimonials': { title: 'Testimonios UGC', desc: 'Vídeos de testimonios generados por IA que parecen clientes reales en cámara. Úsalos como prueba social, creativo publicitario o héroe de página de destino.' },
      'ugc-educational': { title: 'Vídeos educativos UGC', desc: 'Contenido educativo generado por IA con una sensación casual de creador. Perfecto para explicar un concepto, técnica o cómo hacer algo en menos de sesenta segundos.' },
      'ugc-videos': { title: 'Vídeos UGC', desc: 'Contenido UGC generado por IA que parece que lo filmó un creador real. Casual, vertical, que detiene el scroll.' },
      'beauty-ugc-videos': { title: 'Vídeos UGC de belleza', desc: 'UGC de belleza generado por IA y ajustado para TikTok, Instagram y pantallas de tiendas Sephora. Aplicación de productos, primeros planos de piel, antes y después.' },
      'skincare-ugc': { title: 'Vídeos UGC de cuidado de la piel', desc: 'Vídeos de cuidado de la piel generados por IA para explicar ingredientes, recorridos de rutinas y revelaciones de antes y después. Sin enviar muestras gratuitas.' },
    },
    seeAll: 'Ver todo'
  },
  fr: {
    selectLanguage: 'Choisir la langue',
    allCategories: 'Toutes les catégories',
    heroFeatures: {
      generateIn2Minutes: 'Générer en 2 minutes',
      exactPromptIncluded: 'Prompt exact inclus',
      trainCustomAiActors: 'Entraînez des acteurs IA personnalisés',
      studioGradeVideo: 'Vidéo de qualité studio'
    },
    hero: {
      title: 'Exemples de vidéos réelles de',
      realBrands: 'vraies marques',
      subtitle: 'Chaque exemple provient d’un vrai brief de marque. Nous anonymisons la marque, nous vous envoyons le prompt exact. Copiez-le, remplacez votre produit, générez en 2 minutes.',
      startCreating: 'Commencer à créer gratuitement',
      browseExamples: 'Parcourir les exemples',
      stats: {
        examplesPublished: 'exemples publiés',
        formatsCovered: 'formats couverts',
        industriesCovered: 'secteurs couverts',
        socialPlatforms: 'plateformes sociales'
      }
    },
    platforms: {
      title: 'Expédie sur chaque plateforme où vit la vidéo courte'
    },
    categories: {
      'ugc-ads': { title: 'Annonces vidéo UGC', desc: 'Annonces de style contenu généré par l’utilisateur qui arrêtent le scroll, générées avec IA. Copiez le prompt, adaptez-le à votre marque et expédiez le vôtre en quelques minutes.' },
      'ugc-product-demos': { title: 'Démos produits UGC', desc: 'Démos produits de style contenu généré par l’utilisateur sans filmer, sans acteurs, sans attendre. Chaque exemple est accompagné du prompt exact utilisé.' },
      'explainer-videos': { title: 'Vidéos explicatives', desc: 'Vidéos explicatives claires et structurées pour les produits SaaS, fintech et B2B. L’IA génère les visuels et la voix off - vous apportez l’idée.' },
      'talking-head-videos': { title: 'Vidéos talking head', desc: 'Vidéos talking head générées par IA pour le contenu, le coaching et le B2B. Scénario entrée, vidéo sortie, pas d’éclairage, de caméra ni de post-production.' },
      'ugc-testimonials': { title: 'Témoignages UGC', desc: 'Vidéos de témoignages générées par IA qui ressemblent à de vrais clients en caméra. Utilisez-les comme preuve sociale, créatif publicitaire ou héros de page de destination.' },
      'ugc-educational': { title: 'Vidéos éducatives UGC', desc: 'Contenu éducatif généré par IA avec une vibe créateur décontractée. Parfait pour expliquer un concept, une technique ou un tutoriel en moins de soixante secondes.' },
      'ugc-videos': { title: 'Vidéos UGC', desc: 'Contenu UGC généré par IA qui semble avoir été filmé par un vrai créateur. Décontracté, vertical, qui arrête le scroll.' },
      'beauty-ugc-videos': { title: 'Vidéos UGC beauté', desc: 'UGC beauté généré par IA, optimisé pour TikTok, Instagram et les écrans en magasin Sephora. Application de produits, gros plans de peau, avant et après.' },
      'skincare-ugc': { title: 'Vidéos UGC soins de la peau', desc: 'Vidéos de soins de la peau générées par IA pour les explications d’ingrédients, les guides de routine et les révélations avant-après. Sans envoyer d’échantillons gratuits.' },
    },
    seeAll: 'Voir tout'
  },
  pt: {
    selectLanguage: 'Selecionar idioma',
    allCategories: 'Todas as categorias',
    heroFeatures: {
      generateIn2Minutes: 'Gerar em 2 minutos',
      exactPromptIncluded: 'Prompt exato incluído',
      trainCustomAiActors: 'Treine atores de IA personalizados',
      studioGradeVideo: 'Vídeo de qualidade de estúdio'
    },
    hero: {
      title: 'Exemplos de vídeos reais de',
      realBrands: 'marcas reais',
      subtitle: 'Cada exemplo veio de um brief de marca real. Anonimizamos a marca, enviamos o prompt exato. Copie-o, troque seu produto, gere em 2 minutos.',
      startCreating: 'Começar a criar gratuitamente',
      browseExamples: 'Explorar exemplos',
      stats: {
        examplesPublished: 'exemplos publicados',
        formatsCovered: 'formatos cobertos',
        industriesCovered: 'setores cobertos',
        socialPlatforms: 'plataformas sociais'
      }
    },
    platforms: {
      title: 'Envie para todas as plataformas onde vive o vídeo curto'
    },
    categories: {
      'ugc-ads': { title: 'Anúncios de vídeo UGC', desc: 'Anúncios no estilo de conteúdo gerado pelo usuário que param o scroll, gerados com IA. Copie o prompt, adapte-o à sua marca e envie o seu em minutos.' },
      'ugc-product-demos': { title: 'Demos de produto UGC', desc: 'Demos de produto no estilo de conteúdo gerado pelo usuário sem filmar, sem atores, sem esperar. Cada exemplo vem com o prompt exato usado.' },
      'explainer-videos': { title: 'Vídeos explicativos', desc: 'Vídeos explicativos claros e estruturados para produtos SaaS, fintech e B2B. A IA gera os vídeos e a voz off - você traz a ideia.' },
      'talking-head-videos': { title: 'Vídeos de talking head', desc: 'Vídeos de talking head gerados por IA para conteúdo, coaching e B2B. Roteiro entra, vídeo sai, nada de iluminação, câmera ou pós-produção.' },
      'ugc-testimonials': { title: 'Depoimentos UGC', desc: 'Vídeos de depoimentos gerados por IA que parecem clientes reais na câmera. Use-os como prova social, criativo de anúncio ou herói de página de destino.' },
      'ugc-educational': { title: 'Vídeos educativos UGC', desc: 'Conteúdo educativo gerado por IA com uma vibe criador casual. Perfeito para explicar um conceito, técnica ou como fazer algo em menos de sessenta segundos.' },
      'ugc-videos': { title: 'Vídeos UGC', desc: 'Conteúdo UGC gerado por IA que parece ter sido filmado por um criador real. Casual, vertical, que para o scroll.' },
      'beauty-ugc-videos': { title: 'Vídeos UGC de beleza', desc: 'UGC de beleza gerado por IA, otimizado para TikTok, Instagram e telas de loja Sephora. Aplicação de produtos, close-ups de pele, antes e depois.' },
      'skincare-ugc': { title: 'Vídeos UGC de cuidados com a pele', desc: 'Vídeos de cuidados com a pele gerados por IA para explicações de ingredientes, guias de rotina e revelações de antes e depois. Sem enviar amostras grátis.' },
    },
    seeAll: 'Ver tudo'
  }
};

export function getTranslations(lang: string): any {
  return translations[lang] || translations.en;
}

function getLangSuffix(lang: string): string {
  switch (lang.toLowerCase()) {
    case 'hi': return 'hindi';
    case 'es': return 'spanish';
    case 'fr': return 'french';
    default: return 'english';
  }
}

export interface ExampleItem {
  id: number;
  slug: string;
  title: string;
  thumbnail: string;
  platform: string;
  category: string;
  duration: string;
  aspectRatio: string;
  language: string;
  description: string[];
  prompt: string;
  whyThisWorks: string[];
}

export function getCategoryExamples(category: string, lang: string): ExampleItem[] {
  if (typeof window !== 'undefined') return [];
  try {
    const fs = require('fs');
    const dirPath = path.join(process.cwd(), 'src/data/examples');
    if (!fs.existsSync(dirPath)) return [];

    const files = fs.readdirSync(dirPath);
    const suffix = getLangSuffix(lang);

    const categoryFiles = files.filter((f: string) => f.startsWith(category + '-') && f.endsWith('.json'));

    const slugs = new Set<string>();
    categoryFiles.forEach((f: string) => {
      const withoutCategory = f.substring(category.length + 1);
      const parts = withoutCategory.split('-');
      parts.pop(); // remove language suffix
      const slug = parts.join('-');
      slugs.add(slug);
    });

    const items: ExampleItem[] = [];
    slugs.forEach((slug) => {
      const item = getExampleItem(category, slug, lang);
      if (item) {
        items.push(item);
      }
    });

    return items.sort((a, b) => (a.id || 0) - (b.id || 0));
  } catch (error) {
    console.error('Error in getCategoryExamples:', error);
    return [];
  }
}

export function getExampleItem(category: string, slug: string, lang: string): ExampleItem | null {
  if (typeof window !== 'undefined') return null;
  try {
    const fs = require('fs');
    const dirPath = path.join(process.cwd(), 'src/data/examples');
    const suffix = getLangSuffix(lang);
    
    // Try primary language
    let filePath = path.join(dirPath, `${category}-${slug}-${suffix}.json`);
    
    // Special handling for Spanish (espanol / spanish)
    if (suffix === 'spanish' && !fs.existsSync(filePath)) {
      filePath = path.join(dirPath, `${category}-${slug}-espanol.json`);
    }

    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(content) as ExampleItem;
    }

    // Fallback to English
    let fallbackPath = path.join(dirPath, `${category}-${slug}-english.json`);
    if (fs.existsSync(fallbackPath)) {
      const content = fs.readFileSync(fallbackPath, 'utf8');
      return JSON.parse(content) as ExampleItem;
    }

    return null;
  } catch (error) {
    console.error('Error in getExampleItem:', error);
    return null;
  }
}
