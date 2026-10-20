export interface BenefitItem {
  id: string;
  titleKey: string;
  descriptionKey: string;
  iconName: "fuel" | "users" | "whatsapp" | "car";
}

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: "all-inclusive",
    titleKey: "benefit_inclusive_title",
    descriptionKey: "benefit_inclusive_desc",
    iconName: "fuel",
  },
  {
    id: "capacity-options",
    titleKey: "benefit_capacity_title",
    descriptionKey: "benefit_capacity_desc",
    iconName: "users",
  },
  {
    id: "direct-whatsapp",
    titleKey: "benefit_whatsapp_title",
    descriptionKey: "benefit_whatsapp_desc",
    iconName: "whatsapp",
  },
  {
    id: "private-comfort",
    titleKey: "benefit_private_title",
    descriptionKey: "benefit_private_desc",
    iconName: "car",
  },
];
