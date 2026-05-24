import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Benefit of Clergy",
  hook: "Some accused priests could use the Church system to get a much lighter punishment.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Benefit of clergy allowed accused clergy to claim trial in Church courts.",
          "Church courts were more lenient and could not use the death penalty.",
          "The system shows how the Church could limit the king's control over punishment.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Church courts</p>
        <p>Clergy accused of crimes could be tried by Church courts rather than ordinary royal courts.</p>
        <p>These courts focused more on repentance and spiritual correction, and they could not sentence someone to death.</p>
        <p>For a serious crime, this could make the difference between execution and a much lighter punishment.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Reading the Bible</p>
        <p>To prove a claim to benefit of clergy, an accused man could read a passage from the Bible.</p>
        <p>Literacy was strongly linked to priests and Church workers, so reading became evidence that someone belonged under Church law.</p>
        <p>This made the privilege controversial because it could help some offenders avoid the harsher punishments of royal courts.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Benefit of clergy is strong evidence for Church power in medieval crime and punishment.</p>
        <p>Alongside sanctuary and Church courts, it meant the Church had a separate legal authority that kings could not simply ignore.</p>
        <p>It also helps explain later conflict between kings and Church leaders over who should control justice.</p>
      </div>

      <NodeRevisionPrompt>
        How did benefit of clergy show that the Church had special legal power?
      </NodeRevisionPrompt>
    </>
  );
}
