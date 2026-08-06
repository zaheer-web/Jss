import SectionTitle from "../ui/SectionTitle.jsx";
import Accordion from "../ui/Accordion.jsx";
export default function FAQ({ items, eyebrow = "FAQ", title = "Frequently Asked Questions", subtitle }) {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionTitle eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <Accordion items={items} />
      </div>
    </section>
  );
}