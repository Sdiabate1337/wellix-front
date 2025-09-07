import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, TrendingUp, Heart, ShoppingCart, Zap } from "lucide-react";

interface Alternative {
  id: string;
  name: string;
  brand: string;
  image: string;
  healthScore: number;
  price: string;
  improvements: string[];
  badges: string[];
  reason: string;
}

interface ProductAlternativesProps {
  currentProduct: string;
  language: 'fr' | 'en';
}

const ProductAlternatives = ({ currentProduct, language }: ProductAlternativesProps) => {
  const translations = {
    fr: {
      title: "Meilleures Alternatives",
      subtitle: `Découvrez des options plus saines que ${currentProduct}`,
      healthScore: "Score Santé",
      improvements: "Améliorations",
      whyBetter: "Pourquoi c'est mieux",
      viewDetails: "Voir Détails",
      addToCart: "Ajouter au Panier",
      organic: "Bio",
      lowSugar: "Faible en Sucre",
      highFiber: "Riche en Fibres",
      noAdditives: "Sans Additifs",
      localProduct: "Produit Local",
      recommended: "Recommandé",
      bestChoice: "Meilleur Choix",
      popular: "Populaire"
    },
    en: {
      title: "Better Alternatives",
      subtitle: `Discover healthier options than ${currentProduct}`,
      healthScore: "Health Score",
      improvements: "Improvements",
      whyBetter: "Why it's better",
      viewDetails: "View Details",
      addToCart: "Add to Cart",
      organic: "Organic",
      lowSugar: "Low Sugar",
      highFiber: "High Fiber",
      noAdditives: "No Additives",
      localProduct: "Local Product",
      recommended: "Recommended",
      bestChoice: "Best Choice",
      popular: "Popular"
    }
  };

  const t = translations[language];

  // Realistic alternatives for Corn Flakes breakfast
  const alternatives: Alternative[] = [
    {
      id: "1",
      name: language === 'fr' ? "Flocons d'Avoine Complets" : "Whole Oat Flakes",
      brand: "Quaker Oats",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=100&h=100&fit=crop&auto=format",
      healthScore: 78,
      price: "€3.20",
      improvements: [language === 'fr' ? "IG plus bas (55)" : "Lower GI (55)", language === 'fr' ? "Riche en fibres" : "High fiber"],
      badges: [t.recommended, t.highFiber],
      reason: language === 'fr' 
        ? "Bêta-glucanes qui ralentissent l'absorption du glucose. Index glycémique modéré." 
        : "Beta-glucans slow glucose absorption. Moderate glycemic index."
    },
    {
      id: "2", 
      name: language === 'fr' ? "Muesli Sans Sucre Ajouté" : "Sugar-Free Muesli",
      brand: "Familia",
      image: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=100&h=100&fit=crop&auto=format",
      healthScore: 72,
      price: "€4.50",
      improvements: [language === 'fr' ? "Pas de sucre ajouté" : "No added sugar", language === 'fr' ? "Fruits secs naturels" : "Natural dried fruits"],
      badges: [t.noAdditives, t.bestChoice],
      reason: language === 'fr' 
        ? "Mélange de céréales complètes et fruits secs. Impact glycémique réduit grâce aux fibres."
        : "Mix of whole grains and dried fruits. Reduced glycemic impact thanks to fiber."
    },
    {
      id: "3",
      name: language === 'fr' ? "All-Bran Original" : "All-Bran Original",
      brand: "Kellogg's",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop&auto=format",
      healthScore: 69,
      price: "€3.80",
      improvements: [language === 'fr' ? "Très riche en fibres (27g)" : "Very high fiber (27g)", language === 'fr' ? "Aide la digestion" : "Aids digestion"],
      badges: [t.highFiber, t.recommended],
      reason: language === 'fr' 
        ? "Teneur exceptionnelle en fibres qui stabilise la glycémie et améliore la satiété."
        : "Exceptional fiber content that stabilizes blood sugar and improves satiety."
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 80) return "text-primary";
    return "text-warning";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 90) return "from-success/20 to-success/5";
    if (score >= 80) return "from-primary/20 to-primary/5";
    return "from-warning/20 to-warning/5";
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-xl font-display font-bold gradient-text mb-2">
          {t.title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {t.subtitle}
        </p>
      </div>

      <div className="space-y-4">
        {alternatives.map((alternative) => (
          <Card key={alternative.id} className="card-floating hover:shadow-lg transition-all duration-300">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-start space-x-3 sm:space-x-4">
                <div className="relative flex-shrink-0">
                  <img 
                    src={alternative.image} 
                    alt={alternative.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover"
                  />
                  <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2">
                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br ${getScoreGradient(alternative.healthScore)} flex items-center justify-center border-2 border-white shadow-sm`}>
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-success fill-current" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-sm truncate">{alternative.name}</h4>
                      <p className="text-xs text-muted-foreground">{alternative.brand}</p>
                    </div>
                    <div className="text-right ml-2">
                      <div className={`text-lg font-bold ${getScoreColor(alternative.healthScore)}`}>
                        {alternative.healthScore}
                      </div>
                      <div className="text-xs text-muted-foreground">{t.healthScore}</div>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {alternative.badges.map((badge, index) => (
                      <Badge key={index} variant="secondary" className="text-xs px-2 py-0.5">
                        {badge}
                      </Badge>
                    ))}
                  </div>

                  {/* Improvements */}
                  <div className="mb-3">
                    <div className="flex items-center space-x-1 mb-1">
                      <TrendingUp className="w-3 h-3 text-success" />
                      <span className="text-xs font-medium text-success">{t.improvements}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {alternative.improvements.map((improvement, index) => (
                        <span key={index} className="text-xs bg-success/10 text-success px-2 py-0.5 rounded-full">
                          {improvement}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reason */}
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    <span className="font-medium">{t.whyBetter}:</span> {alternative.reason}
                  </p>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-0">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-primary">{alternative.price}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="text-xs px-3 h-8 sm:h-7 flex-1 sm:flex-none">
                        {t.viewDetails}
                      </Button>
                      <Button variant="wellness" size="sm" className="text-xs px-3 h-8 sm:h-7 flex-1 sm:flex-none">
                        <Heart className="w-3 h-3 mr-1" />
                        <span className="hidden sm:inline">{t.addToCart}</span>
                        <span className="sm:hidden">{language === 'fr' ? 'Ajouter' : 'Add'}</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <Card className="card-floating bg-gradient-wellness/5 border-primary/20">
        <CardContent className="p-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="font-semibold text-primary">
              {language === 'fr' ? "Découvrez plus d'alternatives" : "Discover more alternatives"}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            {language === 'fr' 
              ? "Accédez à notre base de données de plus de 10,000 produits alternatifs"
              : "Access our database of over 10,000 alternative products"
            }
          </p>
          <Button variant="wellness" size="sm" className="w-full">
            <ShoppingCart className="w-4 h-4 mr-2" />
            {language === 'fr' ? "Explorer le Catalogue" : "Explore Catalog"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductAlternatives;