import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Immigration and Tension",
  hook: "Immigration made Whitechapel diverse and energetic, but also exposed migrants to poverty, suspicion and violence.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Irish migrants and Jewish refugees from Eastern Europe were major communities in Whitechapel.",
          "The workbook gives about 30,000 Jews arriving in London between 1881 and 1891.",
          "Tension came from overcrowding, wage competition, cultural difference and prejudice.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why migrants came</p>
        <p>Whitechapel was close to docks and arrival routes into London, with cheap housing and casual work nearby.</p>
        <p>Existing Irish and Jewish communities helped new arrivals find rooms, work, food and religious support.</p>
        <p>Many Jewish refugees came after 1881 to escape persecution and hardship in Russia and Eastern Europe.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Tension and prejudice</p>
        <p>Jewish migrants often worked in the clothing trade, including small workshops where pay and conditions were poor.</p>
        <p>Some local workers blamed immigrants for lower wages and higher rents, even though poverty was caused by wider economic problems.</p>
        <p>Irish migrants were sometimes linked in newspapers with Fenian violence, while Jewish migrants faced antisemitic stereotypes.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Impact on policing</p>
        <p>Minority communities could be victims of attack, but they did not always trust H Division to protect them fairly.</p>
        <p>Jewish residents sometimes relied on community networks rather than police, which made evidence gathering harder.</p>
        <p>The Goulston Street graffito after Catherine Eddowes&apos; murder shows the danger: Warren erased it before photography because he feared anti-Jewish disorder.</p>
      </div>

      <NodeRevisionPrompt>
        Why did immigration increase both community support and tension in Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
