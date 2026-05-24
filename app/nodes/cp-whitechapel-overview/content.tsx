import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Whitechapel Overview",
  hook: "Whitechapel was a crowded East End district where poverty, immigration, policing and the Ripper murders collided.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Whitechapel had about 30,000 residents, but H Division policed around 176,000 people in the wider area.",
          "Rookeries, doss houses and casual work made the area unstable and difficult to supervise.",
          "GCSE answers should link poverty, social tension and weak investigative technology to crime and policing.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">A crowded East End district</p>
        <p>Whitechapel sat close to docks, markets, rail routes and cheap lodging houses.</p>
        <p>The workbook links the area with beggars, prostitutes, criminals and alcoholics, though that reputation also reflects middle-class fear of poverty.</p>
        <p>Many residents had no secure income and moved between rooms, doss houses, the workhouse and the street.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why crime was hard to control</p>
        <p>Rookeries such as Flower and Dean Street packed hundreds of lodgers into old houses and narrow streets.</p>
        <p>Casual workers needed money for food and a nightly bed, so theft, prostitution and drunken disorder were often linked to survival.</p>
        <p>H Division had to patrol a huge population, but many residents distrusted officers, avoided giving evidence, or feared gangs.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Useful source examples</p>
        <p>Charles Booth&apos;s maps show how extreme poverty could sit close to more comfortable streets.</p>
        <p>Sanitary reports and census evidence give detailed figures, while newspapers reveal fear and prejudice.</p>
        <p>For exam answers, connect source details to precise knowledge: overcrowding, immigration, H Division, the Ripper murders or police methods.</p>
      </div>

      <NodeRevisionPrompt>
        How did Whitechapel&apos;s poverty, population and reputation make crime and policing harder between 1870 and 1900?
      </NodeRevisionPrompt>
    </>
  );
}
