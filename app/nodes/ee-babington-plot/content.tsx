import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Elizabethan England: Babington Plot",
  hook: "The Babington Plot was the final, deadly proof that Mary, Queen of Scots remained linked to treason.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The plot aimed to murder Elizabeth, free Mary and restore Catholicism.",
          "Walsingham's spies intercepted coded letters hidden in beer barrels.",
          "Mary's reply gave Elizabeth the proof she needed to move against her.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The conspiracy</p>
        <p>Anthony Babington, a Catholic in his mid-twenties, wrote to Mary in July 1586 with a plan that included six steps: freeing Mary, organising a foreign invasion, and murdering Elizabeth.</p>
        <p>Mary&apos;s household used hidden messages, even placing letters in beer barrels, but Walsingham&apos;s network of spies intercepted the correspondence.</p>
        <p>As with the earlier plots, the key danger was that it linked English Catholics, foreign invasion and Mary in one conspiracy.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it was fatal for Mary</p>
        <p>When Mary replied in a way that appeared to back the plan, Elizabeth finally had the evidence she needed to treat her cousin as a traitor.</p>
        <p>Babington and the other plotters were arrested, condemned for treason and executed in September 1586.</p>
        <p>Mary was moved to Fotheringhay Castle, tried, and then executed on 8 February 1587.</p>
      </div>

      <NodeRevisionPrompt>
        Why did the Babington Plot change Mary&apos;s fate?
      </NodeRevisionPrompt>
    </>
  );
}
