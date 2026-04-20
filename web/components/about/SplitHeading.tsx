export default function SplitHeading({
  first,
  second,
}: {
  first: string
  second: string
}) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold mb-8">
      <span className="text-black">{first}</span>{' '}
      <span className="text-[color:var(--color-brand-primary)]">{second}</span>
    </h2>
  )
}
