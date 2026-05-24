import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Transportation to Australia",
  hook: "After Britain lost America, Australia became the main destination for transported convicts.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "After the American War of Independence, Britain needed a new destination for transported convicts and turned to Australia.",
          "About 160000 convicts were transported to Australia, many for theft and other property crimes.",
          "Transportation was meant to deter, remove offenders, and support colonisation, but it became expensive and controversial.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why Australia</p>
        <p>Britain had transported convicts to America, but this stopped after American independence.</p>
        <p>The First Fleet arrived in Australia in 1788, creating a new penal colony.</p>
        <p>Transportation removed offenders from Britain and was seen as a less bloody alternative to execution.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Life and sentences</p>
        <p>Common sentences were 7 years, 14 years, or life, and the voyage itself was long and frightening.</p>
        <p>Convicts were used as labourers, servants, and builders in the growing colony.</p>
        <p>Good behaviour could lead to a ticket of leave, allowing a convict to work for wages and live with more freedom.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it ended</p>
        <p>By the 1830s, transportation cost about 500000 pounds a year.</p>
        <p>Some critics thought it was not harsh enough because convicts could build new lives in Australia.</p>
        <p>Australian settlers objected to the system, and transportation finally ended in 1868.</p>
      </div>

      <NodeRevisionPrompt>
        Was transportation mainly a punishment, a deterrent, or a way to build empire?
      </NodeRevisionPrompt>
    </>
  );
}
