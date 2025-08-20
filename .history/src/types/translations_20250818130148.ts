type Field = {
  lable: string;
  placeholder: string;
  validation?: {
    required: string;
    invalid?: string;
  };
};

export type Translations = {
  brand: {
    name: string;
  };
  navigation: {
    name: string;
    menu: string;
    about: string;
    contact: string;
    login: string;
  };
  hero: {
    title: string;
    description: string;
    orderNow: string;
    learnMore: string;
  };
  sections: {
    burger: string;
    checkout: string;
    bestSellers: string;
    noProducts: string;
    ourStory: string;
    aboutUs: string;
    aboutDescription: string;
  };
  contact: {
    title: string;
    phone: string;
  };
  footer: {
    copy: string;
  };
  menu: {
    burger_hashi: string;
    burger_beef: string;
    burger_pomegranate: string;
    burger_chicken: string;
    burger_crispy: string;
    mini_burger_mix: string;
    broche_beef: string;
    broche_hashi: string;
    broche_chicken: string;
    broche_crispy: string;
    side_nuggets: string;
    side_mozzarella: string;
    side_onion_rings: string;
    side_fries: string;
    side_dynamite_chicken: string;
    side_dynamite_shrimp: string;
    side_chili_fries_beef: string;
    side_chili_fries_chicken: string;
    drink_soft: string;
    drink_water_small: string;
    drink_water_large: string;
    drink_orange_juice: string;
    kids_meal_beef: string;
    kids_meal_chicken: string;
    prestige_bbq_beef: string;
    prestige_bbq_chicken: string;
    addon_patty: string;
    addon_burger_sauce: string;
    addon_cheese_sauce: string;
    addon_cheese_slice: string;
  };
};
