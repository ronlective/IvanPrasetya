import type { ReactNode, TdHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TaTableProps {
  children: ReactNode;
  className?: string;
}

function TaTable({ children, className }: TaTableProps) {
  return <table className={cn("min-w-full", className)}>{children}</table>;
}

function TaTableHeader({ children, className }: TaTableProps) {
  return <thead className={className}>{children}</thead>;
}

function TaTableBody({ children, className }: TaTableProps) {
  return <tbody className={className}>{children}</tbody>;
}

function TaTableRow({ children, className }: TaTableProps) {
  return <tr className={className}>{children}</tr>;
}

interface TaTableCellProps extends TdHTMLAttributes<HTMLTableCellElement> {
  children?: ReactNode;
  isHeader?: boolean;
  className?: string;
}

function TaTableCell({
  children,
  isHeader = false,
  className = "",
  ...props
}: TaTableCellProps) {
  const CellTag = isHeader ? "th" : "td";
  return (
    <CellTag className={className} {...props}>
      {children}
    </CellTag>
  );
}

export {
  TaTable,
  TaTableBody,
  TaTableCell,
  TaTableHeader,
  TaTableRow,
};
