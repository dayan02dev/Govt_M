import { useState } from 'react';
import { Share2, Link as LinkIcon, Clock, Shield, QrCode, Copy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/useTranslation';

export const ShareRecords = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [labs, setLabs] = useState(true);
  const [imaging, setImaging] = useState(true);
  const [consults, setConsults] = useState(true);
  const [prescriptions, setPrescriptions] = useState(false);
  const [expiresIn, setExpiresIn] = useState('7'); // days
  const [link, setLink] = useState<string | null>(null);
  const [showQR, setShowQR] = useState(false);

  const handleGenerate = () => {
    const token = Math.random().toString(36).slice(2, 10);
    const shareLink = `${window.location.origin}/share/${token}`;
    setLink(shareLink);
    toast({ title: t('share.ready'), description: t('share.readyDesc') });
  };

  const handleCopy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      toast({ title: 'Copied', description: 'Link copied to clipboard' });
    } catch {}
  };

  return (
    <div className="p-4 max-w-3xl mx-auto md:ml-60">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-primary" />
            {t('home.shareRecords')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">{t('records.labs')}</p>
                  <p className="text-xs text-muted-foreground">{t('share.labsDesc')}</p>
                </div>
                <Switch checked={labs} onCheckedChange={setLabs} />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">{t('records.imaging')}</p>
                  <p className="text-xs text-muted-foreground">{t('share.imagingDesc')}</p>
                </div>
                <Switch checked={imaging} onCheckedChange={setImaging} />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">{t('records.consultations')}</p>
                  <p className="text-xs text-muted-foreground">{t('share.consultationsDesc')}</p>
                </div>
                <Switch checked={consults} onCheckedChange={setConsults} />
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium text-sm">{t('records.prescriptions')}</p>
                  <p className="text-xs text-muted-foreground">{t('share.prescriptionsDesc')}</p>
                </div>
                <Switch checked={prescriptions} onCheckedChange={setPrescriptions} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-3 border rounded-lg">
                <Label htmlFor="expires" className="text-sm">{t('share.expiresIn')}</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Input id="expires" type="number" min={1} max={30} value={expiresIn} onChange={(e) => setExpiresIn(e.target.value)} className="w-24" />
                  <span className="text-sm text-muted-foreground">{t('share.days')}</span>
                </div>
              </div>
              <div className="p-3 border rounded-lg">
                <p className="text-sm font-medium mb-1 flex items-center gap-2"><Shield className="w-4 h-4" /> {t('share.privacyTitle')}</p>
                <p className="text-xs text-muted-foreground">{t('share.privacyDesc')}</p>
              </div>
            </div>
          </div>

          {!link ? (
            <div className="flex justify-end">
              <Button onClick={handleGenerate} className="gap-2">
                <LinkIcon className="w-4 h-4" /> {t('actions.generateLink')}
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <p className="text-xs text-muted-foreground mb-2">{t('share.link')}</p>
                <div className="flex items-center gap-2">
                  <Input readOnly value={link} className="flex-1" />
                  <Button variant="outline" className="gap-2" onClick={handleCopy}>
                    <Copy className="w-4 h-4" /> {t('actions.copy')}
                  </Button>
                </div>
                <div className="mt-2">
                  <Badge variant="secondary" className="text-xs"><Clock className="w-3 h-3 mr-1" /> {t('share.expiresInText').replace('{days}', expiresIn)}</Badge>
                </div>
              </div>
              <div className="p-4 border rounded-lg text-center">
                <p className="text-xs text-muted-foreground mb-2 flex items-center gap-2 justify-center"><QrCode className="w-4 h-4" /> {t('share.qr')}</p>
                <div className="w-40 h-40 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20 mx-auto flex items-center justify-center">
                  <div className="w-32 h-32 bg-white grid grid-cols-6 gap-1 p-2">
                    {Array.from({ length: 36 }).map((_, i) => (
                      <div key={i} className={`w-full h-3 ${i % 2 === 0 ? 'bg-black' : 'bg-gray-200'}`} />
                    ))}
                  </div>
                </div>
                <div className="mt-2">
                  <Button variant="outline" onClick={() => setShowQR((s) => !s)}>
                    {showQR ? t('share.hideQR') : t('share.showQR')}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ShareRecords;
