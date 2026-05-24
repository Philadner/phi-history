import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Police Techniques",
  hook: "The Ripper case shows Victorian policing in transition: active, organised, but still short of modern forensic science.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "Police relied on beat patrols, witnesses, searches, sketches, post-mortems and public notices.",
          "Mary Jane Kelly's room was photographed, but photography was still not routine.",
          "No DNA, CCTV or modern fingerprint system existed to identify the killer.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">Recording evidence</p>
        <p>Police recorded statements, made notes, drew sketches and sometimes used photographs.</p>
        <p>Before the Ripper murders, photography was not a routine crime-scene tool.</p>
        <p>Mary Jane Kelly&apos;s body and room were photographed, which is a strong example of developing police methods.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Medical evidence</p>
        <p>Doctors carried out post-mortems to describe wounds, estimate time of death and consider whether the killer had anatomical knowledge.</p>
        <p>Body temperature could suggest how recently a victim had died, but it was not precise.</p>
        <p>The workbook notes Elizabeth Stride&apos;s face was still warm, supporting the idea that the killer may have been interrupted.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Limits of technology</p>
        <p>Police considered bloodhounds and shared information through letters and notices, but these methods were slow and uncertain.</p>
        <p>Fingerprinting and DNA were not available, and handwritten records made thousands of statements hard to compare.</p>
        <p>For judgement questions, argue that police effort was real, but technique lagged behind the demands of a serial murder investigation.</p>
      </div>

      <NodeRevisionPrompt>
        How did Victorian police techniques help and limit the Ripper investigation?
      </NodeRevisionPrompt>
    </>
  );
}
