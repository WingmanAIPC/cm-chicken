/* CM Chicken Cincinnati — menu + location data.
   Prices and descriptions transcribed from the in-store menu on cmchickenkorean.com.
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

  menu: [
    {
      id: 'chicken', label: 'Originals & Specials', kr: '치킨',
      groups: [
        {
          title: 'The original',
          sizes: { Wings: 13.99, Tenders: 13.99, 'Half chicken': 13.99, 'Whole chicken': 25.99 },
          note: 'Make it Garlic Parmesan +2.00',
          items: [
            { name: 'CM Fried Chicken Original', desc: 'Fresh & tasty chicken fried to crispy golden perfection!', pop: true },
          ],
        },
        {
          title: 'Sauced',
          sizes: { Wings: 15.99, Tenders: 15.99, 'Half chicken': 15.99, 'Whole chicken': 27.99 },
          items: [
            { name: 'Garlic Spicy Chicken', desc: 'This sweet and spicy garlic sauce will leave an unforgettable impression!', heat: 2, pop: true },
            { name: 'Garlic Soy Chicken', desc: 'Signature dish of CM Chicken! Sweet soy sauce with a hint of spice will surely satisfy.', heat: 1 },
            { name: 'Red Hot Pepper Chicken', desc: 'Our red hot pepper paste “gochujang” sauce is addictively spicy!', heat: 3 },
            { name: 'Curry Chicken', desc: 'Great harmony of sweet curry flavors!', heat: 1 },
          ],
        },
        {
          title: 'Specials',
          sizes: { Wings: 17.99, Tenders: 17.99, 'Half chicken': 17.99, 'Whole chicken': 29.99 },
          items: [
            { name: 'Soy Spring Onion Chicken', desc: 'A great combination of our Garlic Soy chicken topped with fresh spring onions.', heat: 1 },
            { name: 'Mania Lemon Spring Onion Chicken', desc: 'A collaboration of lemon & wasabi flavors. Very interesting, very addicting.', heat: 1 },
            { name: 'Cheese Monster or Spicy Monster', desc: 'Tossed with a rich and soft cheese powder along with a cheese dipping sauce. Satisfy that cheese craving!', pop: true },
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
            { name: 'Snow Onion Original', desc: 'Fresh sliced onions in a refreshing and creamy white sauce on top of our original crispy fried chicken.', pop: true },
          ],
        },
        {
          title: 'Snow Onion + our sauces',
          sizes: { Wings: 17.99, Tenders: 17.99, 'Half chicken': 17.99, 'Whole chicken': 29.99 },
          items: [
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
            { name: 'Garlic Spicy Tikkudak', desc: 'Fried and oven-grilled with our Garlic Spicy sauce.', heat: 2, star: true },
            { name: 'Garlic Soy Tikkudak', desc: 'Fried and oven-grilled with our signature Garlic Soy sauce.', heat: 1, pop: true },
            { name: 'Red Hot Pepper Tikkudak', desc: 'Fried and oven-grilled with our spicy Red Hot Pepper sauce.', heat: 3, pop: true },
            { name: 'Curry Tikkudak', desc: 'Fried and oven-grilled with our sweet Curry sauce.', heat: 1 },
          ],
        },
      ],
    },
    {
      id: 'lunch', label: 'Sandwich & Lunch', kr: '도시락',
      groups: [
        {
          title: 'Sandwich, salad & lunch special',
          list: [
            { name: 'Chicken Sandwich', price: 10.99, desc: 'Chicken tenders dipped in your choice of sauce with garlic aioli, lettuce, onion and pickles on a toasted brioche bun. Served with french fries or curly fries. Onion rings +1.00.' },
            { name: 'Snow Salad', price: 7.99, desc: 'Wedge salad with bacon bits, cherry tomatoes, crispy onion strings and snow sauce or ranch. Add chicken +4.00.' },
            { name: 'Chicken Dosirak', price: 10.99, desc: 'Lunch special, Tue–Fri until 3:00 PM. Tenders or wings with a small side of coleslaw and your choice of french fries, curly fries or white rice. Onion rings +1.00.', tag: 'Lunch only' },
          ],
          foot: 'Dosirak sauce options: Original · Garlic Spicy · Garlic Soy · Red Hot Pepper · Curry · Garlic Parmesan',
        },
      ],
    },
    {
      id: 'sides', label: 'Sides', kr: '사이드',
      groups: [
        {
          title: 'Korean',
          list: [
            { name: 'CM Garlic Soy Gizzards', price: 11.99, heat: 1 },
            { name: 'CM Red Hot Pepper Gizzards', price: 11.99, heat: 3 },
            { name: 'CM Tteokbokki', kr: '떡볶이', price: 9.99, desc: 'Original 9.99 · Rosé 10.99 · add mozzarella cheese +2' },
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
            { name: 'Popcorn Chicken', price: 10.99, desc: 'With ketchup or ranch. Great for kids (not spicy).' },
            { name: 'Onion Rings', price: 6.5 },
            { name: 'Waffle, French or Curly Fries', price: 5.99, desc: 'Add Cheese Monster +3 · Truffle Parmesan +3 · Garlic Parmesan +2' },
            { name: 'Cauliflower Wings', price: 10.99, desc: 'With original sauce +2 · specialty or Snow Onion +4' },
            { name: 'Coleslaw', price: 4.99 },
            { name: 'Extra sauce', price: 2 },
            { name: 'Ranch', price: 1.5 },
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
            { name: 'Kim Collins', desc: 'Our take on a Tom Collins: grapefruit soju, gin, sour, soda' },
            { name: 'Milky Way', desc: 'Original soju, vodka, lime juice, splash of Sprite, choice of Milkis flavor' },
            { name: 'Peach Ring', desc: 'Peach soju, vodka, cranberry juice, Sprite' },
            { name: 'Strawberry Lemonade', desc: 'Strawberry soju, vodka, pink lemonade, Sprite, macerated strawberries' },
            { name: 'Yo-Ju', desc: 'Yogurt soju, vodka, Sprite, Yakult' },
            { name: 'Apple Soju-tini', desc: 'Apple soju, vodka, sour apple pucker, Sprite' },
            { name: 'K-Cosmo', desc: 'Our take on a Cosmopolitan: original soju, vodka, triple sec, lime juice, cranberry juice' },
          ],
        },
        {
          title: 'Soju, beer, wine & soda',
          list: [
            { name: 'Soju', kr: '소주', price: 16, desc: 'Jinro is Back, Chamisul, or fruit-flavored: apple, grapefruit, green grape, honeydew, peach, yogurt, strawberry' },
            { name: 'Large Asian beer', price: 10, desc: 'Cass, Terra, Asahi, Kirin, Sapporo' },
            { name: 'Draft beer', price: 6, from: true, desc: 'Domestic 16oz 6 / 22oz 8 · Import & craft 16oz 8 / 22oz 10' },
            { name: 'Bottles', price: 5, from: true, desc: 'Domestic 5 · Import & craft 6' },
            { name: 'Wine', price: 7, desc: 'Pinot Grigio, Chardonnay, Pinot Noir, Merlot, Pink Moscato' },
            { name: 'Soda', price: 3, desc: 'Coca-Cola, Coke Zero, Sprite, Fanta, Lemonade, Pibb, Root Beer, Mello Yello' },
          ],
        },
        {
          title: 'Dessert',
          list: [
            { name: 'Patbingsu', kr: '팥빙수', price: 9, desc: 'Korean shaved ice with sweet red bean, fruits, milk and condensed milk, a scoop of vanilla ice cream and chocolate syrup' },
            { name: 'Choco Pie Sundae', price: 7 },
            { name: 'Milkis Ice Cream Float', price: 5.5, desc: 'Ask about the “adult” version for a boozy float' },
          ],
        },
      ],
    },
  ],
};
