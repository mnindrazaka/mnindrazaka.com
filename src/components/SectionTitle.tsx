type SectionTitleProps = {
	children: React.ReactNode;
};

export function SectionTitle({ children }: SectionTitleProps) {
	return <p className="text-4xl md:text-6xl font-bold">{children}</p>;
}
