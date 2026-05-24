import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Hate Crime",
  hook: "Laws on race and sexuality changed as society became more accepting and more protective.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Hate crime law shows how modern society placed more legal protection around equality and identity.",
          "Race relations laws developed after post-war immigration and discrimination in employment, housing and public services.",
          "Modern sentencing can treat hostility towards race, religion, sexuality, disability or transgender identity as making an offence more serious.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Race crime</p>
        <p>After the 1950s, many people from Commonwealth countries came to Britain to work, but they often faced discrimination.</p>
        <p>The Race Relations Act 1968 made it illegal to refuse jobs, housing or public services because of race.</p>
        <p>Later laws, including the Crime and Disorder Act 1998 and Racial and Religious Hatred Act 2006, made hostility and hatred more central to prosecution and sentencing.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Homophobic crime</p>
        <p>Until 1967, homosexual acts between men were criminal offences in England and Wales.</p>
        <p>The Sexual Offences Act 1967 decriminalised homosexuality for men over 21 in private, showing a major change in attitudes.</p>
        <p>By the 2000s, attacks motivated by hostility to sexual orientation were treated more seriously, so the law moved from punishing homosexuality to protecting gay people from abuse.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why it matters</p>
        <p>Hate crime is a strong example of changing definitions of crime.</p>
        <p>The offence itself might be assault, harassment or criminal damage, but the hateful motive makes it more serious.</p>
        <p>This lets GCSE answers connect modern crime to immigration, civil rights, changing social attitudes and government action.</p>
      </div>

      <NodeRevisionPrompt>
        How did changing attitudes lead to new hate crime laws?
      </NodeRevisionPrompt>
    </>
  );
}
