export default function MainHeading({
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
}) {
  return (
    <>
        <span className="upp">{subTitle}</span>
        <h2>{title}</h2>
    </>
  );
}
