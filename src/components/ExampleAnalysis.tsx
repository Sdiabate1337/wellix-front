import React from 'react';
import AnalysisResults from './AnalysisResults';

// Realistic industry product example: Kellogg's Corn Flakes with milk
const cornFlakesAnalysisData = {
  foodName: "Corn Flakes Original",
  brand: "Kellogg's",
  barcode: "3017620422003",
  confidence: 96,
  healthScore: 42, // Moderate - fortified but high sugar/sodium
  diabeticScore: 35, // Concerning for diabetics
  glycemicIndex: 81, // High glycemic index
  image: "/corn-flake.jpg",
  categories: ["Céréales", "Petit-déjeuner", "Céréales enrichies", "Produits transformés"],
  servingSize: "30g + 125ml lait demi-écrémé",
  nutrition: {
    calories: 180,
    protein: 8.0,
    carbs: 30.0,
    fat: 2.5,
    saturatedFat: 1.5,
    fiber: 1.0,
    sugar: 9.0, // 3.0g from cereal + 6g from milk
    addedSugar: 3.0, // Only from cereal
    sodium: 390,
    potassium: 180,
    cholesterol: 5,
    vitaminC: 12, // Fortified
    calcium: 150, // From milk + fortification
    iron: 4.5 // Fortified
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
    allergens: ["Gluten", "Lait", "Peut contenir traces de noix et soja"],
    warnings: [
      {
        type: "Sodium Élevé",
        message: "390mg de sodium par portion - surveiller si hypertension associée au diabète",
        severity: 'warning' as const
      },
      {
        type: "Vitamines Ajoutées",
        message: "Céréales enrichies - vérifier interactions avec suppléments vitaminiques",
        severity: 'info' as const
      },
      {
        type: "Index Glycémique Élevé",
        message: "Absorption rapide des glucides - risque de pic glycémique important",
        severity: 'warning' as const
      }
    ]
  },
  ingredients: [
    {
      name: "Maïs (87%)",
      category: "Céréale",
      healthImpact: 'neutral' as const,
      diabeticImpact: 'concerning' as const
    },
    {
      name: "Sucre",
      category: "Édulcorant",
      healthImpact: 'negative' as const,
      diabeticImpact: 'concerning' as const
    },
    {
      name: "Sel",
      category: "Conservateur",
      healthImpact: 'negative' as const,
      diabeticImpact: 'neutral' as const
    },
    {
      name: "Extrait de malt d'orge",
      category: "Arôme",
      healthImpact: 'neutral' as const,
      diabeticImpact: 'concerning' as const
    },
    {
      name: "Vitamines (B1, B2, B3, B6, B9, B12)",
      category: "Enrichissement",
      healthImpact: 'positive' as const,
      diabeticImpact: 'beneficial' as const
    },
    {
      name: "Fer",
      category: "Minéral",
      healthImpact: 'positive' as const,
      diabeticImpact: 'beneficial' as const
    },
    {
      name: "Lait demi-écrémé",
      category: "Produit laitier",
      healthImpact: 'positive' as const,
      diabeticImpact: 'neutral' as const
    }
  ]
};

// Alternative example: Organic Apple (much better for diabetics)
const organicAppleData = {
  foodName: "Pomme Bio Gala",
  brand: "Bio Vergers de France",
  barcode: "3250391234567",
  confidence: 95,
  healthScore: 88,
  diabeticScore: 82,
  glycemicIndex: 36, // Low glycemic index
  image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop&auto=format",
  categories: ["Fruits", "Fruits frais", "Pommes", "Agriculture biologique"],
  servingSize: "150g (1 pomme moyenne)",
  nutrition: {
    calories: 78,
    protein: 0.4,
    carbs: 20.6,
    fat: 0.2,
    saturatedFat: 0.1,
    fiber: 3.6,
    sugar: 15.5, // Natural sugars
    addedSugar: 0, // No added sugar
    sodium: 1,
    potassium: 158,
    cholesterol: 0,
    vitaminC: 7,
    calcium: 9,
    iron: 0.2
  },
  diabeticAnalysis: {
    carbImpact: 'low' as const,
    sugarContent: 'medium' as const,
    fiberBenefit: 'high' as const,
    recommendation: "✅ EXCELLENT CHOIX - Les fibres ralentissent l'absorption du sucre naturel. La pomme aide à stabiliser la glycémie et apporte des antioxydants bénéfiques.",
    portionAdvice: "1 pomme moyenne (150g) est parfaite. Consommer avec la peau pour maximiser les fibres. Idéal en collation ou avec des protéines."
  },
  safety: {
    riskLevel: 'low' as const,
    allergens: [],
    warnings: [
      {
        type: "Information",
        message: "Laver soigneusement avant consommation même si bio",
        severity: 'info' as const
      }
    ]
  },
  ingredients: [
    {
      name: "Pomme biologique",
      category: "Fruit",
      healthImpact: 'positive' as const,
      diabeticImpact: 'beneficial' as const
    }
  ]
};

interface ExampleAnalysisProps {
  onClose: () => void;
  productType?: 'cereal' | 'fruit';
  language?: 'fr' | 'en';
}

const ExampleAnalysis: React.FC<ExampleAnalysisProps> = ({ 
  onClose, 
  productType = 'cereal',
  language = 'fr' 
}) => {
  const data = productType === 'cereal' ? cornFlakesAnalysisData : organicAppleData;
  
  return (
    <AnalysisResults 
      data={data}
      onClose={onClose}
      onChatOpen={() => {
        // This would need to be passed down from parent component
        console.log('Chat open requested from ExampleAnalysis');
      }}
      language={language}
    />
  );
};

export default ExampleAnalysis;
