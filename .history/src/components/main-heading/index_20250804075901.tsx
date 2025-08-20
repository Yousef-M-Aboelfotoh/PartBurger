export default function MainHeading({
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
}) {
  return (
    <>
        <span className="uppercase text-accent font-s">{subTitle}</span>
        <h2>{title}</h2>
    </>
  );
}
