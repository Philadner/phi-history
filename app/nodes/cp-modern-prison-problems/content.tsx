import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Modern Prison Problems",
  hook: "Modern prisons face overcrowding, violence and high reoffending, so people keep asking whether they work.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Modern prisons struggled with overcrowding from the 1980s and, according to the workbook, every year from 1994.",
          "The prison population roughly doubled between 1993 and 2015, increasing pressure on staff, buildings and education.",
          "Violence, deaths, drugs, poor education and reoffending all weakened the reforming purpose of prison.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Inside prison</p>
        <p>Overcrowding means more prisoners competing for the same cells, staff, education and healthcare.</p>
        <p>Budget cuts and recruitment problems made staffing shortages worse in recent years.</p>
        <p>With fewer staff, it is harder to prevent assaults, stop drugs entering prisons and supervise prisoners safely.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Reform problems</p>
        <p>Education is supposed to help prisoners gain skills and avoid crime after release.</p>
        <p>In 2014, the workbook states that Ofsted judged over half of prisons inadequate for education.</p>
        <p>This matters because prisoners who leave without skills, housing or support may return to the same conditions that helped cause their crime.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Does prison work?</p>
        <p>Prison can punish offenders and protect the public by removing dangerous people from society.</p>
        <p>However, it is expensive, separates families and does not always deal with poverty, addiction, mental health or unemployment.</p>
        <p>A strong GCSE answer weighs protection and punishment against the evidence of overcrowding and reoffending.</p>
      </div>

      <NodeRevisionPrompt>
        Why do people still question whether prisons work?
      </NodeRevisionPrompt>
    </>
  );
}
