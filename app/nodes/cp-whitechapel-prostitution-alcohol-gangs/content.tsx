import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Prostitution, Alcohol and Gangs",
  hook: "Prostitution, alcohol and gangs were not separate problems: all grew out of Whitechapel's poverty and insecurity.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "By 1888 the workbook estimates 62 brothels and 1,200 prostitutes in Whitechapel.",
          "One mile of Whitechapel Road had 45 gin houses, making cheap alcohol easy to find.",
          "Gangs such as the Bessarabian Tigers and Odessians intimidated businesses and witnesses.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Prostitution</p>
        <p>Women had fewer secure job opportunities than men, and wages were often too low to cover rent and food.</p>
        <p>Some women sold sex occasionally to afford a doss-house bed or avoid the workhouse.</p>
        <p>Victorian language called prostitutes &quot;unfortunates&quot;, but many people still blamed them morally rather than seeing poverty as the cause.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Alcohol</p>
        <p>Alcohol was a cheap escape from miserable housing and insecure work.</p>
        <p>The workbook gives 45 gin houses in one mile of Whitechapel Road, so drunken disorder was a constant beat problem.</p>
        <p>Police checked that landlords closed on time and did not serve people who were already drunk.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Gang intimidation</p>
        <p>Gangs such as the Bessarabian Tigers and Odessians demanded protection money from small shops and stalls.</p>
        <p>If people refused, their property could be smashed and they risked violence.</p>
        <p>H Division struggled because frightened witnesses would not give evidence, and the police were too stretched to stop every fight or racket.</p>
      </div>

      <NodeRevisionPrompt>
        How did prostitution, alcohol and gangs create problems for policing Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
