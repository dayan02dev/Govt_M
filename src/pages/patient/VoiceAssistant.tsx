import { useState } from 'react';
import { Mic, Square, Send, Volume2, Sparkles, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useTranslation } from '@/hooks/useTranslation';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export const VoiceAssistant = () => {
  const { t } = useTranslation();
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Hi Anita! I can help with your medicines, reports and appointments. Try: “When should I take Metformin?”',
    },
  ]);

  const suggestions = [
    t('voice.explainReport'),
    t('meds.current'),
    t('appointments.bookNew'),
    t('appointments.upcoming'),
  ];

  const handleListenToggle = () => {
    if (!listening) {
      setListening(true);
    } else {
      setListening(false);
      // Simulate converting speech to text and responding
      setLoading(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: 'user', content: 'What are my medicines for today?' },
          {
            role: 'assistant',
            content:
              'You have 2 medicines due today: Metformin 500mg in the morning and Amlodipine 5mg at night.',
          },
        ]);
        setLoading(false);
      }, 1200);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            userMsg.toLowerCase().includes('lab')
              ? 'Your cholesterol was high in the last test. Consider dietary changes and speak with your doctor.'
              : 'Here’s what I found. Would you like me to add a reminder or share this with your doctor?',
        },
      ]);
      setLoading(false);
    }, 1000);
  };

  const handleSuggestion = (text: string) => {
    setInput(text);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto md:ml-60 space-y-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            {t('voice.assistant')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Suggestions */}
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="cursor-pointer"
                onClick={() => handleSuggestion(s)}
              >
                <Volume2 className="w-3 h-3 mr-1" /> {s}
              </Badge>
            ))}
          </div>

          {/* Conversation */}
          <div className="space-y-3 max-h-[50vh] overflow-auto pr-1">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`rounded-lg px-3 py-2 max-w-[85%] text-sm ${
                    m.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                Thinking...
              </div>
            )}
          </div>

          {/* Input row */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input
                placeholder={t('voice.placeholder')}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
            </div>
            <Button onClick={handleSend} disabled={loading || !input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </div>

          {/* Mic control */}
          <div className="flex items-center justify-center pt-2">
            <Button
              size="lg"
              variant={listening ? 'destructive' : 'default'}
              className="rounded-full w-16 h-16"
              onClick={handleListenToggle}
            >
              {listening ? <Square className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoiceAssistant;
