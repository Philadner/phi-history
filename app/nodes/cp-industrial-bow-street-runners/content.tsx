import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Bow Street Runners",
  hook: "Henry and John Fielding created a more organised way to catch criminals in London.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Bow Street Runners began in 1748 under magistrate Henry Fielding and were later led by John Fielding.",
          "They improved detection by attending crime scenes, using wanted notices, sharing information, and organising patrols.",
          "By 1785 they were paid by government, making them a key step towards professional policing.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">How they worked</p>
        <p>Henry Fielding used volunteers and appointed thief takers as principal officers at Bow Street Magistrates Court.</p>
        <p>They attended crime scenes, collected information about suspects, and published wanted descriptions in newspapers.</p>
        <p>John Fielding expanded the system after 1754 and helped build a reputation for organised detection.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why they mattered</p>
        <p>Their aim was deterrence through detection: criminals would be less likely to offend if they thought they could be caught.</p>
        <p>They organised foot and horse patrols on major roads, which was especially useful against highway robbery.</p>
        <p>Their success led to more detective offices in Middlesex and Westminster.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Limits</p>
        <p>At first they depended on fees and rewards, which still linked them to the older thief-taker system.</p>
        <p>They were small and mainly London-based, so they could not police the whole country.</p>
        <p>Even so, government funding by 1785 shows a growing acceptance of professional law enforcement.</p>
      </div>

      <NodeRevisionPrompt>
        Why were the Bow Street Runners a step towards modern policing but not yet a modern police force?
      </NodeRevisionPrompt>
    </>
  );
}
