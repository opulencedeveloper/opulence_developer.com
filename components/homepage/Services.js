import ServiceUi from "../UI/ServiceUi";
import Heading from "../UI/Heading";
import { expertise, toolBox } from "@/lib/site";

export default function Services() {
  return (
    <section data-section="services" id="services" className="my-[10%] scroll-mt-16 md:scroll-mt-24" aria-label="Services">
      <Heading title="services" />
      <div className="space-y-14">
        <ServiceUi
          title="expertises."
          description="We focus on all things tech and web related. With each of our services, our goal is to deliver an impactful and elevating digital experience for everyone."
          items={expertise}
        />
        <ServiceUi
          title="digital tool box."
          description="This is our go-to tech stack for making projects happen. We are always eager to learn more about our current stack, and new technologies that could expand our horizons."
          items={toolBox}
        />
      </div>
    </section>
  );
}
