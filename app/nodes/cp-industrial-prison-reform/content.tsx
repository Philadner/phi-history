import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Industrial Prison Reform",
  hook: "By the 1800s, prisons were meant to reform criminals, not just hold them.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Prison reform grew as people lost faith in the Bloody Code and looked for alternatives to execution and transportation.",
          "The Gaols Act of 1823 promoted separation, paid wardens, chaplains, better food, and better treatment of women.",
          "Victorian prisons aimed to discipline and reform offenders, but systems such as isolation could be harsh.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What changed</p>
        <p>Prisoners were to be kept separate so major criminals did not mix with minor or first time offenders.</p>
        <p>Paid wardens replaced the older reliance on fees, making prison staff more professional and accountable.</p>
        <p>Female prisoners were to be separated and supervised by female wardens, a reform linked strongly to Elizabeth Fry.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Reform and religion</p>
        <p>Prison chaplains were meant to guide prisoners towards repentance and better behaviour.</p>
        <p>Better food and health rules reflected a more humanitarian attitude to punishment.</p>
        <p>Reformers such as Howard, Fry, and Peel argued that prison should change criminals rather than simply hold them.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Limits of reform</p>
        <p>The separate and silent systems tried to prevent prisoners from corrupting each other.</p>
        <p>However, isolation, silence, and repetitive work could damage prisoner mental health.</p>
        <p>This makes Victorian prison reform a mix of humanitarian aims and harsh discipline.</p>
      </div>

      <NodeRevisionPrompt>
        How far did 19th-century prisons really reform criminals?
      </NodeRevisionPrompt>
    </>
  );
}
