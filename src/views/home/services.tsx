import { services, type ServiceId } from "@/data";

const cardStyles: Record<ServiceId, string> = {
  "graphic-design":
    "col-span-2 bg-violet bg-[url(/pattern-graphic-design.svg)] text-white md:row-span-2",
  "ui-ux": "bg-orange bg-[url(/pattern-ui-ux.svg)] text-ink",
  apps: "bg-pink bg-[url(/pattern-apps.svg)] text-ink",
  illustrations:
    "col-span-2 bg-coral bg-[url(/pattern-illustrations.svg)] text-white lg:col-start-3 lg:row-start-2",
  photography:
    "col-span-2 bg-teal bg-[url(/pattern-photography.svg)] text-ink lg:col-start-5 lg:row-start-1",
  "motion-graphics":
    "col-span-2 bg-plum bg-[url(/pattern-motion-graphics.svg)] text-white lg:col-start-5 lg:row-start-2",
};

export default function Services() {
  return (
    <ul
      aria-label="Design services"
      className="mt-8 grid grid-cols-2 grid-rows-[22.75rem_11.375rem_9.875rem_11.375rem_11.375rem] gap-6 text-left md:mt-16 md:grid-cols-4 md:grid-rows-[11.375rem_9.875rem_11.375rem] lg:mt-20 lg:grid-cols-6 lg:grid-rows-[11.375rem_9.875rem]"
    >
      {services.map(({ id, name }) => (
        <li
          key={id}
          className={`flex items-end rounded-card bg-position-[top_1.5rem_right_1.5rem] bg-no-repeat p-6 text-title ${cardStyles[id]}`}
        >
          {name}
        </li>
      ))}
    </ul>
  );
}
