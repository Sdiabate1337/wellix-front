import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Send, Mic, MicOff, Bot, User, ArrowLeft, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AiNutritionist from "@/assets/ai-nutritionist.png";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  typing?: boolean;
}

interface ChatInterfaceProps {
  onClose: () => void;
  language?: 'fr' | 'en';
}

const ChatInterface = ({ onClose, language = 'fr' }: ChatInterfaceProps) => {
  const translations = {
    fr: {
      drWellix: "Dr. Wellix IA",
      online: "En ligne",
      aiNutritionist: "Nutritionniste IA",
      initialMessage: "Bonjour ! Je suis Dr. Wellix, votre nutritionniste IA personnel. Je suis là pour répondre à toutes vos questions sur la nutrition, l'alimentation et le bien-être. Comment puis-je vous aider aujourd'hui ?",
      suggestions: "Suggestions :",
      placeholder: "Posez votre question nutrition...",
      recordingStarted: "Enregistrement en cours",
      recordingStartedDesc: "Parlez maintenant, je vous écoute...",
      recordingEnded: "Enregistrement terminé",
      recordingEndedDesc: "Traitement de votre message vocal...",
      quickSuggestions: [
        "Est-ce que ce produit est bon pour ma santé ?",
        "Quels sont les bienfaits de cette alimentation ?",
        "Comment améliorer mon équilibre nutritionnel ?",
        "Que manger pour perdre du poids sainement ?",
        "Quels aliments éviter en cas d'allergie ?",
        "Comment lire les étiquettes nutritionnelles ?"
      ],
      aiResponses: [
        "Excellente question ! D'après mon analyse, je peux vous donner plusieurs conseils personnalisés. Tout d'abord, il est important de considérer votre profil nutritionnel personnel...",
        "Merci de me faire confiance pour vos questions nutritionnelles. Basé sur les dernières recherches scientifiques, voici ce que je recommande...",
        "C'est un sujet très important pour votre bien-être. Laissez-moi vous expliquer les aspects clés à retenir...",
        "Parfait ! Je peux vous aider avec cela. En tant que votre nutritionniste IA, voici mon analyse détaillée..."
      ]
    },
    en: {
      drWellix: "Dr. Wellix AI",
      online: "Online",
      aiNutritionist: "AI Nutritionist",
      initialMessage: "Hello! I'm Dr. Wellix, your personal AI nutritionist. I'm here to answer all your questions about nutrition, diet, and wellness. How can I help you today?",
      suggestions: "Suggestions:",
      placeholder: "Ask your nutrition question...",
      recordingStarted: "Recording started",
      recordingStartedDesc: "Speak now, I'm listening...",
      recordingEnded: "Recording ended",
      recordingEndedDesc: "Processing your voice message...",
      quickSuggestions: [
        "Is this product good for my health?",
        "What are the benefits of this diet?",
        "How can I improve my nutritional balance?",
        "What should I eat to lose weight healthily?",
        "Which foods should I avoid with allergies?",
        "How do I read nutrition labels?"
      ],
      aiResponses: [
        "Excellent question! Based on my analysis, I can give you several personalized recommendations. First, it's important to consider your personal nutritional profile...",
        "Thank you for trusting me with your nutrition questions. Based on the latest scientific research, here's what I recommend...",
        "This is a very important topic for your well-being. Let me explain the key aspects to remember...",
        "Perfect! I can help you with that. As your AI nutritionist, here's my detailed analysis..."
      ]
    }
  };

  const t = translations[language];

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: t.initialMessage,
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(text),
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): string => {
    return t.aiResponses[Math.floor(Math.random() * t.aiResponses.length)];
  };

  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      toast({
        title: t.recordingEnded,
        description: t.recordingEndedDesc,
      });
    } else {
      setIsRecording(true);
      toast({
        title: t.recordingStarted,
        description: t.recordingStartedDesc,
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputText);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white/80 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onClose}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <Avatar className="w-10 h-10">
            <AvatarImage src={AiNutritionist} alt="Dr. Wellix" />
            <AvatarFallback className="bg-gradient-wellness text-white">
              <Bot className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
          
          <div>
            <h2 className="font-display font-semibold">{t.drWellix}</h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs text-muted-foreground">{t.online}</span>
            </div>
          </div>
        </div>
        
        <Badge className="bg-wellness-mint text-wellness-forest">
          <Sparkles className="w-3 h-3 mr-1" />
          {t.aiNutritionist}
        </Badge>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex space-x-3 max-w-[85%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <Avatar className="w-8 h-8 flex-shrink-0">
                {message.sender === 'ai' ? (
                  <>
                    <AvatarImage src={AiNutritionist} alt="Dr. Wellix" />
                    <AvatarFallback className="bg-gradient-wellness text-white">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </>
                ) : (
                  <AvatarFallback className="bg-secondary">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                )}
              </Avatar>
              
              <div className={`rounded-2xl px-4 py-3 ${
                message.sender === 'user' 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted'
              }`}>
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex space-x-3 max-w-[85%]">
              <Avatar className="w-8 h-8">
                <AvatarImage src={AiNutritionist} alt="Dr. Wellix" />
                <AvatarFallback className="bg-gradient-wellness text-white">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              
              <div className="bg-muted rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-muted-foreground mb-2">{t.suggestions}</p>
          <div className="flex flex-wrap gap-2">
            {t.quickSuggestions.slice(0, 3).map((suggestion, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="text-xs h-8"
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t bg-white/80 backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <Button
            variant={isRecording ? "destructive" : "ghost"}
            size="icon"
            onClick={handleVoiceInput}
          >
            {isRecording ? (
              <MicOff className="w-5 h-5" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </Button>
          
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={t.placeholder}
            className="flex-1"
            maxLength={500}
          />
          
          <Button
            variant={inputText.trim() ? "default" : "ghost"}
            size="icon"
            onClick={() => sendMessage(inputText)}
            disabled={!inputText.trim()}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        {inputText.length > 400 && (
          <p className="text-xs text-muted-foreground mt-1 text-right">
            {inputText.length}/500
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;