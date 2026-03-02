export function Card({ children, className = '' }: any) {
  return <div className={`bg-white rounded-xl border shadow-sm ${className}`}>{children}</div>;
}

export function CardHeader({ children, className = '' }: any) {
  return <div className={`p-6 pb-2 flex flex-row items-center justify-between ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }: any) {
  return <h3 className={`text-sm font-medium text-slate-500 ${className}`}>{children}</h3>;
}

export function CardContent({ children, className = '' }: any) {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
}
