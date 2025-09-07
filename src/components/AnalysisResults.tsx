import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ArrowLeft, 
  Shield, 
  Leaf, 
  AlertTriangle, 
  CheckCircle, 
  Info,
  Share2,
  Bookmark,
  Sparkles,
  TrendingUp,
  Clock,
  Barcode,
  Heart,
  Activity,
  Droplets
} from "lucide-react";
import ProductAlternatives from "./ProductAlternatives";
import ScanHistory from "./ScanHistory";
import { useToast } from "@/hooks/use-toast";

interface AnalysisData {
  foodName: string;
  brand: string;
  barcode: string;
  confidence: number;
  healthScore: number;
  diabeticScore: number;
  glycemicIndex: number;
  image: string;
  categories: string[];
  servingSize: string;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    saturatedFat: number;
    fiber: number;
    sugar: number;
    addedSugar: number;
    sodium: number;
    potassium: number;
    cholesterol: number;
    vitaminC: number;
    calcium: number;
    iron: number;
  };
  diabeticAnalysis: {
    carbImpact: 'low' | 'medium' | 'high';
    sugarContent: 'low' | 'medium' | 'high';
    fiberBenefit: 'low' | 'medium' | 'high';
    recommendation: string;
    portionAdvice: string;
  };
  safety: {
    riskLevel: 'low' | 'medium' | 'high';
    allergens: string[];
    warnings: Array<{
      type: string;
      message: string;
      severity: 'info' | 'warning' | 'danger';
    }>;
  };
  ingredients: Array<{
    name: string;
    category: string;
    healthImpact: 'positive' | 'neutral' | 'negative';
    diabeticImpact?: 'beneficial' | 'neutral' | 'concerning';
  }>;
}

interface AnalysisResultsProps {
  data: AnalysisData;
  onClose: () => void;
  onChatOpen?: () => void;
  language?: 'fr' | 'en';
}

const AnalysisResults = ({ data, onClose, onChatOpen, language = 'fr' }: AnalysisResultsProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const { toast } = useToast();

  // Provide default values for missing properties
  const safeData = {
    ...data,
    brand: data.brand || 'Marque inconnue',
    barcode: data.barcode || '0000000000000',
    diabeticScore: data.diabeticScore || 50,
    glycemicIndex: data.glycemicIndex || 50,
    servingSize: data.servingSize || '100g',
    nutrition: {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      saturatedFat: 0,
      fiber: 0,
      sugar: 0,
      addedSugar: 0,
      sodium: 0,
      potassium: 0,
      cholesterol: 0,
      vitaminC: 0,
      calcium: 0,
      iron: 0,
      ...data.nutrition
    },
    diabeticAnalysis: {
      carbImpact: 'medium' as const,
      sugarContent: 'medium' as const,
      fiberBenefit: 'medium' as const,
      recommendation: 'Analyse en cours...',
      portionAdvice: 'Portion standard recommandée',
      ...data.diabeticAnalysis
    },
    ingredients: data.ingredients || []
  };

  const translations = {
    fr: {
      fullAnalysis: "Analyse Complète",
      shareResults: "Partage",
      shareSuccess: "Résultats partagés avec succès !",
      saveResults: "Sauvegarde", 
      saveSuccess: "Analyse sauvegardée dans vos favoris.",
      overview: "Vue d'ensemble",
      nutrition: "Nutrition",
      safety: "Sécurité",
      alternatives: "Alternatives",
      history: "Historique",
      talkToExpert: "Parler à l'Expert IA",
      newAnalysis: "Nouvelle Analyse",
      confidence: "Confiance",
      aiAnalyzed: "IA Analysé",
      glycemicImpact: "Impact Glycémique",
      glycemicIndex: "Index Glycémique",
      totalCarbs: "Glucides totaux",
      impact: "Impact",
      low: "faible",
      moderate: "modéré",
      high: "élevé",
      diabetesRecommendation: "Recommandation Diabète:",
      recommendedPortion: "Portion conseillée:",
      categoriesBarcode: "Catégories & Code-barres",
      ingredients: "Ingrédients",
      nutritionalAnalysisDetailed: "Analyse Nutritionnelle Détaillée",
      for: "Pour",
      proteins: "Protéines",
      carbs: "Glucides",
      fats: "Lipides",
      fiber: "Fibres",
      sugars: "Sucres",
      recommended: "Recommandé",
      perMeal: "par repas",
      highForDiabetics: "Élevé pour diabétiques",
      max: "max",
      lowInFats: "Faible en lipides",
      lowInFiber: "Faible en fibres",
      including: "Dont",
      addedSugars: "de sucres ajoutés",
      macronutrientBreakdown: "Répartition des Macronutriments",
      totalCalories: "calories totales",
      diabeticImpact: "Impact Diabétique:",
      carbProteinRatio: "Ratio glucides/protéines élevé",
      ideal: "Idéal:",
      betterGlycemicControl: "pour un meilleur contrôle glycémique",
      safetyOverview: "Aperçu Sécurité",
      riskLevel: "Niveau de Risque",
      allergens: "Allergènes",
      warnings: "Avertissements",
      none: "Aucun",
      nutritionalLabel: "Étiquette Nutritionnelle",
      calories: "Calories",
      added: "ajoutés",
      saturatedFat: "Lipides saturés",
      sodium: "Sodium",
      potassium: "Potassium",
      cholesterol: "Cholestérol",
      vitaminsAndMinerals: "Vitamines et Minéraux",
      iron: "Fer"
    },
    en: {
      fullAnalysis: "Complete Analysis",
      shareResults: "Share",
      shareSuccess: "Results shared successfully!",
      saveResults: "Save",
      saveSuccess: "Analysis saved to your favorites.",
      overview: "Overview", 
      nutrition: "Nutrition",
      safety: "Safety",
      alternatives: "Alternatives",
      history: "History",
      talkToExpert: "Talk to AI Expert",
      newAnalysis: "New Analysis",
      confidence: "Confidence",
      aiAnalyzed: "AI Analyzed",
      glycemicImpact: "Glycemic Impact",
      glycemicIndex: "Glycemic Index",
      totalCarbs: "Total carbs",
      impact: "Impact",
      low: "low",
      moderate: "moderate",
      high: "high",
      diabetesRecommendation: "Diabetes Recommendation:",
      recommendedPortion: "Recommended portion:",
      categoriesBarcode: "Categories & Barcode",
      ingredients: "Ingredients",
      nutritionalAnalysisDetailed: "Detailed Nutritional Analysis",
      for: "For",
      proteins: "Proteins",
      carbs: "Carbs",
      fats: "Fats",
      fiber: "Fiber",
      sugars: "Sugars",
      recommended: "Recommended",
      perMeal: "per meal",
      highForDiabetics: "High for diabetics",
      max: "max",
      lowInFats: "Low in fats",
      lowInFiber: "Low in fiber",
      including: "Including",
      addedSugars: "added sugars",
      macronutrientBreakdown: "Macronutrient Breakdown",
      totalCalories: "total calories",
      diabeticImpact: "Diabetic Impact:",
      carbProteinRatio: "High carbs/protein ratio",
      ideal: "Ideal:",
      betterGlycemicControl: "for better glycemic control",
      safetyOverview: "Safety Overview",
      riskLevel: "Risk Level",
      allergens: "Allergens",
      warnings: "Warnings",
      none: "None",
      nutritionalLabel: "Nutritional Label",
      calories: "Calories",
      added: "added",
      saturatedFat: "Saturated Fat",
      sodium: "Sodium",
      potassium: "Potassium",
      cholesterol: "Cholesterol",
      vitaminsAndMinerals: "Vitamins and Minerals",
      iron: "Iron"
    }
  };

  const t = translations[language];

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-success/20 to-success/5";
    if (score >= 60) return "from-warning/20 to-warning/5";
    return "from-destructive/20 to-destructive/5";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 70) return "Très bien";
    if (score >= 60) return "Correct";
    if (score >= 40) return "Modéré";
    return "À éviter";
  };

  const shareResults = () => {
    toast({
      title: t.shareResults,
      description: t.shareSuccess,
    });
  };

  const saveResults = () => {
    toast({
      title: t.saveResults,
      description: t.saveSuccess,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b">
        <div className="flex items-center justify-between p-4">
          <Button variant="ghost" size="icon" onClick={onClose}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <h1 className="font-display font-semibold">{t.fullAnalysis}</h1>
          
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon" onClick={shareResults}>
              <Share2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={saveResults}>
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-4 sm:space-y-6 pb-20">
        {/* Hero Image & Basic Info */}
        <Card className="overflow-hidden card-floating">
          <div className="relative h-40 sm:h-48">
            <img 
              src={data.image} 
              alt={data.foodName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 text-white pr-3">
              <h2 className="text-lg sm:text-2xl font-display font-bold mb-1 leading-tight">{safeData.foodName}</h2>
              <p className="text-sm opacity-90 mb-2">{safeData.brand} • {safeData.servingSize}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-white/20 text-white border-white/30 text-xs">
                  <Barcode className="w-3 h-3 mr-1" />
                  {safeData.barcode}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30 text-xs">
                  {t.confidence}: {data.confidence}%
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30 text-xs">
                  <Sparkles className="w-3 h-3 mr-1" />
                  {t.aiAnalyzed}
                </Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Diabetic Profile Alert */}
        <Card className="card-floating border-blue-200 bg-blue-50/50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900">Profil Diabétique Actif</h3>
                <p className="text-sm text-blue-700">Analyse personnalisée pour la gestion du diabète</p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  safeData.diabeticScore >= 70 ? 'text-green-600' : 
                  safeData.diabeticScore >= 40 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {safeData.diabeticScore}
                </div>
                <div className="text-xs text-blue-600">Score Diabète</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Score Card */}
        <Card className="card-floating">
          <CardHeader className="text-center pb-2">
            <CardTitle className="flex items-center justify-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>Score Santé Personnalisé</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className={`relative w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br ${getScoreGradient(data.healthScore)} flex items-center justify-center`}>
              <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-inner">
                <div className="text-center">
                  <div className={`text-3xl font-bold ${getScoreColor(data.healthScore)}`}>
                    {data.healthScore}
                  </div>
                  <div className="text-sm text-muted-foreground">/100</div>
                </div>
              </div>
            </div>
            
            <h3 className={`text-lg font-semibold ${getScoreColor(data.healthScore)}`}>
              {getScoreLabel(data.healthScore)}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Basé sur votre profil de santé
            </p>

            {/* Quick Indicators */}
            <div className="flex justify-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
              <div className="text-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-1">
                  <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
                </div>
                <span className="text-xs text-muted-foreground">{language === 'fr' ? 'Naturel' : 'Natural'}</span>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-1">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground">{language === 'fr' ? 'Sûr' : 'Safe'}</span>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-info/10 rounded-full flex items-center justify-center mx-auto mb-1">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-info" />
                </div>
                <span className="text-xs text-muted-foreground">{language === 'fr' ? 'Équilibré' : 'Balanced'}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Analysis Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Mobile-optimized horizontal scrolling tabs */}
          <div className="relative">
            <TabsList className="w-full justify-start overflow-x-auto scrollbar-hide">
              <div className="flex space-x-1 min-w-max px-1">
                <TabsTrigger value="overview" className="flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-2">
                  {t.overview}
                </TabsTrigger>
                <TabsTrigger value="nutrition" className="flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-2">
                  {t.nutrition}
                </TabsTrigger>
                <TabsTrigger value="safety" className="flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-2">
                  {t.safety}
                </TabsTrigger>
                <TabsTrigger value="alternatives" className="flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-2">
                  {t.alternatives}
                </TabsTrigger>
                <TabsTrigger value="history" className="flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-2">
                  {t.history}
                </TabsTrigger>
              </div>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-4 mt-4">
            {/* Glycemic Index & Diabetic Impact */}
            <Card className="card-floating border-orange-200 bg-orange-50/30">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-orange-800">
                  <Activity className="w-5 h-5" />
                  <span>{t.glycemicImpact}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <div className={`text-2xl font-bold ${
                      safeData.glycemicIndex <= 55 ? 'text-green-600' : 
                      safeData.glycemicIndex <= 70 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {safeData.glycemicIndex}
                    </div>
                    <div className="text-xs text-gray-600">{t.glycemicIndex}</div>
                    <div className="text-xs mt-1">
                      {safeData.glycemicIndex <= 55 ? t.low : 
                       safeData.glycemicIndex <= 70 ? t.moderate : t.high}
                    </div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg border">
                    <div className={`text-2xl font-bold ${
                      safeData.diabeticAnalysis.carbImpact === 'low' ? 'text-green-600' : 
                      safeData.diabeticAnalysis.carbImpact === 'medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {safeData.nutrition.carbs}g
                    </div>
                    <div className="text-xs text-gray-600">{t.totalCarbs}</div>
                    <div className="text-xs mt-1">
                      {t.impact} {safeData.diabeticAnalysis.carbImpact === 'low' ? t.low : 
                              safeData.diabeticAnalysis.carbImpact === 'medium' ? t.moderate : t.high}
                    </div>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-blue-900 mb-1">{t.diabetesRecommendation}</p>
                  <p className="text-sm text-blue-800">{safeData.diabeticAnalysis.recommendation}</p>
                  <p className="text-xs text-blue-700 mt-2">
                    <strong>{t.recommendedPortion}</strong> {safeData.diabeticAnalysis.portionAdvice}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card className="card-floating">
              <CardHeader>
                <CardTitle className="text-lg">{t.categoriesBarcode}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-3 p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Barcode className="w-4 h-4 text-gray-600" />
                    <span className="font-mono text-sm">{safeData.barcode}</span>
                    <Badge variant="outline" className="text-xs">EAN-13</Badge>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {data.categories.map((category, index) => (
                    <Badge key={index} variant="secondary">
                      {category}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Nutrition Facts */}
            <Card className="card-floating">
              <CardHeader>
                <CardTitle className="text-lg">{t.nutritionalLabel}</CardTitle>
                <p className="text-sm text-gray-600">{t.for} {safeData.servingSize}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900">{safeData.nutrition.calories}</div>
                    <div className="text-xs text-gray-600">{t.calories}</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{safeData.nutrition.sugar}g</div>
                    <div className="text-xs text-gray-600">{t.sugars}</div>
                    <div className="text-xs text-red-500">{t.including} {safeData.nutrition.addedSugar}g {t.added}</div>
                  </div>
                </div>
                
                <div className="space-y-2 border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{t.proteins}</span>
                    <span className="font-semibold">{safeData.nutrition.protein}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{t.totalCarbs}</span>
                    <span className="font-semibold">{safeData.nutrition.carbs}g</span>
                  </div>
                  <div className="flex justify-between items-center pl-4">
                    <span className="text-sm text-gray-600">{t.fiber}</span>
                    <span className="text-green-600 font-medium">{safeData.nutrition.fiber}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{t.fats}</span>
                    <span className="font-semibold">{safeData.nutrition.fat}g</span>
                  </div>
                  <div className="flex justify-between items-center pl-4">
                    <span className="text-sm text-gray-600">{t.saturatedFat}</span>
                    <span className="text-orange-600 font-medium">{safeData.nutrition.saturatedFat}g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{t.sodium}</span>
                    <span className="font-semibold">{safeData.nutrition.sodium}mg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{t.potassium}</span>
                    <span className="font-semibold">{safeData.nutrition.potassium}mg</span>
                  </div>
                </div>

                <div className="border-t pt-3">
                  <p className="text-xs text-gray-500 mb-2">{t.vitaminsAndMinerals}</p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center">
                      <div className="font-medium">{safeData.nutrition.vitaminC}mg</div>
                      <div className="text-gray-500">Vit. C</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">{safeData.nutrition.calcium}mg</div>
                      <div className="text-gray-500">Calcium</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium">{safeData.nutrition.iron}mg</div>
                      <div className="text-gray-500">{t.iron}</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-4 mt-4">
            {/* Detailed Nutrition */}
            <Card className="card-floating">
              <CardHeader>
                <CardTitle className="text-lg">{t.nutritionalAnalysisDetailed}</CardTitle>
                <p className="text-sm text-gray-600">{t.for} {safeData.servingSize}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-blue-700">{t.proteins}</span>
                    <span className="text-sm font-bold">{safeData.nutrition.protein}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-500 h-3 rounded-full transition-all duration-300" 
                      style={{width: `${Math.min((safeData.nutrition.protein / 15) * 100, 100)}%`}}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{t.recommended}: 10-15g {t.perMeal}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-orange-700">{t.carbs}</span>
                    <span className="text-sm font-bold">{safeData.nutrition.carbs}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-orange-500 h-3 rounded-full transition-all duration-300" 
                      style={{width: `${Math.min((safeData.nutrition.carbs / 45) * 100, 100)}%`}}
                    ></div>
                  </div>
                  <p className="text-xs text-red-600 mt-1">⚠️ {t.highForDiabetics} ({t.max} 30-45g)</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-green-700">{t.fats}</span>
                    <span className="text-sm font-bold">{safeData.nutrition.fat}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full transition-all duration-300" 
                      style={{width: `${Math.min((safeData.nutrition.fat / 10) * 100, 100)}%`}}
                    ></div>
                  </div>
                  <p className="text-xs text-green-600 mt-1">✓ {t.lowInFats}</p>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-amber-700">{t.fiber}</span>
                    <span className="text-sm font-bold">{safeData.nutrition.fiber}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-amber-500 h-3 rounded-full transition-all duration-300" 
                      style={{width: `${Math.min((safeData.nutrition.fiber / 5) * 100, 100)}%`}}
                    ></div>
                  </div>
                  <p className="text-xs text-amber-600 mt-1">⚠️ {t.lowInFiber}</p>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-purple-700">{t.sugars}</span>
                    <span className="text-sm font-bold">{safeData.nutrition.sugar}g</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-purple-500 h-3 rounded-full transition-all duration-300" 
                      style={{width: `${Math.min((safeData.nutrition.sugar / 15) * 100, 100)}%`}}
                    ></div>
                  </div>
                  <p className="text-xs text-red-600 mt-1">⚠️ {t.including} {safeData.nutrition.addedSugar}g {t.addedSugars}</p>
                </div>
              </CardContent>
            </Card>

            {/* Macros Breakdown */}
            <Card className="card-floating">
              <CardHeader>
                <CardTitle className="text-lg">{t.macronutrientBreakdown}</CardTitle>
                <p className="text-sm text-gray-600">{safeData.nutrition.calories} {t.totalCalories}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium">{t.proteins}</span>
                    </div>
                    <span className="text-sm font-bold">{Math.round((safeData.nutrition.protein * 4 / safeData.nutrition.calories) * 100)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                      <span className="text-sm font-medium">{t.carbs}</span>
                    </div>
                    <span className="text-sm font-bold">{Math.round((safeData.nutrition.carbs * 4 / safeData.nutrition.calories) * 100)}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium">{t.fats}</span>
                    </div>
                    <span className="text-sm font-bold">{Math.round((safeData.nutrition.fat * 9 / safeData.nutrition.calories) * 100)}%</span>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-xs text-yellow-800">
                    <strong>{t.diabeticImpact}</strong> {t.carbProteinRatio} ({Math.round(safeData.nutrition.carbs / safeData.nutrition.protein * 10) / 10}:1). 
                    {t.ideal}: &lt;2:1 {t.betterGlycemicControl}.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="safety" className="space-y-4 mt-4">
            {/* Safety Overview */}
            <Card className="card-floating">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="w-5 h-5" />
                  <span>{t.safetyOverview}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`p-4 rounded-lg ${
                  data.safety.riskLevel === 'low' ? 'bg-success/10 border border-success/20' :
                  data.safety.riskLevel === 'medium' ? 'bg-warning/10 border border-warning/20' :
                  'bg-destructive/10 border border-destructive/20'
                }`}>
                  <div className="flex items-center space-x-2">
                    {data.safety.riskLevel === 'low' ? (
                      <CheckCircle className="w-5 h-5 text-success" />
                    ) : data.safety.riskLevel === 'medium' ? (
                      <AlertTriangle className="w-5 h-5 text-warning" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    )}
                    <div>
                      <p className="font-medium">
                        {t.riskLevel} {data.safety.riskLevel === 'low' ? t.low : 
                               data.safety.riskLevel === 'medium' ? t.moderate : t.high}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Basé sur votre profil de santé
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Allergens */}
            {data.safety.allergens.length > 0 && (
              <Card className="card-floating">
                <CardHeader>
                  <CardTitle className="text-lg">{t.allergens}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {data.safety.allergens.map((allergen, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-warning/10 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-warning" />
                          <span className="font-medium">{allergen}</span>
                        </div>
                        <Badge variant="outline" className="border-warning text-warning">
                          Attention
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Warnings */}
            {data.safety.warnings.length > 0 && (
              <Card className="card-floating">
                <CardHeader>
                  <CardTitle className="text-lg">{t.warnings}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {data.safety.warnings.map((warning, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      warning.severity === 'info' ? 'bg-info/10 border-info/20' :
                      warning.severity === 'warning' ? 'bg-warning/10 border-warning/20' :
                      'bg-destructive/10 border-destructive/20'
                    }`}>
                      <div className="flex items-start space-x-2">
                        <Info className={`w-4 h-4 mt-0.5 ${
                          warning.severity === 'info' ? 'text-info' :
                          warning.severity === 'warning' ? 'text-warning' :
                          'text-destructive'
                        }`} />
                        <div>
                          <p className="font-medium text-sm">{warning.type}</p>
                          <p className="text-sm text-muted-foreground">{warning.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="alternatives" className="space-y-4 mt-4">
            <ProductAlternatives 
              currentProduct={data.foodName}
              language={language}
            />
          </TabsContent>

          <TabsContent value="history" className="space-y-4 mt-4">
            <ScanHistory 
              language={language}
              onItemClick={(item) => {
                // Handle item click - could open analysis for that item
                toast({
                  title: language === 'fr' ? "Analyse chargée" : "Analysis loaded",
                  description: language === 'fr' 
                    ? `Affichage de l'analyse pour ${item.foodName}`
                    : `Showing analysis for ${item.foodName}`
                });
              }}
            />
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:space-x-3 sm:gap-0">
          <Button 
            variant="hero" 
            className="flex-1 h-12 sm:h-10"
            onClick={() => {
              if (onChatOpen) {
                onChatOpen();
                toast({
                  title: "Dr. Wellix IA",
                  description: "Votre nutritionniste personnel est prêt à vous aider",
                });
              }
            }}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {t.talkToExpert}
          </Button>
          <Button variant="outline" className="flex-1 h-12 sm:h-10" onClick={onClose}>
            {t.newAnalysis}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;