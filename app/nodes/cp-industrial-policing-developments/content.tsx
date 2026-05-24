import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Policing Developments",
  hook: "By the late 1800s, policing was becoming more national, organised, and technical.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Police reform outside London was slow because local areas disliked cost, central control, and compulsory change.",
          "The 1856 Police Act required all areas to have professional police forces and linked funding to inspection.",
          "Late 19th-century policing became more organised through detectives, National Crime Records, telegraph communication, and early forensic methods.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">The 1856 change</p>
        <p>Before 1856, some places still used older systems, so there were big regional differences.</p>
        <p>The new law pushed England and Wales towards a national police system.</p>
        <p>Government inspectors checked forces, and areas only received funding if their police were run effectively.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Detection and records</p>
        <p>A detective branch was set up at Scotland Yard in 1842 with 16 officers who investigated crimes in plain clothes.</p>
        <p>In 1869, National Crime Records helped forces share information about suspects and offences.</p>
        <p>The telegraph allowed news of crimes and wanted people to travel much faster than letters or messengers.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">CID and new methods</p>
        <p>The Criminal Investigation Department was created in 1878 and grew from 200 detectives to hundreds more in the 1880s.</p>
        <p>Detectives were sometimes viewed with suspicion because plain clothes officers looked like spies.</p>
        <p>By 1902, fingerprint evidence helped secure a burglary conviction, showing the move towards scientific policing.</p>
      </div>

      <NodeRevisionPrompt>
        Why was 1856 important, and why did policing still need further developments after it?
      </NodeRevisionPrompt>
    </>
  );
}
