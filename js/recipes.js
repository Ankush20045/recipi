const recipes = [
    {
        id: 1,
        name: "Butter Chicken (Murgh Makhani)",
        category: "Non-Veg",
        time: "45 mins",
        ingredients: [
            "800g Chicken thighs, bite-sized",
            "2 tbsp Lemon juice",
            "1.5 tsp Ginger-garlic paste",
            "1 cup Yogurt",
            "2 tsp Garam masala",
            "1 tsp Turmeric power",
            "1 cup Tomato puree",
            "100g Butter",
            "1 cup Heavy cream",
            "Kashmiri red chili powder"
        ],
        instructions: [
            "Marinate chicken with yogurt, lemon juice, ginger-garlic paste, and spices for at least 3 hours.",
            "Grill or pan-fry the chicken until charred and cooked through.",
            "In a large pan, melt butter and add tomato puree. Cook until it thickens.",
            "Add cream and remaining spices, simmer for 5 minutes.",
            "Add the cooked chicken and simmer for another 5-10 minutes.",
            "Garnish with more cream and coriander."
        ],
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 2,
        name: "Paneer Tikka",
        category: "Veg",
        time: "30 mins",
        ingredients: [
            "250g Paneer cubes",
            "1 Capsicum, diced",
            "1 Onion, diced",
            "1/2 cup Hung curd",
            "1 tbsp Ginger-garlic paste",
            "1 tsp Ajwain",
            "1 tsp Red chili powder",
            "1 tsp Garam masala"
        ],
        instructions: [
            "Mix all marinade ingredients in a bowl.",
            "Add paneer and vegetables, coat well, and marinate for 30 minutes.",
            "Skewer the paneer and vegetables alternately.",
            "Grill in an oven or on a tawa until golden brown and slightly charred.",
            "Serve hot with mint chutney."
        ],
        image: "https://images.unsplash.com/photo-1567188040759-fbbaaf3ae3b1?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        name: "Samosa",
        category: "Snacks",
        time: "40 mins",
        ingredients: [
            "2 cups Maida (all-purpose flour)",
            "3-4 Potatoes, boiled and mashed",
            "1/2 cup Green peas",
            "1 tsp Cumin seeds",
            "1 tsp Ginger, chopped",
            "Green chilies, chopped",
            "Oil for deep frying",
            "Salt to taste"
        ],
        instructions: [
            "Prepare a stiff dough with maida, oil, and water. Rest for 30 mins.",
            "Sauté cumin, ginger, and chilies. Add peas and mashed potatoes.",
            "Add spices and cook for 5 minutes. Let it cool.",
            "Roll small portions of dough into ovals, cut in half, and form cones.",
            "Fill with potato mixture, seal edges with water.",
            "Deep fry on low heat until golden and crispy."
        ],
        image: "https://images.unsplash.com/photo-1601050690597-df056fb082ad?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 4,
        name: "Gulab Jamun",
        category: "Sweets",
        time: "50 mins",
        ingredients: [
            "1 cup Khoya (mawa)",
            "1/4 cup Paneer",
            "3 tbsp Maida",
            "1/4 tsp Cardamom powder",
            "2 cups Sugar",
            "1 cup Water",
            "Saffron strands",
            "Ghee for frying"
        ],
        instructions: [
            "Make sugar syrup by boiling sugar and water with saffron and cardamom.",
            "Mash khoya and paneer until smooth. Mix in maida to form a soft dough.",
            "Form small, smooth balls without any cracks.",
            "Deep fry in ghee on very low heat until dark golden brown.",
            "Drain and soak in warm sugar syrup for at least 2 hours."
        ],
        image: "assets/gulab_jamun.jpg"
    },
    {
        id: 5,
        name: "Masala Dosa",
        category: "Veg",
        time: "20 mins",
        ingredients: [
            "3 cups Dosa batter (fermented rice and lentil)",
            "2-3 Potatoes, boiled and mashed",
            "1 Onion, sliced",
            "1/2 tsp Mustard seeds",
            "Curry leaves",
            "Turmeric powder",
            "Oil or Ghee"
        ],
        instructions: [
            "Make potato stuffing by sautéing mustard seeds, curry leaves, onions, and turmeric.",
            "Mix in mashed potatoes and salt. Cook for 2 minutes.",
            "Heat a non-stick tawa, pour a ladle of batter and spread thinly in circles.",
            "Drizzle oil around edges, cook until crispy and golden.",
            "Place a portion of potato stuffing in the middle, fold, and serve."
        ],
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 6,
        name: "Chicken Biryani",
        category: "Non-Veg",
        time: "60 mins",
        ingredients: [
            "500g Basmati Rice",
            "500g Chicken",
            "2 Onions, sliced and fried brown",
            "1 cup Yogurt",
            "Biryani Masala",
            "Whole spices (Cardamom, Cloves, Cinnamon)",
            "Saffron milk",
            "Fresh Mint and Coriander"
        ],
        instructions: [
            "Marinate chicken with yogurt, biryani masala, and half of fried onions.",
            "Parboil rice with whole spices until 70% cooked.",
            "In a heavy bottom pot, layer chicken and then rice.",
            "Top with remaining fried onions, herbs, saffron milk, and ghee.",
            "Seal the pot with dough or foil (Dum process) and cook on low heat for 30 minutes.",
            "Rest for 10 minutes before serving."
        ],
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 7,
        name: "Pav Bhaji",
        category: "Veg",
        time: "35 mins",
        ingredients: [
            "Mixed vegetables (Potato, Cauliflower, Peas)",
            "2 Onions, finely chopped",
            "3 Tomatoes, finely chopped",
            "2 tbsp Pav Bhaji Masala",
            "1 tbsp Ginger-garlic paste",
            "Butter (lots of it!)",
            "Pav (bread rolls)",
            "Lemon and Coriander"
        ],
        instructions: [
            "Boil and mash all mixed vegetables.",
            "Sauté onions and ginger-garlic paste in butter. Add tomatoes and cook until soft.",
            "Add pav bhaji masala, mashed vegetables, and water. Simmer and mash further.",
            "Finish with a big dollop of butter and coriander.",
            "Toast pav with butter on a tawa and serve with the bhaji."
        ],
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 8,
        name: "Rasgulla",
        category: "Sweets",
        time: "45 mins",
        ingredients: [
            "1 litre Full cream milk",
            "2 tbsp Lemon juice or Vinegar",
            "1.5 cups Sugar",
            "4 cups Water",
            "2-3 Cardamom pods"
        ],
        instructions: [
            "Boil milk and curdle it by adding lemon juice. Drain and wash the Chenna.",
            "Hang Chenna in a cloth for 30 mins to remove excess water.",
            "Knead Chenna until completely smooth and lipid-like.",
            "Form small smooth balls.",
            "Boil sugar and water with cardamom to make a light syrup.",
            "Add Chenna balls to boiling syrup, cover and cook for 15 minutes.",
            "Let them cool in the syrup."
        ],
        image: "https://images.unsplash.com/photo-1593701461250-d7b22dfd3a77?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 9,
        name: "Chole Bhature",
        category: "Veg",
        time: "40 mins",
        ingredients: [
            "2 cups Chickpeas (Chole), soaked",
            "2 cups Maida",
            "1/2 cup Yogurt",
            "2 Onions, chopped",
            "2 Tomatoes, pureed",
            "Chole Masala",
            "Ginger-garlic paste",
            "Oil for deep frying"
        ],
        instructions: [
            "Prepare the dough for bhature with maida, yogurt, and a pinch of salt. Let it rest.",
            "Pressure cook soaked chickpeas with tea bags for color.",
            "Sauté onions and ginger-garlic paste. Add tomato puree and spices.",
            "Add chickpeas and simmer until the gravy thickens.",
            "Roll the dough into ovals and deep fry until puffed up and golden.",
            "Serve hot with onions and pickles."
        ],
        image: "assets/chole_bhature.jpg"
    },
    {
        id: 10,
        name: "Gajar Ka Halwa",
        category: "Sweets",
        time: "60 mins",
        ingredients: [
            "1 kg Carrots, grated",
            "1 litre Full cream milk",
            "1 cup Sugar",
            "200g Khoya",
            "4 tbsp Ghee",
            "Dry fruits (Almonds, Cashews, Pistachios)",
            "Cardamom powder"
        ],
        instructions: [
            "Cook grated carrots with milk in a heavy bottom pan until milk evaporates.",
            "Add ghee and sugar. Sauté for 10-15 minutes.",
            "Add crumbled khoya and cardamom powder. Mix well.",
            "Garnish with chopped dry fruits.",
            "Serve warm or cold."
        ],
        image: "assets/gajar_halwa.jpg"
    },
    {
        id: 11,
        name: "Crispy Paneer Nuggets",
        category: "Snacks",
        time: "25 mins",
        ingredients: [
            "200g Paneer, cut into strips",
            "1 cup Breadcrumbs or Cornflakes, crushed",
            "1/2 cup Maida (all-purpose flour)",
            "Chili flakes and Oregano",
            "Salt to taste",
            "Oil for deep frying"
        ],
        instructions: [
            "Make a thin batter with maida, water, and spices.",
            "Dip paneer strips in batter and then roll in crushed cornflakes/breadcrumbs.",
            "Deep fry until golden brown and extra crispy.",
            "Serve hot with spicy dip or mayonnaise."
        ],
        image: "assets/crispy_snacks.jpg"
    },
    {
        id: 12,
        name: "Chilli Guava Shots",
        category: "Snacks",
        time: "10 mins",
        ingredients: [
            "2 cups Red Guava juice",
            "1 tsp Chaat masala",
            "1/2 tsp Black salt",
            "Chili powder for rimming",
            "Fresh Mint leaves",
            "Lemon wedges"
        ],
        instructions: [
            "Rim small shot glasses with lemon and a mix of chili powder and salt.",
            "Mix the cold guava juice with chaat masala and black salt.",
            "Pour gently into the rimmed glasses.",
            "Garnish with mint and serve chilled."
        ],
        image: "assets/chilli_guava.jpg"
    },
    {
        id: 13,
        name: "Kulhad Pizza",
        category: "Snacks",
        time: "20 mins",
        ingredients: [
            "2 Kulhads (clay pots)",
            "1 cup Bread cubes",
            "1/2 cup Pizza sauce",
            "1/2 cup Mozzarella cheese",
            "Veggies (Corn, Capsicum, Onion)",
            "Oregano and Chili flakes"
        ],
        instructions: [
            "In a bowl, mix bread cubes, pizza sauce, half the cheese, and veggies.",
            "Layer the mixture into the clay kulhads.",
            "Top with a generous amount of cheese and seasonings.",
            "Bake or microwave until the cheese is bubbling and golden.",
            "Serve hot directly in the kulhad."
        ],
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 14,
        name: "Medu Vada",
        category: "Veg",
        time: "45 mins",
        ingredients: [
            "1 cup Urad dal, soaked",
            "1/2 inch Ginger, finely chopped",
            "2 Green chilies",
            "Curry leaves",
            "Pinch of Asafoetida (Hing)",
            "Oil for deep frying"
        ],
        instructions: [
            "Grind soaked dal into a thick, fluffy batter with minimal water.",
            "Add ginger, chilies, curry leaves, and spices. Beat well for airiness.",
            "Wet your palms, take a small portion of batter, and make a hole in the center.",
            "Slide gently into hot oil and fry until golden and crispy.",
            "Serve with sambar and coconut chutney."
        ],
        image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 15,
        name: "Pani Puri (Gol Gappa)",
        category: "Snacks",
        time: "30 mins",
        ingredients: [
            "40-50 Crispy Puris",
            "2 cups Spiced Mint Water (Pani)",
            "1 cup Tamarind Chutney",
            "2 Potatoes, boiled and mashed",
            "1/2 cup Boiled chickpeas",
            "Chaat masala"
        ],
        instructions: [
            "Prepare the filling with mashed potatoes, chickpeas, and spices.",
            "Make the 'Pani' with mint, coriander, green chilies, and lemon juice.",
            "Poke a hole in the puri, fill with potato mixture.",
            "Dip in the pani, add a drop of sweet chutney, and eat immediately!"
        ],
        image: "https://images.unsplash.com/photo-1626132647424-34751480f274?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 16,
        name: "Papdi Chaat",
        category: "Snacks",
        time: "15 mins",
        ingredients: [
            "20-25 Crispy Papdis",
            "1 cup Chilled Yogurt, whisked",
            "Tamarind and Mint Chutneys",
            "1 Potato, boiled and diced",
            "Sev (crispy gram flour noodles)",
            "Pomegranate seeds for garnish"
        ],
        instructions: [
            "Arrange papdis on a plate.",
            "Top with potatoes, chilled yogurt, and both chutneys.",
            "Sprinkle chaat masala, cumin powder, and salt.",
            "Garnish generously with sev and pomegranate seeds."
        ],
        image: "https://images.unsplash.com/photo-1626776876729-37f26d60156d?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 17,
        name: "Podi Idli",
        category: "Veg",
        time: "15 mins",
        ingredients: [
            "10-12 Mini Idlis (or regular idlis cubed)",
            "2 tbsp Idli Milagai Podi (Gunpowder)",
            "2 tbsp Sesame oil or Ghee",
            "Curry leaves",
            "Mustard seeds"
        ],
        instructions: [
            "Heat oil or ghee in a pan. Add mustard seeds and curry leaves.",
            "Add the idlis and toss them for 2 minutes until slightly crisp.",
            "Sprinkle the idli podi generously over them.",
            "Toss well until all idlis are coated evenly. Serve hot."
        ],
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800"
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = recipes;
}
