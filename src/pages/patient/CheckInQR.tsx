import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, Download, Wallet } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export const CheckInQR = () => {
  const { t } = useTranslation();
  return (
    <div className="p-4 max-w-3xl mx-auto md:ml-60">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary" />
            {t('appointments.checkIn')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col items-center">
            {/* QR placeholder */}
            <div className="w-56 h-56 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20 flex items-center justify-center">
              <div className="w-44 h-44 bg-white grid grid-cols-6 gap-1 p-2">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className={`w-full h-3 ${i % 3 === 0 ? 'bg-black' : 'bg-gray-200'}`} />
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">{t('checkin.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-muted rounded">
              <p className="text-xs text-muted-foreground">{t('profile.name')}</p>
              <p className="font-medium">Anita Sharma</p>
            </div>
            <div className="p-3 bg-muted rounded">
              <p className="text-xs text-muted-foreground">{t('profile.abha')}</p>
              <p className="font-medium">12-3456-7890-1234</p>
            </div>
            <div className="p-3 bg-muted rounded">
              <p className="text-xs text-muted-foreground">{t('appointments.upcoming')}</p>
              <p className="font-medium">Oct 15, 10:30 AM</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Wallet className="w-4 h-4" /> {t('actions.saveToWallet')}
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" /> {t('records.download')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CheckInQR;
