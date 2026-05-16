import Image from 'next/image';

export default function ServiceCard({ service }) {
  return (
    <article className="card serviceCard">
      <Image src={service.image} alt={service.alt} width={420} height={260} />
      <div>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </article>
  );
}
