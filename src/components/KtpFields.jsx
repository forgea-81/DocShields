import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { KTP_FIELDS } from '../utils/ktpTemplate';

export default function KtpFields({ hasCard, marking, onMark, selected, onSelect }) {
  return (
    <div className="grid gap-3">
      <Button variant="secondary" onClick={onMark}>
        {marking ? 'Batal' : hasCard ? 'Tandai ulang tepi KTP' : 'Tandai tepi KTP'}
      </Button>
      {marking && (
        <p className="text-sm text-muted-foreground">
          Seret dari pojok kiri atas ke pojok kanan bawah kartu.
        </p>
      )}
      {hasCard &&
        KTP_FIELDS.map(({ key, label }) => (
          <div key={key} className="flex items-center gap-2">
            <Checkbox
              id={`ktp-${key}`}
              checked={selected.includes(key)}
              onCheckedChange={(value) =>
                onSelect(value === true ? [...selected, key] : selected.filter((k) => k !== key))
              }
            />
            <Label htmlFor={`ktp-${key}`}>{label}</Label>
          </div>
        ))}
    </div>
  );
}