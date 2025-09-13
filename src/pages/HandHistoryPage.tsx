
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockHandHistory } from "@/lib/mockHandHistory";
import { HandHistory } from "@/lib/types";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/currencyUtils";

const HandHistoryPage = () => {
  return (
    <>
      <h1 className="text-4xl font-bold text-primary mb-8 animate-fade-in-up">Hand History</h1>
      <Card className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <CardHeader>
          <CardTitle>Recent Hands</CardTitle>
        </CardHeader>
        <CardContent>
          {mockHandHistory.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Game</TableHead>
                  <TableHead>Stakes</TableHead>
                  <TableHead>Your Hand</TableHead>
                  <TableHead className="text-right">Result</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockHandHistory.map((hand: HandHistory) => (
                  <TableRow key={hand.id}>
                    <TableCell className="text-muted-foreground">{format(new Date(hand.date), "dd MMM yyyy, p")}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{hand.gameType}</Badge>
                    </TableCell>
                    <TableCell>{hand.stakes}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        {hand.myHand.map((card, index) => (
                          <span key={index} className="font-mono border rounded px-1.5 py-0.5 text-sm bg-secondary text-secondary-foreground select-none">
                            {card}
                          </span>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className={`text-right font-semibold ${hand.result > 0 ? "text-green-500" : hand.result < 0 ? "text-red-500" : "text-muted-foreground"}`}>
                      {formatCurrency(hand.result)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-muted-foreground text-center py-8">No hand history available yet.</p>
          )}
        </CardContent>
      </Card>
    </>
  );
};

export default HandHistoryPage;
