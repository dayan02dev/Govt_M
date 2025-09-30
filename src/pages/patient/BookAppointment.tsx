import { useState } from 'react';
import { Calendar as CalendarIcon, Building2, Stethoscope, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/useTranslation';

const facilities = [
  { id: 'city', name: 'City Hospital', address: 'MG Road', distance: '2.1 km' },
  { id: 'health', name: 'Health Center', address: 'Ring Road', distance: '3.4 km' },
];

const doctors = [
  { id: 'sharma', name: 'Dr. Sharma', dept: 'Medicine', rating: 4.7 },
  { id: 'priya', name: 'Dr. Priya', dept: 'Endocrinology', rating: 4.8 },
];

const slots = ['10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '04:30 PM', '05:00 PM'];

export const BookAppointment = () => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [facility, setFacility] = useState('city');
  const [doctor, setDoctor] = useState('sharma');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>('10:30 AM');
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleBook = () => {
    toast({ title: 'Appointment Booked', description: `${date?.toDateString()} at ${time}` });
    setStep(4);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto md:ml-60">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            {t('appointments.bookNew')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Stepper */}
          <div className="flex items-center justify-between text-xs">
            <div className={`flex-1 flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <Building2 className="w-4 h-4" /> {t('appointments.facility')}
            </div>
            <div className={`flex-1 flex items-center justify-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <Stethoscope className="w-4 h-4" /> {t('appointments.doctor')}
            </div>
            <div className={`flex-1 flex items-center justify-end gap-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
              <Clock className="w-4 h-4" /> {t('appointments.datetime')}
            </div>
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <RadioGroup value={facility} onValueChange={setFacility}>
                {facilities.map((f) => (
                  <label key={f.id} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer">
                    <RadioGroupItem value={f.id} />
                    <div className="flex-1">
                      <p className="font-medium">{f.name}</p>
                      <p className="text-xs text-muted-foreground">{f.address}</p>
                    </div>
                    <Badge variant="secondary">{f.distance}</Badge>
                  </label>
                ))}
              </RadioGroup>
              <div className="flex justify-end">
                <Button onClick={() => setStep(2)}>{t('actions.continue')}</Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <RadioGroup value={doctor} onValueChange={setDoctor}>
                {doctors.map((d) => (
                  <label key={d.id} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer">
                    <RadioGroupItem value={d.id} />
                    <div className="flex-1">
                      <p className="font-medium">{d.name}</p>
                      <p className="text-xs text-muted-foreground">{d.dept}</p>
                    </div>
                    <Badge variant="secondary">★ {d.rating}</Badge>
                  </label>
                ))}
              </RadioGroup>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>{t('actions.back')}</Button>
                <Button onClick={() => setStep(3)}>{t('actions.continue')}</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-2">
                  <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md" />
                </div>
                <div className="border rounded-lg p-3">
                  <p className="text-sm font-medium mb-2">{t('appointments.slots')}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {slots.map((s) => (
                      <Button
                        key={s}
                        variant={time === s ? 'default' : 'outline'}
                        onClick={() => setTime(s)}
                        className="h-9"
                      >
                        {s}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>{t('actions.back')}</Button>
                <Button onClick={handleBook}>{t('actions.confirm')}</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-2">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
              <p className="font-semibold">{t('appointments.confirmed')}</p>
              <p className="text-sm text-muted-foreground">
                {date?.toDateString()} • {time} • {doctor === 'sharma' ? 'Dr. Sharma' : 'Dr. Priya'} @ {facility === 'city' ? 'City Hospital' : 'Health Center'}
              </p>
              <div className="flex justify-center gap-2 mt-3">
                <Button variant="outline">{t('actions.addToCalendar')}</Button>
                <Button variant="outline">{t('records.download')}</Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BookAppointment;
