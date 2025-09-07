import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, MessageCircle, Shield, Sparkles, Zap, Heart, Leaf, Award, Menu, X, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import CameraInterface from "@/components/CameraInterface";
import ChatInterface from "@/components/ChatInterface";
import AnalysisResults from "@/components/AnalysisResults";
import LoginModal from "@/components/LoginModal";
import RegisterModal from "@/components/RegisterModal";
import WellnessHero from "@/assets/wellness-hero.jpg";
import AiNutritionist from "@/assets/ai-nutritionist.png";
import FoodScanIllustration from "@/assets/food-scan-illustration.png";

const Index = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<any>(null);
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');
  const [activeFeature, setActiveFeature] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { toast } = useToast();

  // Scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Translations
  const translations = {
    fr: {
      // Navigation
      features: "Fonctionnalités",
      about: "À propos",
      login: "Connexion",
      register: "S'inscrire",
      
      // Hero Section
      badgeText: "⚠️ 73% des gens font des erreurs alimentaires dangereuses",
      heroTitle: "Vous mangez peut-être ce qui",
      heroTitleHighlight: "vous rend malade",
      heroSubtitle: "Sans le savoir",
      heroDescription: "Diabète, allergies, prise de poids... Et si vos choix alimentaires quotidiens sabotaient votre santé ? Wellix révèle la vérité en 2 secondes.",
      scanFood: "Découvrir mes erreurs alimentaires",
      talkToAI: "Voir un exemple choquant",
      analyzing: "Analyse en cours...",
      demoAnalysis: "Voir une Analyse Demo",
      
      // Stats
      accuracy: "Précision",
      analyses: "Analyses",
      available: "Disponible",
      natural: "Naturel",
      
      // Features
      featuresTitle: "Votre garde du corps",
      featuresTitleHighlight: " nutritionnel personnel",
      featuresDescription: "Évitez 99% des erreurs alimentaires dangereuses grâce à ces fonctionnalités qui protègent votre santé au quotidien.",
      instantScan: "Ne plus jamais avoir peur au supermarché",
      instantScanDesc: "Scan en 2s → Alerte immédiate si danger. Sachez instantanément si ce produit est compatible avec votre santé",
      personalizedSafety: "Protégez votre famille des allergènes cachés",
      personalizedSafetyDesc: "IA entraînée sur 2M+ d'analyses médicales. Détecte les ingrédients dangereux selon VOS conditions spécifiques",
      aiExpert: "Un nutritionniste dans votre poche 24h/24",
      aiExpertDesc: "Posez n'importe quelle question nutrition. Obtenez des réponses d'expert adaptées à votre profil en temps réel",
      advancedAnalysis: "Perdez du poids sans vous priver",
      advancedAnalysisDesc: "Découvrez des alternatives délicieuses et plus saines. Atteignez vos objectifs sans frustration ni régime strict",
      
      // AI Expert Section
      aiBadge: "💬 Intelligence Artificielle",
      aiTitle: "Votre nutritionniste IA disponible 24/7",
      aiDescription: "Posez toutes vos questions nutritionnelles à notre expert IA. Obtenez des conseils personnalisés basés sur votre profil de santé et vos objectifs bien-être.",
      instantResponses: "Réponses instantanées et précises",
      adaptedToAllergies: "Adapté à vos allergies et conditions",
      basedOnResearch: "Basé sur les dernières recherches",
      startConversation: "Commencer une Conversation",
      
      // CTA Section
      ctaTitle: "Votre santé ne peut pas",
      ctaTitleHighlight: " attendre",
      ctaDescription: "Chaque jour sans Wellix = risques inutiles. Rejoignez 50 000+ personnes qui ont évité des crises grâce à notre IA.",
      startFree: "Commencer ma transformation santé",
      learnMore: "Voir les témoignages",
      
      // Footer
      footerDescription: "Votre nutritionniste IA personnel pour une alimentation saine et équilibrée.",
      footerFeatures: "Fonctionnalités",
      foodScan: "Scan d'aliments",
      nutritionalAnalysis: "Analyse nutritionnelle",
      personalizedTracking: "Suivi personnalisé",
      support: "Support",
      helpCenter: "Centre d'aide",
      contact: "Contact",
      faq: "FAQ",
      community: "Communauté",
      legal: "Légal",
      privacy: "Confidentialité",
      terms: "Conditions d'utilisation",
      cookies: "Cookies",
      copyright: "Tous droits réservés.",
      
      // Toast Messages
      cameraActivated: "Caméra activée",
      positionFood: "Positionnez votre aliment dans le cadre",
      analysisComplete: "Analyse terminée !",
      discoverResults: "Découvrez les résultats de votre analyse nutritionnelle",
      drWellix: "Dr. Wellix IA",
      nutritionistReady: "Votre nutritionniste personnel est prêt à vous aider",
      
      // Demo Data
      demoFoodName: "Kellogg's Corn Flakes avec lait",
      demoCategories: ["Céréales", "Petit-déjeuner", "Céréales enrichies", "Produits transformés"],
      demoIngredientName: "Corn Flakes",
      demoIngredientCategory: "Céréales de maïs"
    },
    en: {
      // Navigation
      features: "Features",
      about: "About",
      login: "Login",
      register: "Sign Up",
      
      // Hero Section
      badgeText: "⚠️ 73% of people make dangerous food mistakes",
      heroTitle: "You might be eating what",
      heroTitleHighlight: "makes you sick",
      heroSubtitle: "Without knowing it",
      heroDescription: "Diabetes, allergies, weight gain... What if your daily food choices are sabotaging your health? Wellix reveals the truth in 2 seconds.",
      scanFood: "Discover my food mistakes",
      talkToAI: "See a shocking example",
      analyzing: "Analyzing...",
      demoAnalysis: "View Demo Analysis",
      
      // Stats
      accuracy: "Accuracy",
      analyses: "Analyses",
      available: "Available",
      natural: "Natural",
      
      // Features
      featuresTitle: "Your personal nutritional",
      featuresTitleHighlight: " bodyguard",
      featuresDescription: "Avoid 99% of dangerous food mistakes with these features that protect your health daily.",
      instantScan: "Never fear the grocery store again",
      instantScanDesc: "2s scan → Immediate danger alert. Know instantly if this product is compatible with your health",
      personalizedSafety: "Protect your family from hidden allergens",
      personalizedSafetyDesc: "AI trained on 2M+ medical analyses. Detects dangerous ingredients according to YOUR specific conditions",
      aiExpert: "A nutritionist in your pocket 24/7",
      aiExpertDesc: "Ask any nutrition question. Get expert answers adapted to your profile in real-time",
      advancedAnalysis: "Lose weight without deprivation",
      advancedAnalysisDesc: "Discover delicious and healthier alternatives. Reach your goals without frustration or strict diets",
      
      // AI Expert Section
      aiBadge: "💬 Artificial Intelligence",
      aiTitle: "Your AI nutritionist available 24/7",
      aiDescription: "Ask all your nutritional questions to our AI expert. Get personalized advice based on your health profile and wellness goals.",
      instantResponses: "Instant and accurate responses",
      adaptedToAllergies: "Adapted to your allergies and conditions",
      basedOnResearch: "Based on latest research",
      startConversation: "Start a Conversation",
      
      // CTA Section
      ctaTitle: "Your health cannot",
      ctaTitleHighlight: " wait",
      ctaDescription: "Every day without Wellix = unnecessary risks. Join 50,000+ people who avoided crises thanks to our AI.",
      startFree: "Start my health transformation",
      learnMore: "See testimonials",
      
      // Footer
      footerDescription: "Your personal AI nutritionist for healthy and balanced eating.",
      footerFeatures: "Features",
      foodScan: "Food scanning",
      nutritionalAnalysis: "Nutritional analysis",
      personalizedTracking: "Personalized tracking",
      support: "Support",
      helpCenter: "Help Center",
      contact: "Contact",
      faq: "FAQ",
      community: "Community",
      legal: "Legal",
      privacy: "Privacy",
      terms: "Terms of use",
      cookies: "Cookies",
      copyright: "All rights reserved.",
      
      // Toast Messages
      cameraActivated: "Camera activated",
      positionFood: "Position your food in the frame",
      analysisComplete: "Analysis complete!",
      discoverResults: "Discover your nutritional analysis results",
      drWellix: "Dr. Wellix AI",
      nutritionistReady: "Your personal nutritionist is ready to help",
      
      // Demo Data
      demoFoodName: "Kellogg's Corn Flakes with milk",
      demoCategories: ["Cereals", "Breakfast", "Fortified cereals", "Processed foods"],
      demoIngredientName: "Corn Flakes",
      demoIngredientCategory: "Corn cereals"
    }
  };

  const t = translations[language];

  // Demo analysis data (language-aware)
  const demoAnalysisData = {
    foodName: t.demoFoodName,
    brand: "Kellogg's",
    barcode: "3017620422003",
    confidence: 96,
    healthScore: 42,
    diabeticScore: 35,
    glycemicIndex: 81,
    image: "/corn-flake.jpg",
    categories: t.demoCategories,
    servingSize: "30g + 125ml lait demi-écrémé",
    nutrition: {
      calories: 180,
      protein: 8.0,
      carbs: 30.0,
      fat: 2.5,
      saturatedFat: 1.5,
      fiber: 1.0,
      sugar: 9.0,
      addedSugar: 3.0,
      sodium: 390,
      potassium: 180,
      cholesterol: 5,
      vitaminC: 12,
      calcium: 150,
      iron: 4.5
    },
    diabeticAnalysis: {
      carbImpact: 'high' as const,
      sugarContent: 'medium' as const,
      fiberBenefit: 'low' as const,
      recommendation: "⚠️ ATTENTION - Index glycémique élevé (81) provoquant un pic de glycémie rapide. Les céréales raffinées sont rapidement absorbées. Le lait ajoute des protéines qui ralentissent légèrement l'absorption.",
      portionAdvice: "Réduire à 20g de céréales avec 150ml de yaourt grec nature (0% sucre). Ajouter des fruits rouges pour les fibres et antioxydants."
    },
    safety: {
      riskLevel: 'medium' as const,
      allergens: ['Gluten (traces)', 'Lait', 'Soja (traces)'],
      warnings: [
        'Index glycémique élevé - risque de pic de glycémie',
        'Teneur élevée en sodium (390mg/portion)',
        'Sucres ajoutés présents'
      ]
    },
    ingredients: [
      { name: 'Maïs (83%)', category: 'Céréale', healthImpact: 'neutral' as const },
      { name: 'Sucre', category: 'Édulcorant', healthImpact: 'negative' as const },
      { name: 'Sel', category: 'Conservateur', healthImpact: 'negative' as const },
      { name: 'Extrait de malt d\'orge', category: 'Arôme', healthImpact: 'neutral' as const },
      { name: 'Vitamines (B1, B2, B3, B6, B9, B12)', category: 'Enrichissement', healthImpact: 'positive' as const },
      { name: 'Fer', category: 'Enrichissement', healthImpact: 'positive' as const }
    ]
  };

  const handleScanFood = () => {
    setShowCamera(true);
    toast({
      title: t.cameraActivated,
      description: t.positionFood,
    });
  };

  const handleCapture = (imageData: string) => {
    setShowCamera(false);
    setIsScanning(true);
    
    // Simulate AI processing
    setTimeout(() => {
      setCurrentAnalysis({
        ...demoAnalysisData,
        image: imageData
      });
      setShowResults(true);
      setIsScanning(false);
      
      toast({
        title: t.analysisComplete,
        description: t.discoverResults,
      });
    }, 2000);
  };

  const handleChatOpen = () => {
    setShowChat(true);
    toast({
      title: t.drWellix,
      description: t.nutritionistReady,
    });
  };

  const features = [
    {
      icon: Camera,
      title: t.instantScan,
      description: t.instantScanDesc,
      color: "text-primary",
      image: "/scan.jpeg",
      gradient: "from-blue-500/20 to-primary/20"
    },
    {
      icon: Shield,
      title: t.personalizedSafety, 
      description: t.personalizedSafetyDesc,
      color: "text-success",
      image: "/nutrition.jpeg",
      gradient: "from-green-500/20 to-success/20"
    },
    {
      icon: Sparkles,
      title: t.advancedAnalysis,
      description: t.advancedAnalysisDesc,
      color: "text-info",
      image: "/recomm.jpeg",
      gradient: "from-orange-500/20 to-warning/20"
    },
    {
      icon: MessageCircle,
      title: t.aiExpert,
      description: t.aiExpertDesc,
      color: "text-secondary",
      image: "/chaat.jpeg",
      gradient: "from-purple-500/20 to-secondary/20"
    }
  ];

  // Removed auto-rotate carousel - images change only on click

  const stats = [
    { value: "98%", label: t.accuracy, icon: Award },
    { value: "2M+", label: t.analyses, icon: Zap },
    { value: "24/7", label: t.available, icon: Heart },
    { value: "100%", label: t.natural, icon: Leaf }
  ];

  if (showCamera) {
    return (
      <CameraInterface 
        onClose={() => setShowCamera(false)}
        onCapture={handleCapture}
      />
    );
  }

  if (showChat) {
    return (
      <ChatInterface 
        onClose={() => setShowChat(false)}
        language={language}
      />
    );
  }

  if (showResults && currentAnalysis) {
    return (
      <AnalysisResults 
        data={currentAnalysis}
        onClose={() => setShowResults(false)}
        onChatOpen={handleChatOpen}
        language={language}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200/50 shadow-sm' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-wellness rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-display font-bold gradient-text">Wellix</h1>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="wellness-link text-sm font-medium hover:text-primary transition-colors">
                {t.features}
              </a>
              <a href="#about" className="wellness-link text-sm font-medium hover:text-primary transition-colors">
                {t.about}
              </a>
              
              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                className="p-2 rounded-lg glass-effect hover:bg-white/10 transition-all duration-200 flex items-center space-x-1"
                aria-label="Toggle language"
              >
                <Globe className="w-4 h-4 text-foreground" />
                <span className="text-sm font-medium text-foreground">{language.toUpperCase()}</span>
              </button>
              
              <Button variant="ghost" size="sm" onClick={() => setShowLoginModal(true)}>
                {t.login}
              </Button>
              <Button variant="wellness" size="sm" onClick={() => setShowRegisterModal(true)}>
                {t.register}
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg glass-effect hover:bg-white/10 transition-all duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className={`md:hidden absolute top-full left-0 right-0 z-40 border-b transition-all duration-300 ${
            isScrolled 
              ? 'bg-white/95 backdrop-blur-md border-gray-200/50' 
              : 'bg-black/20 backdrop-blur-md border-white/10'
          }`}>
            <div className="container mx-auto px-4 py-6">
              <nav className="space-y-4">
                <a 
                  href="#features" 
                  className="block py-3 text-base font-medium text-foreground hover:text-primary transition-colors border-b border-white/10 last:border-b-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.features}
                </a>
                <a 
                  href="#about" 
                  className="block py-3 text-base font-medium text-foreground hover:text-primary transition-colors border-b border-white/10 last:border-b-0"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t.about}
                </a>
                
                {/* Mobile Language Toggle */}
                <button
                  onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
                  className="flex items-center justify-between w-full py-3 text-base font-medium text-foreground hover:text-primary transition-colors border-b border-white/10"
                >
                  <span>Language</span>
                  <div className="flex items-center space-x-1">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm font-bold">{language.toUpperCase()}</span>
                  </div>
                </button>
                
                {/* Mobile Auth Buttons */}
                <div className="pt-4 space-y-3">
                  <Button 
                    variant="ghost" 
                    size="lg" 
                    className="w-full justify-start" 
                    onClick={() => {
                      setShowLoginModal(true);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {t.login}
                  </Button>
                  <Button 
                    variant="wellness" 
                    size="lg" 
                    className="w-full" 
                    onClick={() => {
                      setShowRegisterModal(true);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {t.register}
                  </Button>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={WellnessHero} 
            alt="Wellness Hero Background" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white/80"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 animate-bounce-in bg-wellness-mint text-wellness-forest">
              {t.badgeText}
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6 animate-bounce-in">
              {t.heroTitle}
              <span className="gradient-text block">{t.heroTitleHighlight}</span>
              <span className="text-2xl lg:text-3xl text-muted-foreground font-normal block mt-2">{t.heroSubtitle}</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-bounce-in">
              {t.heroDescription}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in">
              <Button 
                variant="hero" 
                size="xl"
                onClick={handleScanFood}
                disabled={isScanning}
              >
                <Camera className="w-5 h-5" />
                {isScanning ? t.analyzing : t.scanFood}
              </Button>
              
              <Button variant="glass" size="xl" onClick={handleChatOpen}>
                <MessageCircle className="w-5 h-5" />
                {t.talkToAI}
              </Button>
            </div>
            
            {/* Demo button for testing */}
            <div className="mt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => {
                  setCurrentAnalysis(demoAnalysisData);
                  setShowResults(true);
                }}
              >
                {t.demoAnalysis}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Scan to Analysis Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Real Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-green-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                <img 
                  src="/scan.jpeg" 
                  alt="Wellix AI Analysis Workflow"
                  className="w-full h-auto object-contain"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-gray-700">Live Demo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center px-4 py-2 bg-gradient-wellness/10 rounded-full">
                  <Sparkles className="w-5 h-5 text-primary mr-2" />
                  <span className="text-primary font-semibold text-sm">
                    {language === 'fr' ? 'IA Avancée' : 'Advanced AI'}
                  </span>
                </div>
                
                <h2 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 leading-tight">
                  {language === 'fr' ? 'Analyse Nutritionnelle' : 'Nutritional Analysis'}
                  <span className="gradient-text block">
                    {language === 'fr' ? 'Instantanée & Personnalisée' : 'Instant & Personalized'}
                  </span>
                </h2>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  {language === 'fr' 
                    ? 'Transformez n\'importe quelle étiquette nutritionnelle en analyse complète avec score de santé personnalisé, impact glycémique et recommandations intelligentes.'
                    : 'Transform any nutrition label into complete analysis with personalized health score, glycemic impact and smart recommendations.'
                  }
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {language === 'fr' ? 'Scan Intelligent' : 'Smart Scanning'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'fr' 
                        ? 'Reconnaissance OCR avancée pour extraire toutes les données nutritionnelles en une seconde'
                        : 'Advanced OCR recognition to extract all nutritional data in one second'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {language === 'fr' ? 'Score Personnalisé' : 'Personalized Score'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'fr' 
                        ? 'Algorithme IA qui calcule un score de santé basé sur votre profil et vos objectifs'
                        : 'AI algorithm that calculates a health score based on your profile and goals'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {language === 'fr' ? 'Recommandations Intelligentes' : 'Smart Recommendations'}
                    </h3>
                    <p className="text-gray-600">
                      {language === 'fr' 
                        ? 'Alternatives plus saines suggérées automatiquement selon vos préférences'
                        : 'Healthier alternatives automatically suggested based on your preferences'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">&lt; 1s</div>
                  <div className="text-sm text-gray-600">
                    {language === 'fr' ? 'Temps d\'analyse' : 'Analysis time'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-1">98%</div>
                  <div className="text-sm text-gray-600">
                    {language === 'fr' ? 'Précision OCR' : 'OCR accuracy'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning mb-1">50K+</div>
                  <div className="text-sm text-gray-600">
                    {language === 'fr' ? 'Produits analysés' : 'Products analyzed'}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-6">
                <Button 
                  onClick={() => setShowCamera(true)}
                  className="bg-gradient-wellness hover:bg-gradient-wellness/90 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 mr-4"
                >
                  <Camera className="w-6 h-6 mr-2" />
                  {language === 'fr' ? 'Essayer Maintenant' : 'Try Now'}
                </Button>
                <Button 
                  variant="outline"
                  className="px-8 py-4 text-lg font-semibold rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
                >
                  {language === 'fr' ? 'En Savoir Plus' : 'Learn More'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-4">
              {t.featuresTitle}
              <span className="gradient-text">{t.featuresTitleHighlight}</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.featuresDescription}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            
            {/* Feature Descriptions - Left Side */}
            <div className="space-y-12 order-2 lg:order-1">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 cursor-pointer ${
                    activeFeature === index ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                  onClick={() => setActiveFeature(index)}
                >
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    {/* Feature Highlight */}
                    {activeFeature === index && (
                      <div className="flex items-center space-x-3 pt-2">
                        <div className={`p-2 rounded-lg ${feature.color === 'text-primary' ? 'bg-blue-100' : feature.color === 'text-success' ? 'bg-green-100' : feature.color === 'text-secondary' ? 'bg-purple-100' : 'bg-orange-100'}`}>
                          <feature.icon className={`w-5 h-5 ${feature.color}`} />
                        </div>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-2 h-2 bg-primary/30 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Navigation Dots */}
              <div className="flex space-x-3 pt-8">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      activeFeature === index 
                        ? 'bg-primary scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            {/* Phone Mockup - Right Side */}
            <div className="relative flex justify-center order-1 lg:order-2">
              <div className="relative">
                {/* Phone Frame */}
                <div className="relative w-80 h-[640px] bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                    
                    {/* Dynamic Screen Content */}
                    <div className="relative w-full h-full">
                      {/* Scan Feature Screen */}
                      <div className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        activeFeature === 0 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}>
                        <div className="h-full bg-gradient-to-br from-blue-50 to-white p-6 flex flex-col">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-6 h-6 text-gray-600">←</div>
                            <h1 className="text-lg font-bold text-gray-900">Scan Nutrition Label</h1>
                            <div className="w-6 h-6 text-gray-600">⚡</div>
                          </div>
                          
                          {/* Camera View with Nutrition Label */}
                          <div className="flex-1 bg-gray-900 rounded-2xl mb-6 relative overflow-hidden">
                            {/* Camera overlay */}
                            <div className="absolute inset-0 bg-black/20"></div>
                            
                            {/* Nutrition Label being scanned */}
                            <div className="absolute inset-4 bg-white rounded-lg p-4 transform rotate-2 shadow-lg">
                              <div className="text-center border-b-2 border-black pb-2 mb-3">
                                <h3 className="text-sm font-bold">Nutrition Facts</h3>
                                <p className="text-xs">Per 30g serving</p>
                              </div>
                              
                              <div className="space-y-1 text-xs">
                                <div className="flex justify-between font-semibold">
                                  <span>Calories</span>
                                  <span>110</span>
                                </div>
                                <div className="border-t border-gray-300 pt-1">
                                  <div className="flex justify-between">
                                    <span>Total Fat</span>
                                    <span>0.5g</span>
                                  </div>
                                  <div className="flex justify-between ml-4 text-gray-600">
                                    <span>Saturated Fat</span>
                                    <span>0g</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Total Carbs</span>
                                    <span>24g</span>
                                  </div>
                                  <div className="flex justify-between ml-4 text-gray-600">
                                    <span>Sugars</span>
                                    <span>4g</span>
                                  </div>
                                  <div className="flex justify-between">
                                    <span>Protein</span>
                                    <span>3g</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Scanning frame overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-64 h-48 border-2 border-primary rounded-lg relative">
                                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>
                                
                                {/* Scanning line animation */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-primary opacity-80 animate-pulse"></div>
                              </div>
                            </div>
                            
                            {/* AI Detection indicators */}
                            <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center">
                              <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                              AI Scanning...
                            </div>
                            
                            <div className="absolute top-4 right-4 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                              Nutrition Label Detected
                            </div>
                          </div>
                          
                          {/* Scan Instructions */}
                          <div className="text-center">
                            <div className="flex items-center justify-center space-x-2 mb-3">
                              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                              <p className="text-sm font-medium text-gray-800">Analyzing nutrition information...</p>
                            </div>
                            <p className="text-xs text-gray-600 mb-4">Hold steady for best results</p>
                            
                            {/* Action buttons */}
                            <div className="flex space-x-3 justify-center">
                              <button className="bg-white border-2 border-gray-300 px-4 py-2 rounded-full text-sm font-medium text-gray-700">
                                Manual Entry
                              </button>
                              <button className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium flex items-center">
                                <Zap className="w-4 h-4 mr-1" />
                                Analyze
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Nutrition Analysis Screen */}
                      <div className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        activeFeature === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}>
                        <div className="h-full bg-white p-6 flex flex-col">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-6 h-6 text-gray-600">←</div>
                            <h1 className="text-lg font-bold text-gray-900">Complete Analysis</h1>
                            <div className="flex space-x-2">
                              <div className="w-6 h-6 text-gray-600">⚡</div>
                              <div className="w-6 h-6 text-gray-600">📋</div>
                            </div>
                          </div>
                          
                          {/* Health Score */}
                          <div className="text-center mb-8">
                            <div className="flex items-center justify-center mb-4">
                              <Shield className="w-8 h-8 text-green-500 mr-2" />
                              <h2 className="text-xl font-bold">Score Santé Personnalisé</h2>
                            </div>
                            
                            <div className="relative w-32 h-32 mx-auto mb-4">
                              <div className="absolute inset-0 rounded-full border-8 border-orange-200"></div>
                              <div className="absolute inset-0 rounded-full border-8 border-orange-500 border-t-transparent transform rotate-45"></div>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                  <div className="text-3xl font-bold text-orange-500">42</div>
                                  <div className="text-sm text-gray-500">/100</div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-orange-500 font-semibold mb-2">Modéré</div>
                            <div className="text-sm text-gray-600 mb-6">Basé sur votre profil de santé</div>
                            
                            {/* Tags */}
                            <div className="flex justify-center space-x-4 mb-6">
                              <div className="flex flex-col items-center">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-1">
                                  <Leaf className="w-5 h-5 text-green-600" />
                                </div>
                                <span className="text-xs text-gray-600">Natural</span>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-1">
                                  <Shield className="w-5 h-5 text-green-600" />
                                </div>
                                <span className="text-xs text-gray-600">Safe</span>
                              </div>
                              <div className="flex flex-col items-center">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-1">
                                  <Zap className="w-5 h-5 text-blue-600" />
                                </div>
                                <span className="text-xs text-gray-600">Balanced</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Navigation Tabs */}
                          <div className="flex justify-around border-b border-gray-200 mb-4">
                            <button className="py-2 px-3 text-sm font-medium text-gray-900 border-b-2 border-green-500">Overview</button>
                            <button className="py-2 px-3 text-sm text-gray-500">Nutrition</button>
                            <button className="py-2 px-3 text-sm text-gray-500">Safety</button>
                            <button className="py-2 px-3 text-sm text-gray-500">Alternatives</button>
                          </div>
                          
                          {/* Glycemic Impact */}
                          <div className="bg-orange-50 rounded-xl p-4">
                            <div className="flex items-center mb-3">
                              <div className="w-6 h-6 text-red-500 mr-2">📈</div>
                              <h3 className="font-semibold text-gray-900">Glycemic Impact</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center">
                                <div className="text-2xl font-bold text-red-500">81</div>
                                <div className="text-xs text-gray-600">Glycemic Index</div>
                                <div className="text-xs text-red-500">high</div>
                              </div>
                              <div className="text-center">
                                <div className="text-2xl font-bold text-red-500">30g</div>
                                <div className="text-xs text-gray-600">Total carbs</div>
                                <div className="text-xs text-red-500">Impact high</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Chat Interface Screen */}
                      <div className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        activeFeature === 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}>
                        <div className="h-full bg-white flex flex-col">
                          {/* Header */}
                          <div className="bg-white border-b border-gray-200 p-4 flex items-center">
                            <div className="w-6 h-6 text-gray-600 mr-4">←</div>
                            <div className="flex items-center flex-1">
                              <div className="w-10 h-10 bg-gradient-wellness rounded-full flex items-center justify-center mr-3">
                                <span className="text-white text-sm font-bold">Dr</span>
                              </div>
                              <div>
                                <h2 className="font-semibold text-gray-900">Dr. Wellix AI</h2>
                                <div className="flex items-center">
                                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                                  <span className="text-xs text-gray-500">Online</span>
                                </div>
                              </div>
                            </div>
                            <div className="bg-green-100 px-3 py-1 rounded-full">
                              <span className="text-xs text-green-700 font-medium">🤖 AI Nutritionist</span>
                            </div>
                          </div>
                          
                          {/* Chat Messages */}
                          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-gradient-wellness rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">Dr</span>
                              </div>
                              <div className="bg-gray-100 rounded-2xl rounded-tl-md p-3 max-w-xs">
                                <p className="text-sm text-gray-800">Hello! I'm Dr. Wellix, your personal AI nutritionist. I'm here to answer all your questions about nutrition, diet, and wellness. How can I help you today?</p>
                                <span className="text-xs text-gray-500 mt-1 block">18:03</span>
                              </div>
                            </div>
                            
                            <div className="flex justify-end">
                              <div className="bg-green-500 rounded-2xl rounded-tr-md p-3 max-w-xs">
                                <p className="text-sm text-white">Is this product good for my health?</p>
                                <span className="text-xs text-green-100 mt-1 block">18:03</span>
                              </div>
                            </div>
                            
                            <div className="flex items-start space-x-3">
                              <div className="w-8 h-8 bg-gradient-wellness rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">Dr</span>
                              </div>
                              <div className="bg-gray-100 rounded-2xl rounded-tl-md p-3 max-w-xs">
                                <p className="text-sm text-gray-800">Thank you for trusting me with your nutrition questions. Based on the latest scientific research, here's what I recommend...</p>
                                <span className="text-xs text-gray-500 mt-1 block">18:03</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Input Area */}
                          <div className="border-t border-gray-200 p-4">
                            <div className="flex items-center space-x-2">
                              <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
                                <span className="text-sm text-gray-500">Type a message...</span>
                              </div>
                              <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm">👤</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Recommendations Screen */}
                      <div className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                        activeFeature === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}>
                        <div className="h-full bg-white p-6 flex flex-col">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-6">
                            <div className="w-6 h-6 text-gray-600">←</div>
                            <h1 className="text-lg font-bold text-gray-900">Complete Analysis</h1>
                            <div className="flex space-x-2">
                              <div className="w-6 h-6 text-gray-600">⚡</div>
                              <div className="w-6 h-6 text-gray-600">📋</div>
                            </div>
                          </div>
                          
                          {/* Navigation Tabs */}
                          <div className="flex justify-around border-b border-gray-200 mb-6">
                            <button className="py-2 px-3 text-sm text-gray-500">Overview</button>
                            <button className="py-2 px-3 text-sm text-gray-500">Nutrition</button>
                            <button className="py-2 px-3 text-sm text-gray-500">Safety</button>
                            <button className="py-2 px-3 text-sm font-medium text-gray-900 border-b-2 border-green-500">Alternatives</button>
                          </div>
                          
                          {/* Title */}
                          <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-green-500 mb-2">Better Alternatives</h2>
                            <p className="text-sm text-gray-600">Discover healthier options than Kellogg's Corn Flakes with milk</p>
                          </div>
                          
                          {/* Alternative Products */}
                          <div className="space-y-4">
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                              <div className="flex items-start space-x-3">
                                <div className="w-12 h-12 bg-orange-200 rounded-lg flex items-center justify-center">
                                  <span className="text-orange-600 text-xs font-bold">OAT</span>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <h3 className="font-semibold text-gray-900">Whole Oat Flakes</h3>
                                    <div className="text-right">
                                      <div className="text-2xl font-bold text-orange-500">78</div>
                                      <div className="text-xs text-gray-500">Health Score</div>
                                    </div>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">Quaker Oats</p>
                                  
                                  <div className="flex space-x-2 mb-2">
                                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Recommended</span>
                                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">High Fiber</span>
                                  </div>
                                  
                                  <div className="text-xs text-green-600 mb-2">
                                    ↗ Improvements: Lower GI (55) • High fiber
                                  </div>
                                  
                                  <p className="text-xs text-gray-600 mb-3">Why it's better: Beta-glucans slow glucose absorption. Moderate glycemic index.</p>
                                  
                                  <div className="flex items-center justify-between">
                                    <span className="text-green-600 font-semibold">€3.20</span>
                                    <div className="flex space-x-2">
                                      <button className="text-xs text-gray-600 border border-gray-300 px-3 py-1 rounded-full">View Details</button>
                                      <button className="text-xs text-white bg-green-500 px-3 py-1 rounded-full flex items-center">
                                        <Heart className="w-3 h-3 mr-1" />
                                        Add
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white border border-gray-200 rounded-xl p-4">
                              <div className="flex items-start space-x-3">
                                <div className="w-12 h-12 bg-purple-200 rounded-lg flex items-center justify-center">
                                  <span className="text-purple-600 text-xs font-bold">MUE</span>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <div>
                                      <div className="flex items-center">
                                        <h3 className="font-semibold text-gray-900 mr-2">Sugar-Free Muesli</h3>
                                        <div className="w-4 h-4 text-yellow-500">⭐</div>
                                      </div>
                                      <p className="text-sm text-gray-600">Familia</p>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-2xl font-bold text-orange-500">72</div>
                                      <div className="text-xs text-gray-500">Health Score</div>
                                    </div>
                                  </div>
                                  
                                  <div className="flex space-x-2 mb-2">
                                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">No Additives</span>
                                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Best Choice</span>
                                  </div>
                                  
                                  <div className="text-xs text-green-600 mb-2">
                                    ↗ Improvements: No added sugar • Natural dried fruits
                                  </div>
                                  
                                  <p className="text-xs text-gray-600">Why it's better: Mix of whole grains and dried fruits. Reduced glycemic impact thanks to fiber.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Phone UI Elements */}
                    <div className="absolute top-0 left-0 right-0 h-12 bg-white/95 backdrop-blur-sm flex items-center justify-between px-6 z-10">
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-wellness rounded-lg flex items-center justify-center">
                          <Leaf className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-semibold text-gray-800">Wellix</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-primary rounded-full"></div>
                      </div>
                    </div>
                    
                    {/* Bottom Navigation */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-sm border-t border-gray-100 flex items-center justify-around px-4 z-10">
                      {features.map((feature, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveFeature(index)}
                          className={`p-2 rounded-xl transition-all duration-300 ${
                            activeFeature === index 
                              ? 'bg-primary text-white' 
                              : 'text-gray-400 hover:text-gray-600'
                          }`}
                        >
                          <feature.icon className="w-5 h-5" />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Phone Details */}
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl"></div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-800 rounded-full"></div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-wellness opacity-20 blur-xl rounded-full animate-pulse"></div>
                <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-premium opacity-15 blur-xl rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Expert Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Card className="card-floating overflow-hidden border-0 bg-gradient-wellness">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="p-8 lg:p-12 text-white">
                  <Badge className="mb-6 bg-white/20 text-white border-white/30">
                    {t.aiBadge}
                  </Badge>
                  
                  <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
                    {t.aiTitle}
                  </h2>
                  
                  <p className="text-lg text-white/90 mb-8">
                    {t.aiDescription}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-white/90">{t.instantResponses}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-white/90">{t.adaptedToAllergies}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                      <span className="text-white/90">{t.basedOnResearch}</span>
                    </div>
                  </div>
                  
                  <Button variant="glass" size="lg" onClick={handleChatOpen}>
                    <MessageCircle className="w-5 h-5" />
                    {t.startConversation}
                  </Button>
                </div>
                
                <div className="p-8 relative">
                  <div className="relative z-10">
                    <Avatar className="w-48 h-48 mx-auto animate-float shadow-glow">
                      <AvatarImage src={AiNutritionist} alt="AI Nutritionist" />
                      <AvatarFallback className="text-4xl bg-gradient-premium text-white">AI</AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full"></div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-display font-bold mb-6">
            {t.ctaTitle}
            <span className="gradient-text">{t.ctaTitleHighlight}</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t.ctaDescription}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" onClick={handleScanFood}>
              <Sparkles className="w-5 h-5" />
              {t.startFree}
            </Button>
            
            <Button variant="outline" size="xl">
              {t.learnMore}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-gradient-premium text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5" />
                </div>
                <span className="text-xl font-display font-bold">Wellix</span>
              </div>
              <p className="text-white/70 mb-4">
                {t.footerDescription}
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t.footerFeatures}</h3>
              <ul className="space-y-2 text-white/70">
                <li>{t.foodScan}</li>
                <li>{t.nutritionalAnalysis}</li>
                <li>{t.aiExpert}</li>
                <li>{t.personalizedTracking}</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t.support}</h3>
              <ul className="space-y-2 text-white/70">
                <li>{t.helpCenter}</li>
                <li>{t.contact}</li>
                <li>{t.faq}</li>
                <li>{t.community}</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">{t.legal}</h3>
              <ul className="space-y-2 text-white/70">
                <li>{t.privacy}</li>
                <li>{t.terms}</li>
                <li>{t.cookies}</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50">
            <p>&copy; 2024 Wellix. {t.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Auth Modals */}
      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onRegisterClick={() => {
          setShowLoginModal(false);
          setShowRegisterModal(true);
        }}
      />
      
      <RegisterModal 
        isOpen={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        onLoginClick={() => {
          setShowRegisterModal(false);
          setShowLoginModal(true);
        }}
      />
    </div>
  );
};

export default Index;