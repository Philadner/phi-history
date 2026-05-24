import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Henry II Legal Reforms",
  hook: "Henry II made royal control over justice much stronger.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Henry II became king in 1154 and made royal justice much stronger.",
          "Royal judges, prisons, coroners and justices of the peace all increased central control.",
          "Compared with earlier community justice, serious crime was now handled more directly by the king's officials.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Royal judges and courts</p>
        <p>Henry II reorganised trials so the king&apos;s courts mattered more.</p>
        <p>Royal judges travelled around the country and, according to the workbook, visited each county twice a year to hear the most serious crimes.</p>
        <p>This made justice more consistent and reduced the chance that powerful local people could control serious cases for themselves.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Prisons and officials</p>
        <p>Henry II made prisons for suspects waiting to go on trial.</p>
        <p>Coroners investigated suspicious deaths, while justices of the peace were appointed to keep order in areas with high crime.</p>
        <p>These officials show central government becoming more organised, because law enforcement was no longer just a matter for neighbours and local custom.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it matters for GCSE</p>
        <p>Henry&apos;s reforms are a turning point because they show the king taking more responsibility for crime and punishment.</p>
        <p>Earlier medieval justice relied heavily on local communities, such as hue and cry and juries of neighbours.</p>
        <p>By the later Middle Ages, the king still relied on local people for information, but royal courts and royal officials had far more authority over punishment.</p>
      </div>

      <NodeRevisionPrompt>
        How did Henry II make justice more controlled by the king?
      </NodeRevisionPrompt>
    </>
  );
}
