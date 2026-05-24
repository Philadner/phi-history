import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Early Modern Overview",
  hook: "Crime changed in some ways between 1500 and 1700, but some older features stayed the same.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Early modern England, c1500-c1700, saw population growth, religious turmoil, printed crime scares and bigger towns.",
          "There was still no professional police force, so local communities and officials such as watchmen remained important.",
          "Punishments became harsher by the late 1600s, with more capital offences and the beginnings of the Bloody Code.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What stayed the same</p>
        <p>There was still no professional police force in the early modern period.</p>
        <p>Local people still helped keep order, and punishments such as whipping, the stocks, the pillory and hanging continued.</p>
        <p>Most crime was still ordinary crime against property or people, especially theft, but the context around crime changed sharply.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">What changed</p>
        <p>The population rose from about two and a half million in 1500 to between five and six million by 1700.</p>
        <p>More people lived in towns, where theft and fraud were easier because crowds gave criminals anonymity and there was more to steal.</p>
        <p>Religious changes under the Tudors also turned belief into a crime problem, especially through heresy and treason.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Fear and harsher punishment</p>
        <p>Printed pamphlets spread stories about crime, vagabonds and witchcraft; even people who could not read could hear them read aloud.</p>
        <p>The workbook notes that by the late 1600s there is evidence crime was falling, but many people still believed it was rising.</p>
        <p>By the 1680s, even minor crimes could lead to execution, showing a shift towards harsher deterrent punishment.</p>
      </div>

      <NodeRevisionPrompt>
        What stayed the same and what changed in crime and punishment between 1500 and 1700?
      </NodeRevisionPrompt>
    </>
  );
}
