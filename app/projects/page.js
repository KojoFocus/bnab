import PageHeader from "@/components/PageHeader";
import PhotoStrip from "@/components/PhotoStrip";
import { CONTRACTS, ODAWNA, PROJECTS } from "@/components/content";

export const metadata = {
  title: "Projects",
  description:
    "Road contracts for Ghana's road agencies, private housing developments, and the upcoming Odawna Market regeneration in Accra.",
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

      {PROJECTS.map((project) => (
        <section className="section section--stacked" key={project.title}>
          <div className="container">
            <Head title={project.title} client={project.client} />
            <PhotoStrip photos={project.photos} caption={project.desc} />
          </div>
        </section>
      ))}

      {/* Last, after all the work that is done, as BNAB asked. */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Upcoming projects</h2>
          <div className="section-head">
            <h3 className="subhead">{ODAWNA.title}</h3>
            <span className="section-head__note">{ODAWNA.client}</span>
          </div>
          <div className="columns">
            {ODAWNA.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <PhotoStrip photos={ODAWNA.photos} caption={ODAWNA.caption} />
        </div>
      </section>
    </>
  );
}
