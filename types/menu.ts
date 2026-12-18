export type BarCategory = "Brownies" 
    | "Blondies & Cookie Bars" 
    | "No-Bake Cereal Bars"
    | "Chilled Pastry & Cheesecake Bars";

export type Allergen = "Dairy" 
    | "Eggs" 
    | "Gluten" 
    | "Peanuts"
    | "Tree Nuts" 
    | "Soy"
    | "Sesame" 
    | "Wheat";

export type LaunchPhase = 1 | 2;

export interface DessertBar {
    id: string;
    name: string;
    category: string;
    phase: LaunchPhase; // 1 = Cottage Food Shelf-Stable, 2 = Commercial Kitchen / Coming Soon
    inWeeklyDrop: boolean; // True = active in this week's rotating drop box
    isCustomizable?: boolean; // Highlights build-your-own sandwich bars like The Beast Bar
    price: number; // Single bar price
    weightOz: string; // Weight in ounces, e.g. "3.5 oz"
    tagline: string; // Short description of the bar
    tastingNotes: string; // Editorial cross-section description
    layers: string[]; // Visual layer stack tags
    allergens: Allergen[]; // List of allergens present in the bar
    accentColor: "fudge" | "pistachio" | "buttercream"; // Accent color for the bar's card
}

