export type ServiceId =
  | "graphic-design"
  | "ui-ux"
  | "apps"
  | "illustrations"
  | "photography"
  | "motion-graphics";

export type Service = {
  id: ServiceId;
  name: string;
};
