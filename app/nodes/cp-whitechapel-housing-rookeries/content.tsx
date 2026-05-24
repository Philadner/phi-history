import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Housing and Rookeries",
  hook: "Flower and Dean Street showed how doss houses, overcrowding and poverty shaped crime in Whitechapel.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "A rookery was an overcrowded poor area with cheap lodging houses and unstable residents.",
          "The 1871 census recorded 902 lodgers in 31 doss houses on Flower and Dean Street.",
          "Whitechapel had 188.6 people per acre, compared with about 45 per acre in London as a whole.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Flower and Dean Street</p>
        <p>By 1870 Flower and Dean Street was one of Whitechapel&apos;s best-known rookeries.</p>
        <p>People often stayed only one or two nights while they tried to earn enough for food and the next 4d bed.</p>
        <p>The street was narrow, only about 16 feet at its widest, and outside space had been built over to create more rooms.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Conditions and evidence</p>
        <p>The 1880 Board of Works report found dirty, dilapidated rooms around Flower and Dean Street, Keate Street and Lower Keate Street.</p>
        <p>It recommended that some houses in Lower Keate Street should be closed or demolished, showing official concern about sanitation.</p>
        <p>Charles Booth later marked the area black on his poverty map, meaning the lowest class and associated by Booth with criminality.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it mattered</p>
        <p>Overcrowding did not automatically cause crime, but it created pressure through disease, homelessness and competition for casual work.</p>
        <p>The constant movement of lodgers made it harder for H Division to know who lived where or to trace suspects.</p>
        <p>Use precise details in source answers: 902 lodgers, 31 doss houses, the 16-foot street and Booth&apos;s black shading.</p>
      </div>

      <NodeRevisionPrompt>
        What do Flower and Dean Street and the Booth map show about housing in Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
