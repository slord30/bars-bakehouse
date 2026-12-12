import { DessertBar } from "@/types/menu";

export const MENU_BARS: DessertBar[] = [
  // ==========================================
  // PHASE 1: BROWNIES (SHELF-STABLE)
  // ==========================================
  {
    id: "og-fudge-brownie",
    name: "Fudgy Brownie",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: true,
    price: 5.0,
    weightOz: "6.0 oz",
    tagline: "Ultra-fudgy, crackly-top brownie loaded with semi-sweet chocolate chunks.",
    tastingNotes:
      "Thick, chewy dark cocoa fudge brownie studded throughout with melted pools of rich semi-sweet chocolate chunks and a glossy, paper-thin crinkle crust.",
    layers: ["Fudgy Cocoa Base", "Semi-Sweet Chocolate Chunks", "Crinkle Crust"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "fudge",
  },
  {
    id: "dubai-brownie",
    name: "Dubai Brownie",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: true,
    price: 6.5,
    weightOz: "6.8 oz",
    tagline: "Roasted pistachio cream & crispy toasted kataifi.",
    tastingNotes:
      "Thick dark fudge brownie loaded with a towering layer of crunchy golden kataifi pastry spun in pure roasted pistachio butter, sealed under dark chocolate.",
    layers: [
      "Fudge Brownie Base",
      "Crispy Pistachio Kataifi",
      "Dark Chocolate Shell",
    ],
    allergens: ["Dairy", "Eggs", "Gluten", "Tree Nuts", "Sesame"],
    accentColor: "pistachio",
  },
  {
    id: "brookie-bar",
    name: "Brookie",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: true,
    price: 6.5,
    weightOz: "6.5 oz",
    tagline: "Half chewy brown-butter chocolate chip, half fudgy brownie.",
    tastingNotes:
      "A thick bottom slab of dense fudge brownie baked directly beneath golden brown-sugar chocolate chip cookie dough.",
    layers: ["Fudge Brownie Bottom", "Brown-Butter Choc Chip Top"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "fudge",
  },
  {
    id: "salted-caramel-brownie",
    name: "Salted Caramel",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: true,
    price: 6.5,
    weightOz: "6.4 oz",
    tagline: "Slow-simmered amber caramel ribbon & sea salt.",
    tastingNotes:
      "Velvety dark chocolate brownie swirled with thick, chewy house-made salted caramel and topped with sea salt flakes.",
    layers: ["Dark Fudge Base", "Thick Caramel Ribbon", "Maldon Sea Salt"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "cream-cheese-brownie",
    name: "Cream Cheese Brownie",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 5.0,
    weightOz: "6.3 oz",
    tagline: "Thick fudgy brownie crowned with a generous layer of tangy cream cheese frosting.",
    tastingNotes:
      "Dense, rich cocoa fudge brownie topped with a thick, velvety swoop of sweet and tangy vanilla cream cheese frosting.",
    layers: ["Fudgy Cocoa Brownie Base", "Thick Cream Cheese Frosting"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "german-chocolate-brownie",
    name: "German Chocolate",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.6 oz",
    tagline: "Toasted pecan & caramelized coconut praline crown.",
    tastingNotes:
      "Sweet milk-and-dark chocolate brownie piled high with warm caramelized brown-sugar coconut and roasted Texas pecans.",
    layers: ["Fudge Brownie Base", "Coconut Pecan Praline Topping"],
    allergens: ["Dairy", "Eggs", "Gluten", "Tree Nuts"],
    accentColor: "fudge",
  },
  {
    id: "andes-mint-brownie",
    name: "Andes Mint",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.2 oz",
    tagline: "Cool crème de menthe buttercream & dark ganache.",
    tastingNotes:
      "Dense fudge base topped with a crisp pastel-green mint cream layer and finished with a snap of dark chocolate glaze.",
    layers: ["Fudge Base", "Andes Mint Cream", "Dark Chocolate Ganache"],
    allergens: ["Dairy", "Eggs", "Gluten", "Soy"],
    accentColor: "pistachio",
  },
  {
    id: "marshmallow-brownie",
    name: "Marshmallow",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.0 oz",
    tagline: "Torched vanilla bean marshmallow & milk chocolate.",
    tastingNotes:
      "Thick fudge brownie crowned with a pillowy, hand-torched vanilla marshmallow layer and drizzled with milk chocolate.",
    layers: [
      "Fudge Brownie",
      "Torched Vanilla Marshmallow",
      "Milk Choc Drizzle",
    ],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "peanut-butter-brownie",
    name: "Peanut Butter",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.5 oz",
    tagline: "Whipped roasted peanut butter fudge & chocolate.",
    tastingNotes:
      "Rich dark brownie layered with creamy, slightly salty roasted peanut butter mousse and a dark chocolate cap.",
    layers: ["Fudge Base", "Creamy Peanut Butter Layer", "Chocolate Cap"],
    allergens: ["Dairy", "Eggs", "Gluten", "Peanuts"],
    accentColor: "fudge",
  },
  {
    id: "pumpkin-brownie",
    name: "Pumpkin",
    category: "Brownies",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.0,
    weightOz: "6.3 oz",
    tagline: "Spiced Texas pumpkin swirl & dark chocolate fudge.",
    tastingNotes:
      "Warm cinnamon, nutmeg, and clove spiced pumpkin ribbon baked into an ultra-dense dark chocolate brownie.",
    layers: ["Dark Chocolate Base", "Spiced Pumpkin Ribbon"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },

  // ==========================================
  // PHASE 1: BLONDIES & COOKIE BARS (SHELF-STABLE)
  // ==========================================
  {
    id: "carmelitas",
    name: "Carmelitas",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: true,
    price: 6.5,
    weightOz: "6.7 oz",
    tagline: "Buttery brown-sugar oat crumble, melted chocolate & caramel.",
    tastingNotes:
      "Thick golden oat shortbread crust sandwiching a gooey river of dark chocolate chunks and slow-cooked vanilla caramel.",
    layers: [
      "Oat Shortbread Base",
      "Melted Chocolate & Caramel Core",
      "Oat Crumble",
    ],
    allergens: ["Dairy", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "lemon-bars",
    name: "Lemon Bars",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: true,
    price: 6.0,
    weightOz: "5.8 oz",
    tagline: "Thick velvety lemon curd over browned-butter shortbread.",
    tastingNotes:
      "Crisp, salty-sweet shortbread base topped with an extra-tall layer of bright, tart lemon curd and powdered sugar.",
    layers: [
      "Brown-Butter Shortbread",
      "Thick Tart Lemon Curd",
      "Powdered Sugar",
    ],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "pistachio",
  },
  {
    id: "triple-chip-blondie",
    name: "Triple Chip Blondie",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.4 oz",
    tagline: "Caramelized brown-butter blondie packed with three chocolates.",
    tastingNotes:
      "Chewy butterscotch-forward blondie studded with semisweet, milk, and caramelized white chocolate chunks.",
    layers: ["Brown-Butter Blondie", "Dark, Milk & White Choc Chunks"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "reeses-blondie",
    name: "Reese's Blondie",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.6 oz",
    tagline:
      "Peanut butter brown-sugar blondie loaded with peanut butter cups.",
    tastingNotes:
      "Thick, soft-baked peanut butter blondie stuffed with chopped peanut butter cups and milk chocolate chips.",
    layers: ["Peanut Butter Blondie", "Chopped PB Cups & Choc Chips"],
    allergens: ["Dairy", "Eggs", "Gluten", "Peanuts"],
    accentColor: "fudge",
  },
  {
    id: "choc-chip-cookie-bar",
    name: "Chocolate Chip Cookie Bar",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.0,
    weightOz: "6.5 oz",
    tagline: "Bakery-thick, soft-centered brown-butter chocolate chip.",
    tastingNotes:
      "Golden edges with a gooey, under-baked style center packed with 70% dark chocolate pools and flaky sea salt.",
    layers: [
      "Brown-Butter Cookie Dough",
      "70% Dark Chocolate Pools",
      "Sea Salt",
    ],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "sugar-cookie-bar",
    name: "Sugar Cookie Bar",
    category: "Blondies & Cookie Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 6.0,
    weightOz: "6.2 oz",
    tagline: "Soft almond-vanilla sugar cookie with thick buttercream.",
    tastingNotes:
      "Melt-in-your-mouth thick vanilla sugar cookie slab crowned with vanilla-almond buttercream.",
    layers: ["Soft Sugar Cookie Base", "Vanilla Buttercream"],
    allergens: ["Dairy", "Eggs", "Gluten", "Tree Nuts"],
    accentColor: "pistachio",
  },

  // ==========================================
  // PHASE 1: NO-BAKE CEREAL BARS (SHELF-STABLE)
  // ==========================================
  {
    id: "gourmet-rice-krispie",
    name: "Gourmet Rice Krispie Treats",
    category: "No-Bake Cereal Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 5.0,
    weightOz: "5.5 oz",
    tagline: "Browned butter, extra-gooey vanilla bean marshmallow & sea salt.",
    tastingNotes:
      "2-inch tall crispy rice bars bound with nutty browned butter, whole vanilla bean paste, and pockets of unmelted marshmallow.",
    layers: ["Browned-Butter Crispy Rice", "Vanilla Bean Marshmallow Pockets"],
    allergens: ["Dairy"],
    accentColor: "buttercream",
  },
  {
    id: "scotcharoos",
    name: "Scotcharoos",
    category: "No-Bake Cereal Bars",
    phase: 1,
    inWeeklyDrop: false,
    price: 5.5,
    weightOz: "6.4 oz",
    tagline:
      "Chewy peanut butter crisp topped with thick chocolate-butterscotch.",
    tastingNotes:
      "Soft, chewy roasted peanut butter rice crisp bar crowned with a thick, snappy layer of melted dark chocolate and butterscotch.",
    layers: ["Chewy Peanut Butter Crisp", "Thick Chocolate-Butterscotch Fudge"],
    allergens: ["Dairy", "Peanuts", "Soy"],
    accentColor: "fudge",
  },
  // ==========================================
  // PHASE 2: CHILLED PASTRY & CHEESECAKE BARS (COMING SOON)
  // ==========================================
  {
    id: "classic-cheesecake-bar",
    name: "Classic Cheesecake Bar",
    category: "Chilled Pastry & Cheesecake Bars",
    phase: 2,
    inWeeklyDrop: false,
    price: 7.0,
    weightOz: "6.8 oz",
    tagline:
      "Velvety Madagascar vanilla bean cheesecake on honey graham crust.",
    tastingNotes:
      "Dense, ultra-creamy New York-style cheesecake baked over a thick, cinnamon-kissed honey graham cracker crust.",
    layers: ["Honey Graham Crust", "Vanilla Bean Cheesecake"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
  {
    id: "white-choc-raspberry-cheesecake",
    name: "White Chocolate Raspberry Cheesecake Bar",
    category: "Chilled Pastry & Cheesecake Bars",
    phase: 2,
    inWeeklyDrop: false,
    price: 7.25,
    weightOz: "7.0 oz",
    tagline:
      "Oreo cookie crust, white chocolate cheesecake & tart raspberry swirl.",
    tastingNotes:
      "Dark chocolate Oreo crust topped with creamy white chocolate cheesecake marbled with bright house-made raspberry reduction.",
    layers: [
      "Dark Oreo Crust",
      "White Chocolate Cheesecake",
      "Raspberry Swirl",
    ],
    allergens: ["Dairy", "Eggs", "Gluten", "Soy"],
    accentColor: "fudge",
  },
  {
    id: "oreo-cheesecake-bar",
    name: "Oreo Cheesecake Bar",
    category: "Chilled Pastry & Cheesecake Bars",
    phase: 2,
    inWeeklyDrop: false,
    price: 7.0,
    weightOz: "6.9 oz",
    tagline: "Cookies-and-cream cheesecake loaded with crushed Oreos.",
    tastingNotes:
      "Thick Oreo cookie crust, cookies-and-cream cheesecake filling, and dark chocolate ganache drip.",
    layers: ["Oreo Crust", "Cookies & Cream Cheesecake", "Dark Ganache"],
    allergens: ["Dairy", "Eggs", "Gluten", "Soy"],
    accentColor: "fudge",
  },
  {
    id: "pumpkin-cream-cheese-bars",
    name: "Pumpkin Cream Cheese Bars",
    category: "Chilled Pastry & Cheesecake Bars",
    phase: 2,
    inWeeklyDrop: false,
    price: 7.0,
    weightOz: "6.7 oz",
    tagline: "Spiced pumpkin cake base with chilled cinnamon cream cheese.",
    tastingNotes:
      "Moist autumn-spiced pumpkin bar crowned with a thick layer of tangy whipped cinnamon cream cheese frosting.",
    layers: ["Spiced Pumpkin Base", "Whipped Cinnamon Cream Cheese"],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "pistachio",
  },
  {
    id: "sopapilla-bars",
    name: "Sopapilla Bars",
    category: "Chilled Pastry & Cheesecake Bars",
    phase: 2,
    inWeeklyDrop: false,
    price: 6.5,
    weightOz: "6.6 oz",
    tagline: "Flaky cinnamon-sugar pastry layers with honey cream cheese.",
    tastingNotes:
      "Golden, buttery puff-pastry layers filled with sweet vanilla-honey cream cheese and topped with warm cinnamon sugar and Texas wildflower honey.",
    layers: [
      "Flaky Pastry Base",
      "Honey Cream Cheese Core",
      "Cinnamon Sugar Top",
    ],
    allergens: ["Dairy", "Eggs", "Gluten"],
    accentColor: "buttercream",
  },
];
// Helper selectors for your pages
export const WEEKLY_DROP_BARS = MENU_BARS.filter((bar) => bar.inWeeklyDrop);
export const PHASE_1_BARS = MENU_BARS.filter((bar) => bar.phase === 1);
export const PHASE_2_BARS = MENU_BARS.filter((bar) => bar.phase === 2);
