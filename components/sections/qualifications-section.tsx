import Image from "next/image";
import { getProfileData } from "@/lib/data/profile";
import { OPERATIONAL_HIGHLIGHTS } from "@/lib/data/qualifications";

const TRAINING_IMAGES = [
  {
    src: "/images/journey-cessna.png",
    alt: "Crystal Aero Group training aircraft on the ramp in Florida",
  },
  {
    src: "/images/journey-cockpit.png",
    alt: "Training cockpit instrument panel in Nairobi",
  },
];

const AIRCRAFT_IMAGES = [
  "/images/aircraft-be76.png",
  "/images/aircraft-pa28.png",
  "/images/aircraft-c182.png",
  "/images/aircraft-c172.png",
];

export async function QualificationsSection() {
  const { qualifications } = await getProfileData();

  return (
    <section
      id="qualifications"
      className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 sm:py-28"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-muted-foreground">
            Credentials &amp; Capabilities
          </p>
          <h2 className="mt-3 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl">
            Flight qualifications
          </h2>
        </div>
        <p className="text-base leading-relaxed text-muted-foreground lg:col-span-4">
          FAA certificates, aircraft experience, and the training behind my
          work in the cockpit.
        </p>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-6">
        {OPERATIONAL_HIGHLIGHTS.map((item) => (
          <div
            key={item.code}
            className="rounded-sm bg-sky-band/70 p-7 transition-colors duration-300 hover:bg-sky-band sm:p-9"
          >
            <p className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
              {item.code}
            </p>
            <p className="mt-4 text-base font-medium text-foreground">
              {item.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h3 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            FAA certificates &amp; ratings
          </h3>
          <div className="mt-8 space-y-4">
            {qualifications.certificates.map((cert) => (
              <div
                key={cert.title}
                className="rounded-sm bg-foreground/[0.025] px-6 py-5 transition-colors duration-300 hover:bg-sky-band/50"
              >
                <p className="text-base font-medium text-foreground">
                  {cert.title}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {cert.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Aircraft flown
          </h3>
          <div className="mt-8 space-y-4">
            {qualifications.aircraft.map((aircraft, index) => {
              const imageSrc =
                AIRCRAFT_IMAGES[index % AIRCRAFT_IMAGES.length];

              return (
                <div
                  key={aircraft.title}
                  className="group rounded-sm bg-foreground/[0.025] px-6 py-5 transition-colors duration-300 hover:bg-sky-band/50"
                >
                  <p className="text-base font-medium text-foreground">
                    {aircraft.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {aircraft.subtitle}
                  </p>

                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-sm bg-sky-band">
                        <Image
                          src={imageSrc}
                          alt={aircraft.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-24">
        <h3 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
          Flight training
        </h3>

        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-12">
          {qualifications.training.map((item, index) => {
            const image = TRAINING_IMAGES[index % TRAINING_IMAGES.length];

            return (
              <article key={item.school} className="group">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-sky-band">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5">
                  <p className="text-xs tracking-[0.12em] uppercase text-muted-foreground">
                    {item.year}
                  </p>
                  <h4 className="mt-1.5 font-serif text-2xl tracking-tight text-foreground">
                    {item.school}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
