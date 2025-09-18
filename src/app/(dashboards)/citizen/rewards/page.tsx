import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Gift } from "lucide-react";

const availableRewards = [
  { name: "Cafe Corner Coupon", cost: 50 },
  { name: "Book Nook Voucher", cost: 100 },
  { name: "5% Off Grocery Bill", cost: 200 },
]

export default function CitizenRewardsPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">My Rewards</h1>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award /> Your Points Balance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-5xl font-bold text-primary">250 pts</p>
          <p className="text-muted-foreground">Earn more points by segregating waste and reporting issues!</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift /> Redeem Points
          </CardTitle>
          <CardDescription>Use your points to claim rewards from our partners.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableRewards.map(reward => (
            <Card key={reward.name} className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle>{reward.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-accent">{reward.cost} points</p>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
