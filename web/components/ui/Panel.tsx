// Panel besar berujung bulat: satuan dasar tata letak, satu warna per panel.
export default function Panel({
  children, className = "", as: Tag = "section", id,
}: { children: React.ReactNode; className?: string; as?: "section" | "div" | "footer"; id?: string }) {
  return <Tag id={id} className={`relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] ${className}`}>{children}</Tag>;
}
