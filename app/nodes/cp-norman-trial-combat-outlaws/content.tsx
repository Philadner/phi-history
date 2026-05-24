import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Trial by Combat and Outlaws",
  hook: "Norman justice kept some older customs but added brutal new ways to settle disputes and punish fugitives.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Normans introduced trial by combat for some disputes about money or land.",
          "Trial by ordeal continued, so religious judgement remained important.",
          "Outlaws and waived women lost legal protection and could be killed without punishment.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Trial by combat</p>
        <p>Two people fought with swords or large sticks to settle a dispute.</p>
        <p>It was often used for disputes over money or land.</p>
        <p>Because the fight could end in death, it was both a trial and a punishment.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Change and continuity</p>
        <p>Change: trial by combat was introduced by the Normans.</p>
        <p>Continuity: trial by ordeal continued, still relying on God to reveal guilt.</p>
        <p>Both systems show that medieval trials did not always depend on evidence in the modern sense.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Outlaws and waived</p>
        <p>A man who fled justice could be declared an outlaw.</p>
        <p>A woman who fled could be called waived.</p>
        <p>They were outside the law, so people could kill them without being punished.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Named example</p>
        <p>The Folville gang was a 14th-century outlaw gang.</p>
        <p>The workbook links them to serious crimes over about 20 years, including kidnapping, robbery, and rape.</p>
        <p>This contrasts with romantic stories like Robin Hood and shows that outlawry could mean serious criminal violence.</p>
      </div>

      <NodeRevisionPrompt>
        What do trial by combat and outlawry reveal about the harshness of Norman justice?
      </NodeRevisionPrompt>
    </>
  );
}
