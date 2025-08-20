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
  navbar: {
    home: string;
    about: string;
    menu: string;
    contact: string;
    login: string;
    register: string;
    signOut: string;
    profile: string;
    admin: string;
  };
  auth: {
    login: {
      title: string;
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      password: { label: string; placeholder: string };
      submit: string;
      authPrompt: { message: string; signUpLinkText: string };
    };
    register: {
      title: string;
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      password: { label: string; placeholder: string };
      confirmPassword: { label: string; placeholder: string };
      submit: string;
      authPrompt: { message: string; loginLinkText: string };
    };
  };
  validation: {
    nameRequired: string;
    validEmail: string;
    passwordMinLength: string;
    passwordMaxLength: string;
    confirmPasswordRequired: string;
    passwordMismatch: string;
  };
  messages: {
    userNotFound: string;
    incorrectPassword: string;
    loginSuccessful: string;
    unexpectedError: string;
    userAlreadyExists: string;
    accountCreated: string;
    updateProfileSucess: string;
    categoryAdded: string;
    updatecategorySucess: string;
    deleteCategorySucess: string;
    productAdded: string;
    updateProductSucess: string;
    deleteProductSucess: string;
    updateUserSucess: string;
    deleteUserSucess: string;
  };
  menuItem: {
    addToCart: string;
  };
  profile: {
    title: string;
    form: {
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      phone: {
        label: string;
        placeholder: string;
        validation: { required: string; invalid: string };
      };
      address: {
        label: string;
        placeholder: string;
        validation: { required: string };
      };
      postalCode: {
        label: string;
        placeholder: string;
        validation: { required: string; invalid: string };
      };
      city: {
        label: string;
        placeholder: string;
        validation: { required: string };
      };
      country: {
        label: string;
        placeholder: string;
        validation: { required: string };
      };
    };
  };
  admin: {
    tabs: {
      profile: string;
      categories: string;
      menuItems: string;
      users: string;
      orders: string;
    };
    categories: {
      form: {
        editName: string;
        name: {
          label: string;
          placeholder: string;
          validation: { required: string };
        };
      };
    };
    "menu-items": {
      createNewMenuItem: string;
      addItemSize: string;
      addExtraItem: string;
      menuOption: { name: string; extraPrice: string };
      form: {
        name: {
          label: string;
          placeholder: string;
          validation: { required: string };
        };
        description: {
          label: string;
          placeholder: string;
          validation: { required: string };
        };
        basePrice: {
          label: string;
          placeholder: string;
          validation: { required: string };
        };
        category: { validation: { required: string } };
        image: { validation: { required: string } };
      };
    };
  };
  category: string;
  save: string;
  edit: string;
  delete: string;
  cancel: string;
  sizes: string;
  extrasIngredients: string;
  create: string;
  cart: {
    title: string;
    noItemsInCart: string;
  };
  copyRight: string;
  noProductsFound: string;
  noCategoriesFound: string;
};
