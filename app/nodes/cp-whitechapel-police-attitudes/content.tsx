import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Attitudes to the Police",
  hook: "H Division was needed in Whitechapel, but many residents feared, disliked or distrusted the police.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Poor residents often saw police as government enforcers rather than protectors.",
          "Gangs, prostitution and immigrant tensions made witnesses reluctant to cooperate.",
          "The unsolved Ripper murders badly damaged public confidence in H Division and Scotland Yard.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why people disliked police</p>
        <p>In a poor district, police were often associated with enforcing order, moving on beggars and controlling crowds.</p>
        <p>When people protested about hardship or unemployment, officers were the visible force sent to stop disorder.</p>
        <p>This meant H Division could be attacked by gangs or treated with suspicion even when individual officers worked hard.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Fear and distrust</p>
        <p>Residents might want protection from gangs, but reporting crime could lead to revenge or intimidation.</p>
        <p>Jewish residents faced antisemitic attacks and sometimes relied on community self-policing rather than H Division.</p>
        <p>Women involved in prostitution were especially vulnerable because Victorian attitudes often treated them as morally responsible for their poverty.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The Ripper effect</p>
        <p>In 1888, each unsolved murder made the police look weaker.</p>
        <p>Newspapers mocked Sir Charles Warren and gave the public the impression that police were confused, slow or hiding information.</p>
        <p>A strong exam answer should balance this: police did search, question and patrol, but they lacked modern forensic tools and public trust.</p>
      </div>

      <NodeRevisionPrompt>
        Why did many Whitechapel residents have negative attitudes towards the police?
      </NodeRevisionPrompt>
    </>
  );
}
