import PageHeader from "@/components/PageHeader";
import PhotoStrip from "@/components/PhotoStrip";
import { CONTRACTS, ODAWNA, PROJECTS } from "@/components/content";

export const metadata = {
  title: "Projects",
  description:
    "The Odawna Market regeneration in Accra, road contracts for Ghana's road agencies, and private housing developments.",
};

function Head({ title, client }) {
  return (
    <div className="section-head">
      <h2 className="section-title">{title}</h2>
      {client && <span className="section-head__note">{client}</span>}
    </div>
  );
}

export default function ProjectsPage() {
  /* Odawna has its own section above, so the photo record covers the rest. */
  const photographed = PROJECTS.filter((project) => project.photos.length > 1);

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Our work"
        description="Roads for government agencies, private housing, and a market regeneration in Accra."
        image="trunkBitumen"
      />

      <section className="section">
        <div className="container">
          <Head title={ODAWNA.title} client={ODAWNA.client} />
          <div className="columns">
            {ODAWNA.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <PhotoStrip photos={ODAWNA.photos} caption={ODAWNA.caption} />
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <Head title="Completed road contracts" />
          <table className="contracts">
            <thead>
              <tr>
                <th scope="col">Client</th>
                <th scope="col">Location</th>
                <th scope="col">Work</th>
              </tr>
            </thead>
            <tbody>
              {CONTRACTS.map((contract) => (
                <tr key={contract.client + contract.location}>
                  <th scope="row">{contract.client}</th>
                  <td>{contract.location}</td>
                  <td>{contract.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {photographed.map((project, i) => (
        <section
          className={`section${i > 0 ? " section--stacked" : ""}`}
          key={project.title}
        >
          <div className="container">
            <Head title={project.title} client={project.client} />
            <PhotoStrip photos={project.photos} caption={project.desc} />
          </div>
        </section>
      ))}
    </>
  );
}
