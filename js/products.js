/**
 * Centralized Product & Category Data — Samsara Creation
 * --------------------------------------------------------------------------
 * Add, edit, or reorder categories and products here without changing any
 * HTML or layout code.
 *
 * IMPORTANT: Do NOT include prices, price ranges, discounts, or currency
 * symbols in this file. All pricing enquiries go to Instagram via "ASK FOR PRICE".
 */

window.CATALOG_DATA = {
  categories: [
    {
      id: "dolls-toys",
      name: "Crochet Dolls & Toys",
      shortName: "Dolls & Toys",
      description:
        "Amigurumi dolls, handmade girl dolls, mini teddy bears, bunny dolls, cat & puppy toys, and customized dolls.",
      image: "assets/images/crochet-doll-blossom.jpg"
    },
    {
      id: "hair-accessories",
      name: "Crochet Hair Accessories",
      shortName: "Hair Accessories",
      description:
        "Crochet scrunchies, woolen hair bands, hair clips, flower hair ties, decorative hair bows, and headbands.",
      image: "assets/images/crochet-hair-bands.jpg"
    },
    {
      id: "rings-bands",
      name: "Crochet Rings & Bands",
      shortName: "Rings & Bands",
      description:
        "Handmade crochet rings, woolen flower rings, colorful crochet bands, decorative yarn rings, and floral bracelets.",
      image: "assets/images/crochet-rings-collection.jpg"
    },
    {
      id: "keychains-charms",
      name: "Crochet Keychains & Bag Charms",
      shortName: "Keychains & Charms",
      description:
        "Flower keychains, mini animal & teddy bear keychains, heart keychains, mushroom charms, and miniature doll keychains.",
      image: "assets/images/keychains-butterfly-mandala.jpg"
    },
    {
      id: "woolen-accessories",
      name: "Handmade Woolen Accessories",
      shortName: "Woolen Bags & Pouches",
      description:
        "Crochet mini bags, woolen pouches, coin purses, handmade wallets, small handbags, phone pouches, and mini totes.",
      image: "assets/images/doll-mini-bag.jpg"
    },
    {
      id: "home-decor-gifts",
      name: "Home Decor & Gifts",
      shortName: "Home Decor & Gifts",
      description:
        "Handmade crochet flowers, bouquets, woolen coasters, bookmarks, decorative baskets, cushion covers, and wall hangings.",
      image: "assets/images/crochet-floral-motifs.jpg"
    },
    {
      id: "other-creative",
      name: "Other Creative Woolen Products",
      shortName: "Other Creative",
      description:
        "Crochet animal plant pots, miniature food toys, baby accessories, garlands, ornaments, and curated gift sets.",
      image: "assets/images/amigurumi-sheep-duo.jpg"
    }
  ],

  products: [
    /* === A. Crochet Dolls & Toys === */
    {
      id: "blossom-amigurumi-doll",
      name: "Blossom Pastel Amigurumi Girl Doll",
      category: "dolls-toys",
      categoryLabel: "Crochet Dolls & Toys",
      shortDescription:
        "Handmade girl amigurumi doll with coral-pink bob hair, floral embroidered bodice, ruffled skirt, and mini crossbody bag.",
      description:
        "Hand-crocheted with fine cotton-blend yarn, this heirloom amigurumi girl doll features delicate facial embroidery, a textured coral-pink bob with a top bow, a pastel blue floral bodice, a ruffled pink skirt, and a matching miniature crochet bag.",
      craftsmanship:
        "Stitched in tight, even amigurumi rounds for a smooth silhouette, firmly anchored details, and lasting heirloom quality.",
      materials: "Combed cotton-blend yarn, hypoallergenic fiberfill, safety eyes",
      dimensions: "Approx. 22 cm tall (customizable)",
      variations: [
        { name: "Coral Pink & Pastel Blue", hex: "#E8B7B7" },
        { name: "Warm Cream & Dusty Rose", hex: "#C98F91" },
        { name: "Custom Palette", hex: "#F3E8DC" }
      ],
      images: ["assets/images/crochet-doll-blossom.jpg", "assets/images/crochet-doll-portrait.jpg"],
      featured: true,
      isNew: true,
      createdAt: "2026-12-10"
    },
    {
      id: "customized-crochet-dolls",
      name: "Customized Crochet Dolls & Bunny Dolls",
      category: "dolls-toys",
      categoryLabel: "Crochet Dolls & Toys",
      shortDescription:
        "Personalized handmade girl dolls, crochet bunny dolls, and miniature handmade dolls tailored to your favorite palette.",
      description:
        "Made to order as a heartfelt gift or keepsake, our customized crochet dolls and bunny dolls can be crafted with your preferred hair style, dress colors, and tiny floral details.",
      craftsmanship:
        "Individually shaped and stitched by hand with reinforced seams and soft, child-friendly yarn.",
      materials: "100% soft mercerized cotton yarn, hypoallergenic stuffing",
      dimensions: "Approx. 18–24 cm tall",
      variations: [
        { name: "Blush & Mint", hex: "#E8B7B7" },
        { name: "Muted Rose", hex: "#C98F91" },
        { name: "Warm Beige", hex: "#F3E8DC" }
      ],
      images: ["assets/images/crochet-doll-portrait.jpg", "assets/images/crochet-doll-blossom.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-08"
    },
    {
      id: "crochet-animal-toys-sheep",
      name: "Crochet Animal Toys — Bobble Sheep Companions",
      category: "dolls-toys",
      categoryLabel: "Crochet Dolls & Toys",
      shortDescription:
        "Adorable miniature animal characters crafted with plush bobble-stitch fleece and hand-embroidered faces.",
      description:
        "These cheerful pocket-sized crochet animal toys feature dimensional popcorn-bobble fleece in sky blue and warm tangerine, paired with oatmeal-toned faces, floppy ears, and expressive stitched eyes.",
      craftsmanship:
        "Worked in continuous spiral rounds and tactile bobble stitches for a squishy, sensory-rich texture.",
      materials: "Soft cotton-wool yarn, plush polyfill",
      dimensions: "Approx. 12 cm tall",
      variations: [
        { name: "Sky Blue Fleece", hex: "#4FA3E3" },
        { name: "Tangerine Fleece", hex: "#F27427" },
        { name: "Cream & Oatmeal", hex: "#E6D3B3" }
      ],
      images: ["assets/images/amigurumi-sheep-trio.jpg", "assets/images/amigurumi-sheep-duo.jpg"],
      featured: true,
      isNew: false,
      createdAt: "2026-11-28"
    },
    {
      id: "mini-teddy-cat-puppy-toys",
      name: "Mini Teddy Bears, Cat & Puppy Crochet Toys",
      category: "dolls-toys",
      categoryLabel: "Crochet Dolls & Toys",
      shortDescription:
        "Pocket-sized mini teddy bears, crochet cat dolls, and playful puppy toys—also available as crochet keychain dolls.",
      description:
        "Sweet, palm-sized amigurumi animal characters crafted with soft textured wool, gentle expressions, and sturdy stitching—ideal as nursery keepsakes, desk companions, or keychain dolls.",
      craftsmanship:
        "Hand-crocheted in tight micro-rounds so every ear and paw holds its shape neatly.",
      materials: "Soft cotton-acrylic yarn, hypoallergenic fiberfill",
      dimensions: "Approx. 10–14 cm tall",
      variations: [
        { name: "Sky Blue", hex: "#4FA3E3" },
        { name: "Tangerine", hex: "#F27427" },
        { name: "Warm Brown", hex: "#806451" }
      ],
      images: ["assets/images/sheep-blue.jpg", "assets/images/sheep-orange.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-06"
    },

    /* === B. Crochet Hair Accessories === */
    {
      id: "crochet-scrunchies-flower-ties",
      name: "Crochet Scrunchies & Flower Hair Ties",
      category: "hair-accessories",
      categoryLabel: "Crochet Hair Accessories",
      shortDescription:
        "Soft woolen scrunchies and yarn-wrapped bead flower hair ties in pastel pink, cream, and cheerful shades.",
      description:
        "Gentle on hair and rich in handmade texture, our crochet scrunchies and flower hair ties are crafted around smooth, snag-free elastics for comfortable everyday styling.",
      craftsmanship:
        "Worked in plush half-double crochet and neat amigurumi spheres for lasting bounce and grip.",
      materials: "Soft cotton-wool blend yarn, high-elasticity band",
      dimensions: "Standard adult & kids sizes",
      variations: [
        { name: "Pastel Pink", hex: "#E8B7B7" },
        { name: "Warm Cream", hex: "#FFF9F2" },
        { name: "Sunshine Yellow", hex: "#F4C430" }
      ],
      images: ["assets/images/hair-bead-ties.jpg", "assets/images/crochet-hair-bands.jpg"],
      featured: true,
      isNew: true,
      createdAt: "2026-12-09"
    },
    {
      id: "handmade-woolen-hair-bands",
      name: "Handmade Woolen Hair Bands & Headbands",
      category: "hair-accessories",
      categoryLabel: "Crochet Hair Accessories",
      shortDescription:
        "Textured crochet headbands and scalloped woolen hair bands for effortless everyday elegance.",
      description:
        "Designed to add a pop of artisanal color to ponytails, braids, and open hair, these handmade woolen hair bands and crochet headbands feature rhythmic scalloped borders.",
      craftsmanship:
        "Crocheted directly around durable hair elastics and soft headband bases for a seamless finish.",
      materials: "Combed cotton yarn, soft elastic core",
      dimensions: "Approx. 6–8 cm ties | Standard headband fit",
      variations: [
        { name: "Turquoise Blue", hex: "#2399C7" },
        { name: "Muted Rose", hex: "#C98F91" },
        { name: "Warm Beige", hex: "#F3E8DC" }
      ],
      images: ["assets/images/hair-turquoise-bands.jpg", "assets/images/crochet-hair-bands.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-05"
    },
    {
      id: "crochet-hair-clips-bows",
      name: "Crochet Hair Clips & Decorative Hair Bows",
      category: "hair-accessories",
      categoryLabel: "Crochet Hair Accessories",
      shortDescription:
        "Floral crochet accessories, decorative hair bows, and layered flower clips crafted by hand.",
      description:
        "Delicate five-petal crochet flowers and charming yarn hair bows mounted on smooth clips—bringing a warm handmade touch to everyday and festive outfits.",
      craftsmanship:
        "Each blossom and bow is individually shaped, blocked, and stitched securely by hand.",
      materials: "Fine mercerized cotton yarn, smooth metal clip",
      dimensions: "Approx. 4.5–6 cm",
      variations: [
        { name: "Magenta & Gold", hex: "#D83A7A" },
        { name: "Sunny Yellow & Sage", hex: "#F4C430" },
        { name: "Dusty Pink", hex: "#E8B7B7" }
      ],
      images: ["assets/images/flower-motifs-top.jpg", "assets/images/crochet-floral-motifs.jpg"],
      featured: false,
      isNew: false,
      createdAt: "2026-11-20"
    },

    /* === C. Crochet Rings & Bands === */
    {
      id: "handmade-crochet-rings",
      name: "Handmade Scalloped & Decorative Yarn Rings",
      category: "rings-bands",
      categoryLabel: "Crochet Rings & Bands",
      shortDescription:
        "Lightweight handmade crochet rings in sunshine yellow, midnight navy, and coral with crisp scalloped edges.",
      description:
        "Hand-crocheted with fine cotton yarn for a feather-light feel, these decorative yarn rings showcase neat scalloped borders and vibrant artisanal colors.",
      craftsmanship:
        "Micro-hooked with fine thread for crisp stitch definition and comfortable daily wear.",
      materials: "Fine mercerized cotton yarn",
      dimensions: "Custom ring sizes & stretch bands available",
      variations: [
        { name: "Sunshine Yellow", hex: "#F4C430" },
        { name: "Midnight Navy", hex: "#2C3545" },
        { name: "Coral Red", hex: "#E86A58" }
      ],
      images: ["assets/images/rings-yellow-navy.jpg", "assets/images/crochet-rings-collection.jpg"],
      featured: true,
      isNew: false,
      createdAt: "2026-11-24"
    },
    {
      id: "colorful-crochet-bands-bracelets",
      name: "Colorful Crochet Bands & Floral Bracelets",
      category: "rings-bands",
      categoryLabel: "Crochet Rings & Bands",
      shortDescription:
        "Stackable colorful crochet bands, handmade bracelets, and crochet floral bracelets in joyful yarn shades.",
      description:
        "Playful, tactile crochet bands and handmade floral bracelets featuring wavy ruffled edges in coral, turquoise, cream, and plum—crafted to stack or wear solo.",
      craftsmanship:
        "Worked in continuous rounds with picot and shell trims for charming dimension.",
      materials: "100% combed cotton yarn",
      dimensions: "Available as rings or wrist bracelets",
      variations: [
        { name: "Rainbow Stack", hex: "#E86A58" },
        { name: "Turquoise & Cream", hex: "#2399C7" },
        { name: "Pastel Blush", hex: "#E8B7B7" }
      ],
      images: ["assets/images/rings-rainbow-stack.jpg", "assets/images/crochet-rings-collection.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-04"
    },
    {
      id: "woolen-flower-rings-accessories",
      name: "Woolen Flower Rings & Colorful Accessories",
      category: "rings-bands",
      categoryLabel: "Crochet Rings & Bands",
      shortDescription:
        "Blooming woolen flower rings and colorful woolen accessories crafted in multi-tone cotton yarn.",
      description:
        "Inspired by garden blossoms, these woolen flower rings pair contrasting centers with scalloped petals for a joyful handmade statement.",
      craftsmanship:
        "Layered petal-by-petal by hand and neatly fastened for lasting shape.",
      materials: "Soft combed cotton & wool-blend yarn",
      dimensions: "Individual pieces or curated gift sets",
      variations: [
        { name: "Crimson & Cream", hex: "#C83E4D" },
        { name: "Magenta & Tangerine", hex: "#D83A7A" },
        { name: "Dusty Rose", hex: "#C98F91" }
      ],
      images: ["assets/images/crochet-rings-collection.jpg", "assets/images/crochet-floral-motifs.jpg"],
      featured: false,
      isNew: false,
      createdAt: "2026-11-16"
    },

    /* === D. Crochet Keychains & Bag Charms === */
    {
      id: "ivory-butterfly-heart-keychain",
      name: "Crochet Heart & Lace Butterfly Keychain",
      category: "keychains-charms",
      categoryLabel: "Crochet Keychains & Bag Charms",
      shortDescription:
        "Airy open-work ivory crochet butterfly keychain accented with a soft pastel heart charm.",
      description:
        "A graceful handmade butterfly crafted in open-work ivory wool with a cinched center, paired with a soft pastel heart detail on a sturdy silver keyring.",
      craftsmanship:
        "Shaped with alternating treble and double crochet stitches for delicate wing-like symmetry.",
      materials: "Soft wool-blend yarn, felt heart accent, stainless keyring",
      dimensions: "Approx. 9 cm wingspan",
      variations: [
        { name: "Ivory & Pastel Pink", hex: "#F7F3EA" },
        { name: "Dusty Rose", hex: "#E8B7B7" }
      ],
      images: ["assets/images/keychain-butterfly.jpg", "assets/images/keychains-butterfly-mandala.jpg"],
      featured: true,
      isNew: false,
      createdAt: "2026-11-29"
    },
    {
      id: "crochet-flower-mandala-keychain",
      name: "Crochet Flower & Mandala Bag Charm",
      category: "keychains-charms",
      categoryLabel: "Crochet Keychains & Bag Charms",
      shortDescription:
        "Vibrant circular mandala and crochet flower keychain in coral pink, turquoise, and cream.",
      description:
        "Double-sided and softly padded, this cheerful mandala bag charm brings vibrant handmade color to handbags, totes, backpacks, and key sets.",
      craftsmanship:
        "Worked in concentric color-changed rounds and joined with an invisible whip stitch.",
      materials: "Combed cotton yarn, fiberfill, silver chain & ring",
      dimensions: "Approx. 6.5 cm diameter",
      variations: [
        { name: "Coral, Turquoise & Cream", hex: "#F25278" },
        { name: "Sky Blue & Cream", hex: "#4FA3E3" }
      ],
      images: ["assets/images/keychain-mandala.jpg", "assets/images/keychains-butterfly-mandala.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-03"
    },
    {
      id: "mini-animal-mushroom-doll-keychains",
      name: "Mini Animal, Teddy, Mushroom & Doll Keychains",
      category: "keychains-charms",
      categoryLabel: "Crochet Keychains & Bag Charms",
      shortDescription:
        "Playful mini animal keychains, teddy bear keychains, crochet mushroom keychains, and miniature doll charms.",
      description:
        "Custom-crafted miniature bag charms and decorative woolen charms—choose from butterfly & mandala pairs, mini teddy bears, cute mushrooms, or miniature doll keychains.",
      craftsmanship:
        "Hand-crocheted and assembled onto durable silver-toned keyrings.",
      materials: "Cotton & wool-blend yarn, metal hardware",
      dimensions: "Approx. 5–9 cm charm size",
      variations: [
        { name: "Ivory & Coral-Turquoise", hex: "#E8B7B7" },
        { name: "Custom Character", hex: "#F3E8DC" }
      ],
      images: ["assets/images/keychains-butterfly-mandala.jpg", "assets/images/sheep-orange.jpg"],
      featured: true,
      isNew: true,
      createdAt: "2026-12-09"
    },

    /* === E. Handmade Woolen Accessories === */
    {
      id: "crochet-mini-bags-handbags",
      name: "Crochet Mini Bags & Small Handbags",
      category: "woolen-accessories",
      categoryLabel: "Handmade Woolen Accessories",
      shortDescription:
        "Charming crochet mini bags, small crochet handbags, and mini tote bags in soft pastel tones.",
      description:
        "From adorable miniature crossbody bags to everyday small crochet handbags and mini tote bags, each piece is tightly stitched with neat flaps, braided straps, and delicate accents.",
      craftsmanship:
        "Reinforced strap attachment and dense single-crochet stitchwork to hold daily essentials neatly.",
      materials: "Combed cotton or sturdy wool-blend yarn",
      dimensions: "Custom mini & everyday handbag sizes",
      variations: [
        { name: "Blush Pink", hex: "#E8B7B7" },
        { name: "Warm Cream", hex: "#FFF9F2" },
        { name: "Warm Brown", hex: "#806451" }
      ],
      images: ["assets/images/doll-mini-bag.jpg", "assets/images/crochet-doll-blossom.jpg"],
      featured: true,
      isNew: true,
      createdAt: "2026-12-08"
    },
    {
      id: "woolen-pouches-coin-purses-wallets",
      name: "Woolen Pouches, Coin Purses & Crochet Wallets",
      category: "woolen-accessories",
      categoryLabel: "Handmade Woolen Accessories",
      shortDescription:
        "Soft woolen pouches, crochet coin purses, handmade crochet wallets, and decorative woolen purses.",
      description:
        "Keep coins, earbuds, jewelry, or daily cards organized in a cozy handmade woolen pouch or crochet wallet—crafted in calm neutrals or cheerful pastel hues.",
      craftsmanship:
        "Tightly crocheted with textured borders and neat button or drawstring closures.",
      materials: "100% cotton or soft wool-blend yarn",
      dimensions: "Coin purse: ~10 cm | Wallet & pouch: custom sizes",
      variations: [
        { name: "Soft Beige", hex: "#F3E8DC" },
        { name: "Muted Rose", hex: "#C98F91" },
        { name: "Dusty Pink", hex: "#E8B7B7" }
      ],
      images: ["assets/images/crochet-hair-bands.jpg", "assets/images/doll-mini-bag.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-04"
    },
    {
      id: "woolen-phone-pouches-shoulder-bags",
      name: "Woolen Phone Pouches & Crochet Shoulder Bags",
      category: "woolen-accessories",
      categoryLabel: "Handmade Woolen Accessories",
      shortDescription:
        "Cushioned woolen phone pouches and crochet shoulder bags with delicate lace or floral textures.",
      description:
        "Protect your phone in soft, cushioned woolen stitchwork or carry your essentials in a lightweight crochet shoulder bag—custom-sized to your preferred strap length and palette.",
      craftsmanship:
        "Worked in thick, protective stitch patterns for natural padding and everyday durability.",
      materials: "Soft cotton-wool yarn",
      dimensions: "Custom-fitted to your phone or shoulder bag size",
      variations: [
        { name: "Warm Cream Lace", hex: "#FFF9F2" },
        { name: "Warm Brown", hex: "#806451" }
      ],
      images: ["assets/images/doll-floral-lace.jpg", "assets/images/doll-mini-bag.jpg"],
      featured: false,
      isNew: false,
      createdAt: "2026-11-21"
    },

    /* === F. Home Decor & Gifts === */
    {
      id: "handmade-crochet-flowers-bouquets",
      name: "Handmade Crochet Flowers & Flower Bouquets",
      category: "home-decor-gifts",
      categoryLabel: "Home Decor & Gifts",
      shortDescription:
        "Everlasting handmade crochet flowers, crochet flower bouquets, and decorative flowers that never wilt.",
      description:
        "Thoughtfully crafted crochet flowers and custom bouquets designed as lasting home decor, thoughtful anniversary gifts, or cheerful desk accents.",
      craftsmanship:
        "Each petal and center is crocheted separately and assembled with crisp dimensional shaping.",
      materials: "100% mercerized cotton yarn",
      dimensions: "Single stems, motifs, or wrapped bouquets",
      variations: [
        { name: "Magenta & Tangerine", hex: "#D83A7A" },
        { name: "Sunny Yellow & Sage", hex: "#F4C430" },
        { name: "Pastel Blush", hex: "#E8B7B7" }
      ],
      images: ["assets/images/crochet-floral-motifs.jpg", "assets/images/flower-motifs-top.jpg"],
      featured: true,
      isNew: true,
      createdAt: "2026-12-07"
    },
    {
      id: "woolen-coasters-table-decor-cushions",
      name: "Woolen Coasters, Table Decor & Cushion Covers",
      category: "home-decor-gifts",
      categoryLabel: "Home Decor & Gifts",
      shortDescription:
        "Lace-edged woolen coasters, handmade table decorations, crochet cushion covers, and wall hangings.",
      description:
        "Bring warmth to coffee tables and living spaces with hand-crocheted coasters, jar sleeves, table doilies, cushion covers, and cozy woolen wall hangings.",
      craftsmanship:
        "Blocked flat for crisp lacework and steady everyday placement.",
      materials: "100% natural cotton & soft wool yarn",
      dimensions: "Coasters: ~10 cm | Table & cushion decor: custom",
      variations: [
        { name: "Warm Cream", hex: "#FFF9F2" },
        { name: "Soft Beige", hex: "#F3E8DC" },
        { name: "Dusty Pink", hex: "#E8B7B7" }
      ],
      images: ["assets/images/doll-floral-lace.jpg", "assets/images/crochet-floral-motifs.jpg"],
      featured: false,
      isNew: false,
      createdAt: "2026-11-19"
    },
    {
      id: "crochet-bookmarks-baskets-gifts",
      name: "Crochet Bookmarks, Decorative Baskets & Gift Items",
      category: "home-decor-gifts",
      categoryLabel: "Home Decor & Gifts",
      shortDescription:
        "Floral crochet bookmarks, decorative crochet baskets, miniature decorative toys, and thoughtful gift items.",
      description:
        "Whether you need a delicate floral bookmark for a book lover, a sturdy crochet basket for trinkets, or curated gift items, every piece is crafted to order.",
      craftsmanship:
        "Made in small batches with neat finishing and gift-ready presentation.",
      materials: "Combed cotton & thick decorative yarns",
      dimensions: "Custom gift sizes available",
      variations: [
        { name: "Vibrant Garden", hex: "#D83A7A" },
        { name: "Muted Rose & Cream", hex: "#C98F91" },
        { name: "Warm Brown", hex: "#806451" }
      ],
      images: ["assets/images/flower-motifs-top.jpg", "assets/images/amigurumi-sheep-duo.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-02"
    },

    /* === G. Other Creative Woolen Products === */
    {
      id: "crochet-gift-sets-collectibles",
      name: "Crochet Gift Sets & Miniature Collectibles",
      category: "other-creative",
      categoryLabel: "Other Creative Woolen Products",
      shortDescription:
        "Curated crochet gift sets, miniature crochet collectibles, and woolen miniature food toys.",
      description:
        "Thoughtfully paired handmade gift sets combining miniature crochet collectibles, woolen keepsakes, and charming decorative accents for birthdays and celebrations.",
      craftsmanship:
        "Each collectible is shaped with fine stitches and coordinated yarn palettes.",
      materials: "Soft cotton & wool-blend yarn",
      dimensions: "Custom gift box assortments",
      variations: [
        { name: "Pastel Keepsake Set", hex: "#E8B7B7" },
        { name: "Vibrant Playful Set", hex: "#4FA3E3" }
      ],
      images: ["assets/images/amigurumi-sheep-duo.jpg", "assets/images/keychains-butterfly-mandala.jpg"],
      featured: false,
      isNew: true,
      createdAt: "2026-12-05"
    },
    {
      id: "baby-accessories-garlands-ornaments",
      name: "Crochet Baby Accessories, Garlands & Ornaments",
      category: "other-creative",
      categoryLabel: "Other Creative Woolen Products",
      shortDescription:
        "Gentle crochet baby accessories, handmade crochet garlands, animal plant pots, and woolen decorative ornaments.",
      description:
        "From soft baby booties and nursery garlands to cheerful crochet animal plant pot covers and seasonal woolen ornaments, explore custom creations crafted with love.",
      craftsmanship:
        "Extra-soft yarns and secure, gentle finishing suited for nursery and home spaces.",
      materials: "Baby-soft combed cotton & wool-blend yarn",
      dimensions: "Custom sizes & garland lengths",
      variations: [
        { name: "Warm Cream & Rose", hex: "#E8B7B7" },
        { name: "Soft Beige", hex: "#F3E8DC" },
        { name: "Festive Multi", hex: "#F27427" }
      ],
      images: ["assets/images/crochet-doll-portrait.jpg", "assets/images/sheep-orange.jpg"],
      featured: false,
      isNew: false,
      createdAt: "2026-11-25"
    }
  ]
};
