import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock, 
  TrendingUp, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Trash2,
  Eye,
  Calendar,
  ArrowRight,
  Camera
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr, enUS } from "date-fns/locale";

interface ScanHistoryItem {
  id: string;
  foodName: string;
  image: string;
  healthScore: number;
  scanDate: Date;
  category: string;
  quickSummary: string;
}

interface ScanHistoryProps {
  language: 'fr' | 'en';
  onItemClick?: (item: ScanHistoryItem) => void;
}

const ScanHistory = ({ language, onItemClick }: ScanHistoryProps) => {
  const [filter, setFilter] = useState<'all' | 'recent' | 'healthy' | 'unhealthy'>('all');

  const translations = {
    fr: {
      title: "Historique des Scans",
      subtitle: "Vos analyses récentes",
      viewAll: "Voir Tout",
      filter: "Filtrer",
      all: "Tous",
      recent: "Récents",
      healthy: "Sains",
      unhealthy: "À éviter",
      searchPlaceholder: "Rechercher dans l'historique...",
      viewDetails: "Voir Détails",
      delete: "Supprimer",
      scanDate: "Scanné",
      healthScore: "Score",
      noScans: "Aucun scan trouvé",
      noScansDescription: "Commencez à scanner vos aliments pour voir votre historique ici",
      startScanning: "Commencer à Scanner",
      categories: {
        fruit: "Fruit",
        vegetable: "Légume", 
        snack: "Snack",
        beverage: "Boisson",
        dairy: "Produit Laitier",
        grain: "Céréales",
        protein: "Protéine"
      }
    },
    en: {
      title: "Scan History",
      subtitle: "Your recent analyses",
      viewAll: "View All",
      filter: "Filter",
      all: "All",
      recent: "Recent",
      healthy: "Healthy",
      unhealthy: "Avoid",
      searchPlaceholder: "Search in history...",
      viewDetails: "View Details",
      delete: "Delete",
      scanDate: "Scanned",
      healthScore: "Score",
      noScans: "No scans found",
      noScansDescription: "Start scanning your food to see your history here",
      startScanning: "Start Scanning",
      categories: {
        fruit: "Fruit",
        vegetable: "Vegetable",
        snack: "Snack", 
        beverage: "Beverage",
        dairy: "Dairy",
        grain: "Grains",
        protein: "Protein"
      }
    }
  };

  const t = translations[language];

  // Realistic scan history for diabetic user - breakfast focused
  const mockScanHistory: ScanHistoryItem[] = [
    {
      id: "1",
      foodName: language === 'fr' ? "Pain Complet Bio" : "Organic Whole Wheat Bread",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=60&h=60&fit=crop&auto=format",
      healthScore: 72,
      scanDate: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      category: "grain",
      quickSummary: language === 'fr' ? "IG modéré, riche en fibres" : "Moderate GI, high fiber"
    },
    {
      id: "2",
      foodName: language === 'fr' ? "Corn Flakes Kellogg's" : "Kellogg's Corn Flakes",
      image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=60&h=60&fit=crop&auto=format",
      healthScore: 42,
      scanDate: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago (this morning)
      category: "grain",
      quickSummary: language === 'fr' ? "IG élevé (81) - attention diabète" : "High GI (81) - diabetes caution"
    },
    {
      id: "3",
      foodName: language === 'fr' ? "Yaourt Grec 0% Sucre" : "Greek Yogurt 0% Sugar",
      image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=60&h=60&fit=crop&auto=format",
      healthScore: 84,
      scanDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      category: "dairy",
      quickSummary: language === 'fr' ? "Parfait pour diabétiques" : "Perfect for diabetics"
    },
    {
      id: "4",
      foodName: language === 'fr' ? "Flocons d'Avoine" : "Oat Flakes",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=60&h=60&fit=crop&auto=format",
      healthScore: 78,
      scanDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      category: "grain",
      quickSummary: language === 'fr' ? "Bêta-glucanes bénéfiques" : "Beneficial beta-glucans"
    },
    {
      id: "5",
      foodName: language === 'fr' ? "Chocolat Noir 85%" : "Dark Chocolate 85%",
      image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=60&h=60&fit=crop&auto=format",
      healthScore: 65,
      scanDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      category: "snack",
      quickSummary: language === 'fr' ? "Modération recommandée" : "Moderation recommended"
    },
    {
      id: "6",
      foodName: language === 'fr' ? "Pomme Gala Bio" : "Organic Gala Apple",
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=60&h=60&fit=crop&auto=format",
      healthScore: 88,
      scanDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      category: "fruit",
      quickSummary: language === 'fr' ? "Fibres stabilisent glycémie" : "Fiber stabilizes blood sugar"
    }
  ];

  const filteredHistory = mockScanHistory.filter(item => {
    switch (filter) {
      case 'recent':
        return item.scanDate > new Date(Date.now() - 24 * 60 * 60 * 1000);
      case 'healthy':
        return item.healthScore >= 70;
      case 'unhealthy':
        return item.healthScore < 50;
      default:
        return true;
    }
  });

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return "bg-success/10 text-success border-success/20";
    if (score >= 60) return "bg-warning/10 text-warning border-warning/20";
    return "bg-destructive/10 text-destructive border-destructive/20";
  };

  if (filteredHistory.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Clock className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">{t.noScans}</h3>
        <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
          {t.noScansDescription}
        </p>
        <Button variant="wellness">
          <Camera className="w-4 h-4 mr-2" />
          {t.startScanning}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-display font-bold gradient-text">
            {t.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {t.subtitle}
          </p>
        </div>
        <Button variant="outline" size="sm">
          {t.viewAll}
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      {/* Filter Tabs - Mobile Optimized */}
      <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex space-x-2 min-w-max px-1">
          {(['all', 'recent', 'healthy', 'unhealthy'] as const).map((filterOption) => (
            <button
              key={filterOption}
              onClick={() => setFilter(filterOption)}
              className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 touch-manipulation ${
                filter === filterOption
                  ? 'glass-effect bg-primary/10 text-primary border border-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              {t[filterOption]}
            </button>
          ))}
        </div>
      </div>

      {/* History Items */}
      <div className="space-y-3">
        {filteredHistory.map((item) => (
          <Card key={item.id} className="card-floating hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => onItemClick?.(item)}>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="relative flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.foodName}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover"
                  />
                  <div className="absolute -top-1 -right-1">
                    <Badge className={`text-xs px-1 py-0.5 sm:px-1.5 ${getScoreBadgeColor(item.healthScore)}`}>
                      {item.healthScore}
                    </Badge>
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm truncate">{item.foodName}</h4>
                      <p className="text-xs text-muted-foreground truncate">{item.quickSummary}</p>
                      
                      <div className="flex items-center space-x-3 mt-2">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(item.scanDate, { 
                              addSuffix: true, 
                              locale: language === 'fr' ? fr : enUS 
                            })}
                          </span>
                        </div>
                        
                        <Badge variant="outline" className="text-xs px-2 py-0.5">
                          {t.categories[item.category as keyof typeof t.categories]}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 sm:space-x-2 ml-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 touch-manipulation">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive touch-manipulation">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats Summary */}
      <Card className="card-floating bg-gradient-wellness/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <div>
                <p className="font-semibold text-sm">
                  {language === 'fr' ? "Score Moyen" : "Average Score"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {language === 'fr' ? "Cette semaine" : "This week"}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                {Math.round(filteredHistory.reduce((acc, item) => acc + item.healthScore, 0) / filteredHistory.length)}
              </div>
              <div className="text-xs text-muted-foreground">/100</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ScanHistory;