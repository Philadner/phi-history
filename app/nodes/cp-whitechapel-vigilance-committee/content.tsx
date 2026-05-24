import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Whitechapel Vigilance Committee",
  hook: "The Whitechapel Vigilance Committee shows how fear pushed local people to police the streets themselves.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "George Lusk, a local builder, helped form the committee in 1888.",
          "Members patrolled streets and pressured the government to offer a reward.",
          "Its actions reveal both public initiative and public distrust of official policing.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Why it formed</p>
        <p>After repeated murders, many local residents believed H Division and Scotland Yard were failing to protect them.</p>
        <p>The committee organised local patrols to watch streets and look for suspicious people.</p>
        <p>This was not formal policing, but it shows how strongly the case damaged confidence in the authorities.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Rewards and letters</p>
        <p>George Lusk and the committee asked for a reward to encourage witnesses to come forward.</p>
        <p>Sir Charles Warren opposed this because rewards could produce false accusations and unreliable testimony.</p>
        <p>In October 1888 Lusk received the From Hell letter and a piece of human kidney, one of the most disturbing and debated Ripper sources.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Use in exam answers</p>
        <p>The committee can be used as evidence of fear, public pressure and weak trust in police leadership.</p>
        <p>It may have helped by increasing patrols and local alertness.</p>
        <p>It may also have harmed the investigation by encouraging rumours, amateur interference and suspicion of innocent people.</p>
      </div>

      <NodeRevisionPrompt>
        What does the Whitechapel Vigilance Committee reveal about public confidence in the police?
      </NodeRevisionPrompt>
    </>
  );
}
