import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const pendingRewards = [
  { id: 'R001', citizen: 'John Doe', points: 50, item: 'Cafe Coupon', date: '2024-07-29' },
  { id: 'R002', citizen: 'Jane Smith', points: 100, item: 'Bookstore Voucher', date: '2024-07-28' },
  { id: 'R003', citizen: 'Sam Wilson', points: 50, item: 'Cafe Coupon', date: '2024-07-28' },
]

export default function AdminRewardsPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-3xl font-bold">Rewards Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Pending Reward Approvals</CardTitle>
          <CardDescription>Review and approve reward redemptions from citizens.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Citizen</TableHead>
                <TableHead>Reward</TableHead>
                <TableHead>Points</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingRewards.map(reward => (
                <TableRow key={reward.id}>
                  <TableCell>{reward.citizen}</TableCell>
                  <TableCell>{reward.item}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{reward.points} pts</Badge>
                  </TableCell>
                  <TableCell>{reward.date}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline" className="mr-2">Decline</Button>
                    <Button size="sm">Approve</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
