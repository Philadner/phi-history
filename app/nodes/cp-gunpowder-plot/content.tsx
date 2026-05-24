import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: The Gunpowder Plot",
  hook: "In 1605, Robert Catesby's Catholic plotters tried to kill James I and Parliament with 36 barrels of gunpowder.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Catholics had hoped James I would be tolerant, but recusancy fines and anti-Catholic suspicion continued.",
          "Robert Catesby led the plot; Guy Fawkes guarded 36 barrels of gunpowder beneath the House of Lords.",
          "The plotters were punished for treason, and the failed plot strengthened anti-Catholic laws and propaganda.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Catholic anger</p>
        <p>When Elizabeth I died in 1603, some Catholics hoped James I would treat them better because his mother and wife had Catholic links.</p>
        <p>Instead, Catholics still faced pressure to attend Protestant church services, pay recusancy fines, and swear loyalty to the Protestant king.</p>
        <p>Robert Catesby&apos;s own family had suffered for Catholic recusancy, which helps explain why he turned to treason.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">The plan</p>
        <p>Catesby recruited a group of Catholic conspirators, including Thomas Percy, Thomas Wintour, John Wright, and Guy Fawkes.</p>
        <p>They planned to blow up the House of Lords during the state opening of Parliament on 5 November 1605, killing James I and leading political figures.</p>
        <p>After an attempted tunnel failed, Percy rented a cellar beneath the Lords, where 36 barrels of gunpowder were hidden.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Discovery and punishment</p>
        <p>Lord Monteagle received an anonymous warning letter on 26 October 1605 and passed it to Robert Cecil, James I&apos;s chief minister.</p>
        <p>A search of Parliament found Fawkes with the gunpowder late on 4 November or in the early hours of 5 November.</p>
        <p>Fawkes was tortured before confession; surviving plotters were tried in January 1606 and sentenced to be hanged, drawn, and quartered for treason.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Consequences</p>
        <p>The government used the plot to present Catholics as dangerous traitors and to justify harsher control.</p>
        <p>The 1605 Thanksgiving Act ordered annual remembrance on 5 November, while the 1606 Popish Recusants Act forced Catholics to swear an oath of allegiance.</p>
        <p>For GCSE, the plot is a key example of how religious conflict turned into crime against authority.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the government punish the plotters so harshly?
      </NodeRevisionPrompt>
    </>
  );
}
