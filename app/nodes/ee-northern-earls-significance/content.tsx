import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Northern Earls Significance",
  hook: "The revolt mattered because it exposed how fragile Elizabeth's control still was in the North and how far religion could destabilise the realm.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "It was Elizabeth's first major rebellion and the biggest challenge she had faced so far.",
          "It led to around 450 executions and much tighter control in the North.",
          "It helped turn Catholic opposition into a longer, more dangerous security problem.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Immediate impact</p>
        <p>The revolt failed, but not before it proved that a Catholic rising in the North could still become a serious military threat.</p>
        <p>Elizabeth answered with brutal force: many rebels were executed and royal control over the North was strengthened.</p>
        <p>When the Pope excommunicated Elizabeth in 1570, the rebellion looked even more connected to international Catholic hostility.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Long-term significance</p>
        <p>The rising showed that religion, noble power and the succession question could combine into open rebellion, not just private resentment.</p>
        <p>It made later plots seem more threatening because the government had already seen how foreign help and Catholic loyalty could be mixed together.</p>
        <p>Elizabeth never solved the deeper problem of Mary, Queen of Scots, so the basic cause of the revolt remained alive after 1569.</p>
      </div>

      <NodeRevisionPrompt>
        Why was the Northern Earls Revolt significant?
      </NodeRevisionPrompt>
    </>
  );
}
