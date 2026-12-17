import { LEADERS } from "@/components/content";

export default function Leadership() {
  return (
    <section className="section section--alt" id="leadership">
      <div className="container">
        <h2 className="section-title">Leadership</h2>
        <ol className="leaders">
          {LEADERS.map((leader) => (
            <li className="leader" key={leader.name}>
              <div>
                <h3 className="leader__name">{leader.name}</h3>
                <p className="leader__role">{leader.position}</p>
              </div>
              <p className="leader__bio">{leader.bio}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
