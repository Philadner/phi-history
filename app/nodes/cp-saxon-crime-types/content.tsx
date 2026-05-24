import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Saxon Crime Types",
  hook: "Most Anglo-Saxon crime was local, but seriousness depended on harm, property, and authority.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Petty crimes included stealing, drunkenness, and insulting a neighbour.",
          "Major crimes included murder, killing a lord, and treason against the king.",
          "Crimes can be grouped as against the person, against property, or against authority.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Petty crimes</p>
        <p>Most village offences were minor because daily life happened in small communities.</p>
        <p>Drunkenness was common because many people drank ale, which could be safer than water.</p>
        <p>Insults mattered because reputation and neighbour relationships were important.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Major crimes</p>
        <p>Murder was a major crime against the person.</p>
        <p>Treason and killing a lord challenged authority and could lead to capital punishment.</p>
        <p>Repeated offending could also lead to harsher treatment, including mutilation.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Property crimes</p>
        <p>Theft was serious in a farming society where tools, animals, and food were vital.</p>
        <p>Ploughing someone else&apos;s land damaged property rights and village order.</p>
        <p>Poaching existed before 1066, but became much more serious under Norman Forest Laws.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Exam comparison</p>
        <p>Anglo-Saxon definitions of crime were closely linked to village life.</p>
        <p>After 1066, Norman rule added crimes that protected the king&apos;s authority and land, such as forest offences.</p>
      </div>

      <NodeRevisionPrompt>
        How did the type of crime reflect the rural nature of Anglo-Saxon England?
      </NodeRevisionPrompt>
    </>
  );
}
