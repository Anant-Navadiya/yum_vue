<template>
  <li>
    <div class="hs-dropdown relative inline-flex [--trigger:hover] [--auto-close:inside]">
      <button
          class="hs-dropdown-toggle inline-flex items-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-default-700 after:absolute after:inset-0 hover:text-primary hover:after:-bottom-10 lg:text-base">
        Mega Menu
        <ChevronDownIcon :size="16" class="ms-2"/>
      </button>
      <div
          class="hs-dropdown-menu absolute inset-x-0 top-full z-10 mt-4 hidden w-full min-w-full opacity-0 transition-[opacity,margin] duration-300 hs-dropdown-open:opacity-100">
        <div class="container">
          <div class="overflow-hidden rounded-lg border border-default-200 bg-white shadow-lg dark:bg-default-50">
            <div class="grid grid-cols-12">
              <div class="col-span-2 text-sm">
                <div class="h-full w-full bg-default-100 px-6 py-10">
                  <nav aria-label="Tabs" class="flex flex-col space-y-3.5" data-hs-tabs-vertical="true" role="tablist">
                    <button
                        class="active inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#wraps"
                        role="tab"
                        type="button"
                    >
                      Wraps
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#noodles"
                        role="tab"
                        type="button"
                    >
                      Noodles
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#mexican"
                        role="tab"
                        type="button"
                    >
                      Mexican cuisine
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#tacos"
                        role="tab"
                        type="button"
                    >
                      Tacos
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#smart-meals"
                        role="tab"
                        type="button"
                    >
                      Smart Meals
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#burger"
                        role="tab"
                        type="button"
                    >
                      Burger
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                    <button
                        class="inline-flex items-center !bg-transparent text-base font-medium text-default-600 transition-all hover:text-primary hs-tab-active:text-primary"
                        data-hs-tab="#beverages-desserts"
                        role="tab"
                        type="button"
                    >
                      Beverages &amp; Desserts
                      <ChevronRightIcon :size="20" class="ms-auto"/>
                    </button>
                  </nav>
                </div>
              </div>
              <div class="col-span-10">
                <div class="py-10">
                  <div id="wraps" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Bean-Based Wraps</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Black Bean Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Refried Bean and Cheese Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Falafel Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chickpea and Hummus Wrap
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Grilled Vegetable Wraps</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Grilled Veggie Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Roasted Red Pepper Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Portobello Mushroom Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Eggplant Parmesan Wrap
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Cheese and Spinach Wraps</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Spinach and Feta Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Paneer Tikka Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Caprese Wrap
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Chicken Wraps</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Grilled Chicken Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Buffalo Chicken Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Caesar Wrap
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Shawarma Wrap
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="noodles" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Italian Pasta Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Spaghetti Bolognese
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Fettuccine Alfredo
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Lasagna
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Carbonara
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Penne alla Vodka
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Asian Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Ramen
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Pad Thai
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Pho
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chow Mein
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Udon Stir-Fry
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Soba Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Lo Mein
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Chinese Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Beef Chow Fun
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Dan Dan Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Sesame Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Wonton Noodle Soup
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Zha Jiang Mian
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Japanese Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Yakisoba
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Tempura Udon
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Hiyashi Chukakies
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Sushi Rolls
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="mexican" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Thai Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Drunken Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Tom Yum Noodle Soup
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Green Curry Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Glass Noodle Salad
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Indian Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Veg Hakka Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Maggi Noodles
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Masala Instant Noodles
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Korean Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Japchae
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Jajangmyeon
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Ramyeon
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Naengmyeon
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Western Noodle Dishes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Noodle Soup
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Beef Stroganoff
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Tuna Noodle Casserole
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Macaroni and Cheese
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="tacos" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Tacos</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Street Tacos
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Carnitas Tacos
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Barbacoa Tacos
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Fish Tacos
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Vegetarian Tacos
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Enchiladas</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Enchiladas
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cheese Enchiladas
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Beef Enchiladas
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Suizas Enchiladas
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Tamales</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Pork Tamales
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Tamales
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Sweet Tamales
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Quesadillas</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cheese Quesadillas
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Quesadillas
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Vegetarian Quesadillas
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="smart-meals" role="tabpanel">
                    <div class="grid grid-cols-3 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Balanced Meals</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Grilled chicken breast with steamed broccoli and quinoa
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Baked salmon with asparagus and brown rice
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Low-Carb Meals</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cauliflower rice stir-fry with tofu and mixed vegetables
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Zucchini noodles with pesto and grilled shrimp
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">High-Protein Meals</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Lean beef or turkey burger with a side salad
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Greek yogurt parfait with berries and nuts
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="burger" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Classic Burgers</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cheeseburger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Bacon Cheeseburger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Double Cheeseburger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Triple Cheeseburger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Classic Veggie Burger
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Patty Variations</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Turkey Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chicken Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Bison Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Salmon Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Black Bean Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Portobello Mushroom Burger
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Flavorful Toppings</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              BBQ Burgerges
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Mushroom Swiss Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Western/Cowboy Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Blue Cheese Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Jalapeño Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Guacamole Burger
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Breakfast Burger</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Avocado Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Caprese Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Mediterranean Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Tex-Mex Burger
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Reuben Burger
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div class="hidden" id="beverages-desserts" role="tabpanel">
                    <div class="grid grid-cols-4 divide-x divide-default-200">
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Coffee Based</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Espresso
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cappuccino
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Latte
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Americano
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Mocha
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Macchiato
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Tea</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Black Tea
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Green Tea
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Herbal Tea
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chai Tea
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Earl Grey
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Cakes</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chocolate Cake
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Carrot Cake
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Red Velvet Cake
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Cheesecake
                            </router-link>
                          </li>
                        </ul>
                      </div>
                      <div class="ps-6">
                        <h6 class="text-base font-medium text-default-800">Cookies &amp; Pastries</h6>
                        <ul class="mt-4 grid space-y-3">
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Chocolate Chip Cookies
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Oatmeal Raisin Cookies
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Peanut Butter Cookies
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Sugar Cookies
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Croissant
                            </router-link>
                          </li>
                          <li>
                            <router-link to=""
                                         class="text-sm font-medium text-default-600 transition-all hover:text-primary">
                              Danish Pastry
                            </router-link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </li>
</template>

<script lang="ts" setup>
import {ChevronRightIcon, ChevronDownIcon} from "lucide-vue-next"
</script>

