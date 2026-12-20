// Panel penuh tepi-ke-tepi. Default overflow-hidden mencegah elemen dekoratif/absolut meluber ke seksi berikutnya.
// Aktifkan prop `sticky` hanya pada panel yang memiliki anak `position: sticky`.
export default function Panel({
  children, className = "", as: Tag = "section", id, sticky = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "section" | "div" | "footer";
  id?: string;
  sticky?: boolean;
}) {
  return (
    <Tag id={id} className={`relative ${sticky ? "overflow-x-clip" : "overflow-hidden"} ${className}`}>
      {children}
    </Tag>
  );
}
