export type Product = {
    id: string;
    name: string;
    price: number;
    category: string;
    tagline: string;
    description: string;
    inStock: boolean;
    accentColor: string;
};

export const products: Product[] = [
    {
        id: "wave-runner",
        name: "Wave Runner Windbreaker",
        price: 129,
        category: "Outerwear",
        tagline: "Salt-spray resistant shell built for coastal gusts.",
        description:
            "Constructed from recycled 3-layer ripstop nylon with taped seams, an adjustable storm hood, and a packable chest pocket.",
        inStock: true,
        accentColor: "#0f4c81",
    },
    {
        id: "harbor-compass",
        name: "Harbor Brass Compass",
        price: 68,
        category: "Navigation",
        tagline: "Liquid-damped pocket compass in brushed solid brass.",
        description:
            "Weighted for steady readings on a rolling deck, featuring luminous cardinal markers and a hinged protective lid.",
        inStock: true,
        accentColor: "#b45309",
    },
    {
        id: "storm-lantern",
        name: "Storm Deck Lantern",
        price: 84,
        category: "Lighting",
        tagline: "Warm-dimming rechargeable LED lantern rated IPX6.",
        description:
            "Delivers up to 60 hours of glare-free cabin light on a single charge, with a steel bail handle for hanging from rigging.",
        inStock: true,
        accentColor: "#1e3a5f",
    },
    {
        id: "deck-duffel",
        name: "Waterproof Deck Duffel 45L",
        price: 155,
        category: "Bags",
        tagline: "Welded TPU haul bag that shrugs off downpours.",
        description:
            "Carry-on sized with removable padded shoulder straps, corrosion-proof zippers, and an internal dry sleeve for electronics.",
        inStock: true,
        accentColor: "#0f766e",
    },
    {
        id: "tide-chronograph",
        name: "Tide Chronograph Watch",
        price: 240,
        category: "Watches",
        tagline: "200m water-resistant steel timepiece with tide indicator.",
        description:
            "Powered by a solar quartz movement with sapphire crystal, screw-down crown, and a quick-dry woven nylon strap.",
        inStock: false,
        accentColor: "#334155",
    },
    {
        id: "kelp-fleece",
        name: "Kelp Thermal Fleece",
        price: 112,
        category: "Apparel",
        tagline: "Midweight high-pile fleece for early morning watches.",
        description:
            "Breathable warmth without bulk, finished with zippered handwarmer pockets and reinforced elbows.",
        inStock: true,
        accentColor: "#166534",
    },
];

export function getProduct(id: string): Product | undefined {
    return products.find((product) => product.id === id);
}