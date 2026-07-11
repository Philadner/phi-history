import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Northern Earls Revolt",
  hook: "The revolt showed how quickly noble resentment, religion and the succession crisis could turn into rebellion.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Northumberland and Westmorland were angry about lost power, land and jobs.",
          "The rebels wanted Catholicism restored and Mary, Queen of Scots backed as Elizabeth's successor.",
          "The revolt was strongest in the North, where Catholic feeling was still powerful.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why the North rebelled</p>
        <p>Thomas Percy, Earl of Northumberland, lost his key border job defending the frontier with Scotland, while Elizabeth gave Protestant Lord Hunsdon greater control at Berwick.</p>
        <p>The earls also lost land and wealth, so the revolt was about power as well as religion.</p>
        <p>They wanted to remove Elizabeth&apos;s Protestant councillors and restore Catholic worship across England.</p>
        <p>The marriage plan linking Mary, Queen of Scots to the Duke of Norfolk made the succession crisis even sharper and encouraged the rebels to act.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">How it unfolded</p>
        <p>The rebels stormed Durham Cathedral, tore through Protestant worship and held a Catholic Mass there, which was a direct challenge to the Religious Settlement.</p>
        <p>They then marched south hoping to gather more support, but most Catholics did not join them and the revolt never became a national rising.</p>
        <p>Elizabeth raised an army of about 14,000 men, far bigger than the rebel force, and the earls fled into Scotland once they realised they could not win.</p>
      </div>

      <NodeRevisionPrompt>
        What were the main reasons the Northern Earls revolted in 1569?
      </NodeRevisionPrompt>
    </>
  );
}
