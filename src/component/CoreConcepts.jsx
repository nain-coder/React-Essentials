import CoreConcept from "./CoreConcepts/CoreConcept";
import { CORE_CONCEPTS } from "../data";
export default function CoreConcepts() {
  return (
    <section id="core-concepts">
      <h2>Core Concept</h2>
      <ul>
        {CORE_CONCEPTS.map((coreConceptItems) => (
          <CoreConcept key={coreConceptItems.title} {...coreConceptItems} />
        ))}
      </ul>
    </section>
  );
}
