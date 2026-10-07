/* CM Chicken Cincinnati — menu + location data.
   Items, prices, heat levels, allergens and "Popular" marks are transcribed from the
   printed menu pages on cmchickenkorean.com/menu (copies in assets/menu/).
   Dish photos in assets/menu/dishes/ are cropped from those same pages.
   Edit here; the page renders from this file. */

window.CM = {
  locations: {
    lt: {
      name: 'Liberty Township',
      lat: 39.37183, lng: -84.38606,
      // minutes from midnight, index 0 = Sunday. null = closed.
      hours: [[690, 1260], null, [690, 1320], [690, 1320], [690, 1320], [690, 1320], [690, 1320]],
    },
    hp: {
      name: 'Hyde Park',
      lat: 39.145578, lng: -84.428982,
      hours: [[690, 1260], null, [690, 1320], [690, 1320], [690, 1320], [690, 1440], [690, 1440]],
    },
  },

  // keys used in `allergens` below, as named in the menu's food allergy key
  allergens: { sesame: 'Sesame', egg: 'Egg', dairy: 'Dairy', coconut: 'Coconut', peanut: 'Peanut' },

  /* A section has groups. A group is one of:
       sizes + items   chicken at one price tier, shown as photo cards
       sizes + chips   a price tier with short options (no photos)
       items           photo cards that carry their own price
       list            plain rows with a price
       chips           short options only */
  menu: [
    {
      id: 'chicken', label: 'Originals & Specials', kr: '치킨',
      groups: [
        {
          title: 'The original',
          sizes: { Wings: 13.99, Tenders: 13.99, 'Half chicken': 13.99, 'Whole chicken': 25.99 },
          note: 'Make it Garlic Parmesan +2.00',
          items: [
            { name: 'CM Fried Chicken Original', img: 'original', desc: 'Fresh & tasty chicken fried to crispy golden perfection!', pop: true },
          ],
        },
        {
          title: 'With our sauces',
          sizes: { Wings: 15.99, Tenders: 15.99, 'Half chicken': 15.99, 'Whole chicken': 27.99 },
          items: [
            { name: 'Garlic Spicy Chicken', img: 'garlic-spicy', desc: 'This sweet and spicy garlic sauce will leave an unforgettable impression!', heat: 2, allergens: ['egg'], pop: true },
            { name: 'Garlic Soy Chicken', img: 'garlic-soy', desc: 'Signature dish of CM Chicken! Sweet soy sauce with a hint of spice will surely satisfy!', heat: 1, allergens: ['sesame'] },
            { name: 'Red Hot Pepper Chicken', img: 'red-hot-pepper', desc: 'Our red hot pepper paste “gochujang” sauce is addictively spicy!', heat: 3 },
            { name: 'Curry Chicken', img: 'curry', desc: 'Great harmony of sweet curry flavors!', heat: 1 },
          ],
        },
        {
          title: 'Specials',
          sizes: { Wings: 17.99, Tenders: 17.99, 'Half chicken': 17.99, 'Whole chicken': 29.99 },
          items: [
            { name: 'Soy Spring Onion Chicken', img: 'soy-spring-onion', desc: 'A great combination of our Garlic Soy chicken topped with fresh spring onions.', heat: 1, allergens: ['sesame'] },
            { name: 'Mania Lemon Spring Onion Chicken', img: 'mania-lemon', desc: 'Enjoy this collaboration of lemon & wasabi flavors, a very interesting and addicting taste!', heat: 1, allergens: ['egg', 'coconut'] },
            { name: 'Cheese Monster or Spicy Monster', img: 'cheese-monster', desc: 'Tossed with a rich and soft cheese powder along with a cheese dipping sauce. Satisfy that cheese craving!', allergens: ['egg', 'dairy'], pop: true },
          ],
        },
      ],
    },
    {
      id: 'snow', label: 'Snow Onion', kr: '스노우 어니언',
      groups: [
        {
          title: 'Snow Onion original',
          sizes: { Wings: 15.99, Tenders: 15.99, 'Half chicken': 15.99, 'Whole chicken': 27.99 },
          items: [
            { name: 'Snow Onion Original', img: 'snow-onion', desc: 'Fresh sliced onions in a refreshing and creamy white sauce on top of our original crispy fried chicken.', allergens: ['egg', 'peanut'], pop: true },
          ],
        },
        {
          title: 'Snow Onion with our sauces',
          sizes: { Wings: 17.99, Tenders: 17.99, 'Half chicken': 17.99, 'Whole chicken': 29.99 },
          chips: [
            { name: 'Garlic Soy', heat: 1 },
            { name: 'Garlic Spicy', heat: 2 },
            { name: 'Red Hot Pepper', heat: 3 },
            { name: 'Curry', heat: 1 },
            { name: 'Garlic Parmesan' },
          ],
        },
      ],
    },
    {
      id: 'tikkudak', label: 'Tikkudak', kr: '티꾸닭',
      groups: [
        {
          title: 'Fried and oven-grilled',
          sizes: { Wings: 17.99, Tenders: 17.99, 'Half chicken': 17.99, 'Whole chicken': 29.99 },
          items: [
            { name: 'Garlic Spicy Tikkudak', img: 'garlic-spicy-tikkudak', desc: 'Fried and oven-grilled with our Garlic Spicy sauce.', heat: 2, allergens: ['egg'], star: true },
            { name: 'Garlic Soy Tikkudak', img: 'garlic-soy-tikkudak', desc: 'Fried and oven-grilled with our signature Garlic Soy sauce.', heat: 1, allergens: ['sesame'], pop: true },
            { name: 'Red Hot Pepper Tikkudak', img: 'red-hot-pepper-tikkudak', desc: 'Fried and oven-grilled with our spicy Red Hot Pepper sauce.', heat: 3, pop: true },
            { name: 'Curry Tikkudak', img: 'curry-tikkudak', desc: 'Fried and oven-grilled with our sweet Curry sauce.', heat: 1 },
          ],
        },
      ],
    },
    {
      id: 'lunch', label: 'Sandwich & Lunch', kr: '도시락',
      groups: [
        {
          title: 'Sandwich, salad & lunch special',
          items: [
            { name: 'Chicken Sandwich', img: 'chicken-sandwich', price: 10.99, desc: 'Chicken tenders dipped in choice of sauce with garlic aioli, lettuce, onion and pickles on a toasted brioche bun. Served with french fries or curly fries. Upgrade to onion rings +1.00.' },
            { name: 'Snow Salad', img: 'snow-salad', price: 7.99, desc: 'Wedge salad with bacon bits, cherry tomatoes, crispy onion strings and snow sauce or ranch. Add chicken +4.00.' },
            { name: 'Chicken Dosirak', img: 'dosirak', price: 10.99, tag: 'Tue–Fri until 3 PM', desc: 'Lunch special. Tenders or wings, served with a small side of coleslaw and your choice of french fries, curly fries or white rice. Upgrade to onion rings +1.00.' },
          ],
        },
        {
          title: 'Dosirak sauce options',
          chips: [
            { name: 'Original' },
            { name: 'Garlic Spicy', allergens: ['egg'] },
            { name: 'Garlic Soy', allergens: ['sesame'] },
            { name: 'Red Hot Pepper' },
            { name: 'Curry' },
            { name: 'Garlic Parmesan', allergens: ['dairy'] },
          ],
        },
      ],
    },
    {
      id: 'sides', label: 'Sides', kr: '사이드',
      groups: [
        {
          title: 'Korean',
          list: [
            { name: 'CM Garlic Soy Gizzards', img: 'gizzards-garlic-soy', price: 11.99, heat: 1, allergens: ['sesame'] },
            { name: 'CM Red Hot Pepper Gizzards', img: 'gizzards-red-hot', price: 11.99, heat: 3 },
            { name: 'CM Tteokbokki', kr: '떡볶이', img: 'tteokbokki', price: 9.99, desc: 'Original 9.99 · Rosé 10.99 · add mozzarella cheese +2' },
            { name: 'Korean Hotdog', price: 3.99, desc: 'Rolled in sugar. Half sausage / half cheese, or all cheese with potato on the outside.' },
            { name: 'Rice Balls', kr: '주먹밥', price: 4.5 },
            { name: 'Fried Dumplings', kr: '만두', price: 6.99, desc: '6 pcs' },
            { name: 'Pa-jeon', kr: '파전', price: 8.99, desc: 'Korean pancake with green onions · add seafood +4' },
            { name: 'Kimchi-jeon', kr: '김치전', price: 9.99, desc: 'Korean pancake with kimchi' },
            { name: 'Korean Ramen', kr: '라면', price: 9.99, desc: 'Original, curry or super hot · add seafood +4' },
            { name: 'Udong Noodle', kr: '우동', price: 10.99, desc: 'Add seafood +4' },
            { name: 'Pickled Radish', price: 1.99 },
            { name: 'Kimchi', price: 1.99 },
            { name: 'White Rice', price: 2.25 },
          ],
        },
        {
          title: 'American',
          list: [
            { name: 'Fried Shrimp', price: 10.5, desc: 'With choice of sauce on the side' },
            { name: 'Fried Calamari', price: 10.5, desc: 'With choice of sauce on the side' },
            { name: 'Shrimp Tempura', price: 8.5, desc: '5 pcs · with choice of sauce on the side' },
            { name: 'Popcorn Chicken', price: 10.99, desc: 'With choice of ketchup or ranch. Great for kids (not spicy).' },
            { name: 'Onion Rings', price: 6.5 },
            { name: 'Waffle Fries, French Fries or Curly Fries', price: 5.99, desc: 'Add Cheese Monster +3 · Truffle Parmesan +3 · Garlic Parmesan +2' },
            { name: 'Cauliflower Wings', price: 10.99, desc: 'With original sauce +2 · with specialty or Snow Onion +4' },
            { name: 'Coleslaw', price: 4.99, allergens: ['sesame'] },
          ],
        },
        {
          title: 'Extra sauce 2.00 · Ranch 1.50',
          chips: [
            { name: 'Garlic Soy', allergens: ['sesame'] },
            { name: 'Garlic Spicy', allergens: ['egg'] },
            { name: 'Red Hot Pepper' },
            { name: 'Curry' },
            { name: 'Snow Onion', allergens: ['peanut', 'egg'] },
            { name: 'Mania Lemon', allergens: ['coconut', 'egg'] },
            { name: 'Cheese Monster', allergens: ['dairy', 'egg'] },
            { name: 'Spicy Monster', allergens: ['dairy', 'egg'] },
          ],
        },
      ],
    },
    {
      id: 'drinks', label: 'Drinks & Dessert', kr: '술 · 디저트',
      groups: [
        {
          title: 'Soju cocktails',
          flat: 10.5,
          list: [
            { name: 'Grape Bong', desc: 'Grape soju, rum, BongBong grape drink' },
            { name: 'Kim Collins', desc: 'Our take on a classic Tom Collins: grapefruit soju, gin, sour, soda' },
            { name: 'Milky Way', desc: 'Original soju, vodka, lime juice, splash of Sprite, choice of Milkis flavor (original, apple, melon, strawberry)' },
            { name: 'Peach Ring', desc: 'Peach soju, vodka, cranberry juice, Sprite' },
            { name: 'Strawberry Lemonade', desc: 'Strawberry soju, vodka, pink lemonade, Sprite, topped with macerated strawberries' },
            { name: 'Yo-Ju', desc: 'Yogurt soju, vodka, Sprite, Yakult' },
            { name: 'Apple Soju-tini', desc: 'Apple soju, vodka, sour apple pucker, Sprite' },
            { name: 'K-Cosmo', desc: 'Our take on a classic Cosmopolitan: original soju, vodka, triple sec, lime juice, cranberry juice' },
          ],
        },
        {
          title: 'Soju, beer, wine & soda',
          list: [
            { name: 'Soju', kr: '소주', price: 16, desc: 'Jinro is Back, Chamisul, or fruit flavored: apple, grapefruit, green grape, honeydew, peach, yogurt, strawberry' },
            { name: 'Draft beer', price: 6, from: true, desc: 'Domestic 16oz 6 / 22oz 8 · Import & craft 16oz 8 / 22oz 10' },
            { name: 'Bottled beer', price: 5, from: true, desc: 'Domestic 5: Bud Light, Budweiser, Coors Light, Michelob Ultra, Miller Lite · Import & craft 6: Corona, Heineken, Stella Artois, White Claw' },
            { name: 'Large Asian beer', price: 10, desc: 'Cass, Terra, Asahi, Kirin, Sapporo' },
            { name: 'Wine', price: 7, desc: 'White: Pinot Grigio, Chardonnay · Red: Pinot Noir, Merlot · Pink Moscato' },
            { name: 'Soda', price: 3, desc: 'Coca-Cola, Coke Zero, Sprite, Fanta, Lemonade, Pibb, Root Beer, Mello Yello' },
          ],
        },
        {
          title: 'Dessert',
          allergens: ['dairy', 'coconut'],
          list: [
            { name: 'Patbingsu', kr: '팥빙수', price: 9, desc: 'Korean shaved ice dessert, topped with sweet red bean, fruits, milk and condensed milk, with a scoop of vanilla ice cream on top with chocolate syrup' },
            { name: 'Choco Pie Sundae', price: 7 },
            { name: 'Milkis Ice Cream Float', price: 5.5, desc: 'Ask about our “adult” version for a boozy float' },
          ],
        },
      ],
    },
  ],
};
