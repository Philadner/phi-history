import {
  NodeKeyPoints,
  NodeRevisionPrompt,
} from "@/app/components/NodeDetailSections";

export const nodePage = {
  title: "Crime and Punishment: Metropolitan Police",
  hook: "In 1829 London got the first uniformed police force.",
};

export default function NodeContent() {
  return (
    <>
      <NodeKeyPoints
        points={[
          "The Metropolitan Police Act of 1829 created a paid, professional, uniformed police force for London.",
          "Its constables patrolled beats to deter crime through a visible presence on the streets.",
          "Many people still opposed the force because they feared cost, spying, loss of freedom, and action against protest.",
        ]}
      />

      <div className="content-card">
        <p className="gold-heading">What it looked like</p>
        <p>Robert Peel, the Home Secretary, wanted the police to appear civilian rather than military.</p>
        <p>Officers wore blue uniforms rather than red army-style uniforms, which helped separate them from soldiers.</p>
        <p>They became known as Peelers or bobbies because of Peel and his role in the reform.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Organisation</p>
        <p>London was divided into 17 police districts, each with inspectors and constables.</p>
        <p>The police patrolled regular beats, making law enforcement more visible and routine.</p>
        <p>This was larger and more systematic than the Bow Street Runners, who were mainly a detective office.</p>
      </div>

      <div className="content-card">
        <p className="gold-heading">Why people worried</p>
        <p>Some people thought a new police force might spy on the public or stop political protests.</p>
        <p>Others doubted it would really improve law and order and thought it would cost too much.</p>
        <p>Even so, 1829 was a major turning point because the state had accepted responsibility for professional policing.</p>
      </div>

      <NodeRevisionPrompt>
        How far did the Metropolitan Police solve the weaknesses of earlier law enforcement?
      </NodeRevisionPrompt>
    </>
  );
}
