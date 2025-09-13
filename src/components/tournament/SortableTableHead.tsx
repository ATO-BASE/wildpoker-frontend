
import { TableHead } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ArrowUp, ArrowDown } from "lucide-react";

type SortDirection = "asc" | "desc";

interface SortConfigForProps {
  key: string;
  direction: SortDirection;
}

interface SortableTableHeadProps {
  onSort: (key: any) => void;
  sortConfig: SortConfigForProps | null;
  sortKey: string;
  children: React.ReactNode;
}

const SortableTableHead = ({ onSort, sortConfig, sortKey, children }: SortableTableHeadProps) => {
  return (
    <TableHead className="p-0 text-center">
      <Button variant="ghost" onClick={() => onSort(sortKey)} className="w-full h-full justify-start px-4 py-3">
        {children}
        {sortConfig?.key === sortKey && (sortConfig.direction === 'asc' ? <ArrowUp className="ml-2 h-4 w-4 inline-block" /> : <ArrowDown className="ml-2 h-4 w-4 inline-block" />)}
      </Button>
    </TableHead>
  );
};

export default SortableTableHead;
