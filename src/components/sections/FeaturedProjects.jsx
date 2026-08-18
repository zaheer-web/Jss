import SectionTitle from "../ui/SectionTitle.jsx";
import project1 from "../../img/s41.png";
import project2 from "../../img/s42.png";
import project3 from "../../img/s43.png";

const projects = [
  {
    title: "Hospital Registration & NABH Consultancy",
    tag: "Healthcare Institutions Across India",
    img: project1,
    stat: "Healthcare Consultancy",
  },
  {
    title: "Fire NOC & Fire Safety Solutions",
    tag: "Hospitals, Commercial & Industrial Buildings",
    img: project2,
    stat: "Fire Safety Solutions",
  },
  {
    title: "Security, Manpower & Medical Supply",
    tag: "Hospitals, Corporate Offices & Institutions",
    img: project3,
    stat: "Reliable Support Services",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Our Work"
          title="Delivering Reliable Solutions Across Every Project"
          subtitle="From healthcare consultancy and Fire NOC services to manpower deployment, medical equipment, and institutional support, we are committed to delivering quality solutions tailored to the unique needs of hospitals, businesses, and organizations across India."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl shadow-lg"
            >
              <img
                src={p.img}
                alt={p.title}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#192942] via-[#192942]/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="text-xs font-bold uppercase tracking-widest text-[#C7A05C]">
                  {p.stat}
                </div>

                <h3 className="mt-1 text-xl font-bold">
                  {p.title}
                </h3>

                <p className="text-sm text-white/80">
                  {p.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}