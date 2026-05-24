import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Elizabeth Fry and John Howard",
  hook: "Howard and Fry showed that prisons were harsh and needed reform.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "John Howard exposed prison conditions in The State of the Prisons in England and Wales in 1777.",
          "Elizabeth Fry campaigned after seeing women and children living in appalling conditions at Newgate Prison.",
          "Both reformers helped shift attitudes towards inspection, separation, health, moral reform, and better treatment.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">John Howard</p>
        <p>Howard visited prisons and recorded problems such as disease, filth, jailer fees, and poor discipline.</p>
        <p>He argued for paid wardens, regular inspection, cleaner prisons, better food, and separate areas for different prisoners.</p>
        <p>His evidence gave reformers facts they could use against the old prison system.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Elizabeth Fry</p>
        <p>Fry was a Quaker who believed there was good in everyone and that people could be reformed.</p>
        <p>She saw 300 women crammed into 3 rooms at Newgate, with babies and very little clothing or food.</p>
        <p>She set up schools for children in prison, encouraged Quaker visitors, and highlighted the need for female wardens.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why they mattered</p>
        <p>Howard and Fry did not simply complain; they gathered evidence, publicised abuses, and proposed practical reforms.</p>
        <p>Their work helped shape the climate that made the 1823 Gaols Act possible.</p>
        <p>They are important GCSE examples of changing attitudes: prisoners were increasingly seen as people who might be reformed.</p>
      </div>

      <NodeRevisionPrompt>
        Why were individual reformers so important in changing attitudes towards prisons?
      </NodeRevisionPrompt>
    </>
  );
}
