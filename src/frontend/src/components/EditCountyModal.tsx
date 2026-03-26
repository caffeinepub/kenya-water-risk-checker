import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { type CountyData, CountyRiskLevel } from "../backend";
import { useUpdateAllFields } from "../hooks/useQueries";

interface EditCountyModalProps {
  county: CountyData | null;
  onClose: () => void;
}

export function EditCountyModal({ county, onClose }: EditCountyModalProps) {
  const [riskLevel, setRiskLevel] = useState<CountyRiskLevel>(
    CountyRiskLevel.medium,
  );
  const [factors, setFactors] = useState("");
  const [tips, setTips] = useState("");
  const updateMutation = useUpdateAllFields();

  useEffect(() => {
    if (county) {
      setRiskLevel(county.riskLevel);
      setFactors(county.contributingFactors.join(", "));
      setTips(county.conservationTips.join(", "));
    }
  }, [county]);

  const handleSave = async () => {
    if (!county) return;
    const updated: CountyData = {
      ...county,
      riskLevel,
      contributingFactors: factors
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      conservationTips: tips
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      lastUpdated: BigInt(Date.now() * 1_000_000),
    };
    try {
      await updateMutation.mutateAsync(updated);
      toast.success(`${county.name} updated successfully`);
      onClose();
    } catch {
      toast.error("Failed to update county data");
    }
  };

  return (
    <Dialog open={!!county} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-lg"
        data-ocid="county.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-foreground">
            Edit {county?.name} County
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="risk-select" className="text-foreground">
              Risk Level
            </Label>
            <Select
              value={riskLevel}
              onValueChange={(v) => setRiskLevel(v as CountyRiskLevel)}
            >
              <SelectTrigger
                id="risk-select"
                data-ocid="county.select"
                className="bg-secondary border-border"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value={CountyRiskLevel.low}>Low</SelectItem>
                <SelectItem value={CountyRiskLevel.medium}>Medium</SelectItem>
                <SelectItem value={CountyRiskLevel.high}>High</SelectItem>
                <SelectItem value={CountyRiskLevel.critical}>
                  Critical
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="factors-input" className="text-foreground">
              Contributing Factors
              <span className="text-muted-foreground text-xs ml-1">
                (comma-separated)
              </span>
            </Label>
            <Textarea
              id="factors-input"
              value={factors}
              onChange={(e) => setFactors(e.target.value)}
              rows={3}
              className="bg-secondary border-border resize-none"
              data-ocid="county.textarea"
              placeholder="Factor 1, Factor 2, Factor 3"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tips-input" className="text-foreground">
              Conservation Tips
              <span className="text-muted-foreground text-xs ml-1">
                (comma-separated)
              </span>
            </Label>
            <Textarea
              id="tips-input"
              value={tips}
              onChange={(e) => setTips(e.target.value)}
              rows={3}
              className="bg-secondary border-border resize-none"
              placeholder="Tip 1, Tip 2, Tip 3"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={onClose}
            data-ocid="county.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={updateMutation.isPending}
            data-ocid="county.save_button"
          >
            {updateMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
