import { LEADERS } from "@/components/content";

/* Initials stand in for portraits — the CMS `profileImage` paths
   (/leaders/jane-doe.jpg) 404 on the source site. */
const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function Leadership() {
  return (
    <section className="section" id="leadership">
      <div className="container">
        <h2 className="section-title">Leadership</h2>
        <div className="leaders">
          {LEADERS.map((leader) => (
            <div className="leader" key={leader.name}>
              <span className="leader__avatar" aria-hidden="true">
                {initials(leader.name)}
              </span>
              <h3 className="leader__name">{leader.name}</h3>
              <p className="leader__role">{leader.position}</p>
              <p className="leader__bio">{leader.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
