import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Peabody Estate",
  hook: "The Peabody Estate was a major housing improvement, but it also shows the limits of Victorian reform.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Metropolitan Board of Works cleared a rookery site in 1876 but struggled to sell it profitably.",
          "The Peabody Trust bought most of the site in 1879 and the estate opened in 1881.",
          "Improved housing helped some workers, but displaced many of the poorest residents.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Slum clearance</p>
        <p>The area east of the Tower of London contained another rookery of small houses and narrow roads.</p>
        <p>In 1876 the Metropolitan Board of Works bought it for clearance, but private developers were reluctant because low local rents meant low profits.</p>
        <p>In 1879 the land was sold to the Peabody Trust, a charity founded by American banker George Peabody.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Improvements and limits</p>
        <p>By 1881 around 286 or 287 flats had been built, depending on whether you use Peabody&apos;s own figure or the workbook&apos;s figure.</p>
        <p>The blocks had yards for air, shared bathrooms and kitchens, brick construction, and unplastered walls so lice could not live in plaster.</p>
        <p>These were real improvements, but rents of several shillings a week were still beyond many casual workers.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why this matters</p>
        <p>Peabody shows that reform could improve sanitation without solving poverty.</p>
        <p>People who fell behind on rent could be evicted quickly, pushing them back into lodging houses and increasing overcrowding elsewhere.</p>
        <p>In an exam, use Peabody as a balanced example: better housing for respectable workers, but not a full answer to homelessness or crime.</p>
      </div>

      <NodeRevisionPrompt>
        How far did the Peabody Estate improve living conditions in Whitechapel?
      </NodeRevisionPrompt>
    </>
  );
}
