import { DeliveryArea, MenuCategory, MenuItem } from '../types';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCH-1IRAxEyqZeG7NhUZNvATGQ0DKb-FTUQmBJ0vP5pteHYuza8WllioM8G-SfxLKY0pvD0Jr9stVURmE5Yul_usrSlyqga4gvLt0mqajdlkaaBjqnzapwcMq0oesZpPpfoZVDt-y86WirGiyJeKi1ziHvuclv87h7Dq5BzD23lXdkIWh6pYv1w3NuoR7tntnKtHm0DaUuyk4ljvRDteKkYpOiHlt9KhlGs0ImMlRccP1RP4VbVzEOAeuwKEQ';

export const EDITORIAL_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrBnlEYMo49Sp9oko43wEdFulhkfwEnQYGaYRirFgLm8sFGQIfRwd3ZwY1hubsTfCpQLktwgPo8YEGyk4o7mEguYO6gp1GaOhjTsg07suAleLesPYbvKPHDjbnb6PJiE2AXTkPLXa-zrqA5Bt6qRPc3yVc-rC_IWc_S178v4VwSShTs4cvuVWcf-TEpia-qRfDA7lNJPi-fkYuywXyJSXBiIj4CxlCmAlTWfEAA7S0mZp6KHZfwfVKx-CAoEDiQ';

export const HOMEPAGE_CATEGORIES: Array<{
  label: string;
  category: MenuCategory;
  icon: string;
}> = [
  { label: 'All Items', category: 'All', icon: 'restaurant_menu' },
  { label: 'Rice Bowls', category: 'Rice Bowls', icon: 'rice_bowl' },
  { label: 'Sandwiches', category: 'Sandwiches', icon: 'breakfast_dining' },
  { label: 'Subs', category: 'Subs', icon: 'bakery_dining' },
  { label: 'Protein Shakes', category: 'Protein Shakes', icon: 'local_drink' },
  { label: 'Fresh Juices', category: 'Beverages', icon: 'local_bar' },
  { label: 'Fruit Bowls', category: 'Fruit Bowls', icon: 'nutrition' },
  { label: 'Desserts', category: 'Desserts', icon: 'icecream' },
];

export const MENU_FILTER_CATEGORIES: Array<{ label: string; value: MenuCategory }> = [
  { label: 'All Items', value: 'All' },
  { label: 'Bowls', value: 'Bowls' },
  { label: 'Rice Bowls', value: 'Rice Bowls' },
  { label: 'Sandwiches', value: 'Sandwiches' },
  { label: 'Subs', value: 'Subs' },
  { label: 'Protein Shakes', value: 'Protein Shakes' },
  { label: 'Beverages', value: 'Beverages' },
  { label: 'Fruit Bowls', value: 'Fruit Bowls' },
  { label: 'Desserts', value: 'Desserts' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'chicken-rice-bowl',
    name: 'Chicken Rice Bowl',
    price: 139,
    category: 'Rice Bowls',
    diet: 'nonveg',
    bestseller: true,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA1J1dPqhP53lxP7MGGcYFALEFen0oyuXQn3rWBPomXVDyH6ES0Si2ORY5JVQuKdl9_GWesdRBwUMOmPNdtiP0P1QHizhUT4wlVBHP3ftDSLHl1Vaodl4WIFWvTeCUFql8mKHtr8Us0WS7cII9dwlKV_pzZAwwHausnV2z0bitQpCmG3Cv5H7RwedGiT8NRvFdIZloTjitW9J7MQlhcSqR6wumm4UpkiKhyZ6ODwTx1U9xs8NXVG6j2ZzfN8g',
    desc: 'A satisfying combination of rice, grilled chicken and fresh vegetables.',
  },
  {
    id: 'cottage-rice-bowl',
    name: 'Cottage Rice Bowl',
    price: 139,
    category: 'Rice Bowls',
    diet: 'veg',
    bestseller: true,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBX5kUGq3jbSRtoABnn5HX5vk9H1Ok50jRRrn89h5n41c3oySo_DB_ewdsmejedfOMpUgNv30Gbt82I2UWbm5SnAuNK1Dn514g9P6pzIt04jbReItceOAxMVwfcgw6g0N-1AiOUNCfQ1ZySu77ySwQbUeP_RNP9VFTHr8XTG_L3PGujDXQ0nlXIZN0g0uZKm0vhZM8uuoYYm_AXSsBoyh29KE23bWMAy3uMumARMwstuXZQztntORzFcdg4rQ',
    desc: 'A comforting rice bowl with cottage cheese and colourful vegetables.',
  },
  {
    id: 'banana-beast',
    name: 'Banana Beast',
    subtitle: 'Protein Shake',
    price: 159,
    category: 'Protein Shakes',
    diet: 'veg',
    bestseller: true,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAWb8OtyHZTypowTMHkUfFkFpX7cqetPDLHTbsc5sU9wuQ4A9F5dRsS7VsPLOJQXB8Mo6TGUfhIm-NLwpXVQQz9iSFRkjKYVzvNnU_YbFDV5-GuCg5iMkr-iq5I5kL9-cnCfkmYs8kBFrZnGxJfCgVgMHEIVLTaty5n9y_YbveABpNA_kJTYTs-urLhPBrQs7v0TDoSKnruD3grRZdsZC9vFvHALog6TsbgnRnj6HUilA-f8MwuQPyoVbXJ9yQ',
    desc: 'A creamy banana-based protein shake blended fresh to order.',
  },
  {
    id: 'cottage-sandwich',
    name: 'Cottage Sandwich',
    price: 89,
    category: 'Sandwiches',
    diet: 'veg',
    bestseller: false,
    custom: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCKfWX0c20ng2xX4XGN5XaW8HDl6xST_Vat0_6oVhPNXzJOMfPpNMsvxAKW3AWVeKI9KHRPX2M8vzzZmWfTT32xfCNN0zGY1oIEZtEdEdXIE4muMIk3joLw3Sa5DVAVH7m5rBIGKwbn1x3NCLT9904X0tf8ICh7SkR4KnF7l0TX1e0agmx5vAT_qQ9sHjJko5BvA5FOZEt3_xqg165ve5r4Z4BoT7hFiyi-piWqgcuUBgoB4DjwPIlAcuA',
    desc: 'A toasted cottage cheese sandwich with flavour-packed Peri Peri or BBQ sauces.',
    sauceOptions: ['Peri Peri', 'BBQ', 'Classic Herb'],
    prepOptions: ['Lightly toasted', 'Extra crispy'],
  },
  {
    id: 'grilled-garden-bliss',
    name: 'Grilled Garden Bliss',
    price: 119,
    category: 'Bowls',
    diet: 'nonveg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCAUOWC848nqYgkngI-Rgv1aNs-ogpqPFjo0mUhcclCFCZ68PGP7AOyf1q6GGCtjpxZH004ruBJg0gzsHWGHNJ60Fy9GIr_-0eDfBfAY55YcqibilXyFtr_Glc9_kdqxwBj-tXAfwn_L8tzl03XHEkKw1kjFhWu66qgMAaBF-LKEemXgYNsJWxlwloccW0UJvyc3MvAr5xTJjObgflH5X5yWlwMTwo7EV3VzxAwcGyIjblLA8S48mrr_vyYGinSKA',
    desc: 'Char-grilled chicken paired with crisp seasonal garden greens.',
  },
  {
    id: 'cottage-cheese-crunch',
    name: 'Cottage Cheese Crunch',
    price: 129,
    category: 'Bowls',
    diet: 'veg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrC6qSL0DSo6v7UFA21htsUVLdMMXfGGZuuGRe8D5giGg5TVHKRUA5Xcb1J-9Oaj5b6wc8TxUSSPesE8vBb8SLi4BZeG-zmOs4ONsPsXlc6xLGVSrc2eXMLa6HhvgfMzVnvdJpF7lSwl2vP-iuwX8GPA-u5h4K8tuCEE-gzXte1VR8O4f_l1AnX6znvsyHhVrHTAUv5XM_AszPo0JnQ67HBgZYsdHY8lYZqv9BsPpNcFnNJq-U1_Q5g4WimADyvenNI',
    desc: 'Golden seared cottage cheese over crisp vegetables and herbed dressing.',
  },
  {
    id: 'chicken-sandwich',
    name: 'Chicken Sandwich',
    price: 89,
    category: 'Sandwiches',
    diet: 'nonveg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDwkD31S7-esEAtxivTY7ObWJmf7DnzoGAsRL1ad5K764L9f7-8rgoPHZTwPT0Z1uds-ttKg8JRtk4bkFlsDBC5scrY4EhNLRimoSM_KfwribMkHzcsJxX6rYUcpCztxQGazXdzygsn__4-hEY4S4Tp4oBYYSqQqurrXInKsHUqEHuZJD8MSz8vai1X1ec-St9m9HecfESMHExNTQP6Zt7xTaitgloYsM559pytjOTQH3QjtsP_cgWQzees',
    desc: 'Toasted café sandwich filled with grilled chicken and fresh greens.',
  },
  {
    id: 'chicken-subs',
    name: 'Chicken Subs',
    price: null,
    category: 'Subs',
    diet: 'nonveg',
    bestseller: false,
    custom: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCfrgqK9MMxMsw5pPALJcprgPsSBZmzXTiom_GoyapiGmlSe2azPPrSPwJ8QKTH1f0n6HKqrMMiOhWyYIRr7b8cNsKHg75YTZcJ2HAs4FQoq3lMUcIrA2bwDnX5EmFDmZ5fgV8uN-WNaGb1GtUVIRBwgZBO8qpb8zDE3OLjq0G8Z3oLETXMMcm81RjhpjSB4zo7b2IZX9gxrnpeQxi2k9prnpUbg7D9Hkcld4kpoFMZkii5h7XDhQ',
    desc: 'Freshly baked sub with Peri Peri, BBQ, or owner-configured options.',
    sauceOptions: ['Peri Peri', 'BBQ', 'Chipotle Mayo', 'Mint Herb'],
    prepOptions: ['Multigrain Roll', 'Toasted Garlic Bread'],
  },
  {
    id: 'egg-subs',
    name: 'Egg Subs',
    price: 129,
    category: 'Subs',
    diet: 'nonveg',
    bestseller: false,
    custom: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBsGi76YNV-D_GhYm1iOv4F_g1S92APPtferZiIztEeWN2b59NAAmXgz4n58aqaMy47vYW9FLbgsaoQx4MqlU6A7vyP97zPiZy3Dxh1_QMcBk-1thzTzvQBwlRjfsVdPsMnelZIGYK5SWjpxyhFO4btC0bxEEQG_j973i48bSB08maZoiS1m1mKKlBnZv0iAEIMYlel4UMnFuq40xM-u-fuzp7E5hbJ0rb78RnJ7gjqJuDT',
    desc: 'Freshly baked sub with spiced eggs, crisp veggies, and Peri Peri or BBQ sauce.',
    sauceOptions: ['Peri Peri', 'BBQ', 'Classic Pepper'],
    prepOptions: ['Multigrain Roll', 'Soft White Roll'],
  },
  {
    id: 'cottage-subs',
    name: 'Cottage Subs',
    price: 129,
    category: 'Subs',
    diet: 'veg',
    bestseller: false,
    custom: true,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCEX9NMy_WDkYpCU_xceTQPhWMpI3eJkHWtHiadf-z947P0h7UR-qVihnwJqUsCv_klCipa2YTUBCNgzTIThwtMZQfAghtQBxZcf2nn6GMUWAu4yFJd6sFNqe3bQQYb8ENJgYL6mgXENvCE2m79IThnmCJrzFASskBv44FK_9oScuZSonuhwA_D7p_iYY2JVce7N84nfjft5YRqdhEcQHaSMi1Qy2Tbt_vYqOsaP5ArvEkrFCurUA',
    desc: 'Warm sub stuffed with grilled cottage cheese and Peri Peri or BBQ sauce.',
    sauceOptions: ['Peri Peri', 'BBQ', 'Sweet Onion'],
    prepOptions: ['Multigrain Roll', 'Toasted Oregano Roll'],
  },
  {
    id: 'watermelon-thunder',
    name: 'Water Melon Thunder',
    price: 99,
    category: 'Beverages',
    diet: 'veg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAipsPJwHd6qHD9SFCk0ce8veOXFw8wGFm7UKdw1aDjpJUMoJjN7IPpj-QG7bxHS-KiM0yi1b5Snux2J4ol-XtNvQIje1CFNmunF752M5mwtwQcYoeZC9yhQ-fJS_pAlyqxmkbp7sJLL3Iefx9UfCXbV6lPlHiJwfRbGKzmEJlaXbP6v8XCfBW6lJhtCWEkucQ1Rp8YsFaJLM0DfKH8lSGb7uRum4-91de5cvQ3257HhHQSMzK_42SsyEzFEpE',
    desc: 'Chilled, freshly pressed watermelon refreshment.',
  },
  {
    id: 'tropical-fruit-medley',
    name: 'Tropical Fruit Medley',
    price: 99,
    category: 'Fruit Bowls',
    diet: 'veg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA-tW_MXciJnfK3Yi2HXpkVShyCYKpuMGYz2pykcU4i9yV12O1GBEtrfadaKMqkx68kDlkuiBPKLKaM4JBy92TU5_y-7qT7KmNwKyXwtz7GGgKon5qlq7ghPLd4ABfhf0hKp1uGcMS3CTApQ8qBNp5RUdkcz-4Mtu0-5whTQZ5jiYFnvVJx5YD9ntmX18fm5jnXiEW8-0eSJ4HHi9eWBXUZeHdO9WyFDfDQzb6c6WLyUuCX3jI49dxfmy5Sn5zZcg',
    desc: 'A refreshing mix of colourful seasonal fruits.',
  },
  {
    id: 'tiramisu',
    name: 'Tiramisu',
    price: 120,
    category: 'Desserts',
    diet: 'veg',
    bestseller: false,
    custom: false,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrB6b3GaDbwaJn7q7pYsA4NU74-iVNbQtCxdBak3ECcNQqqstkbLu5RNJdMG2d0qEXiqiihMSTPHoh8SExlAfeBG9s8L7aMOOFmWRSv2is32s4z1EBdfBMrUSWZp8uxD5Fk6i_9wnmQL3_pRKZcfc2xpTwHt2ALOpc_oc3FFglSzpBUPyX5XNgKaYzWtrMiuARzO3R1cjycrzqrhLIxYIDhaUvKKoEWBYcJMmglH5dgVyRLwZNL16A',
    desc: 'Classic layered café tiramisu dusted with cocoa.',
  },
];

export const DELIVERY_AREAS: DeliveryArea[] = [
  { id: 'indiranagar', name: 'Indiranagar', city: 'Bengaluru', eta: '20–25 min', fee: 0, minOrder: 149 },
  { id: 'koramangala', name: 'Koramangala', city: 'Bengaluru', eta: '25–30 min', fee: 20, minOrder: 199 },
  { id: 'domlur', name: 'Domlur', city: 'Bengaluru', eta: '15–20 min', fee: 0, minOrder: 149 },
  { id: 'ulsoor', name: 'Ulsoor', city: 'Bengaluru', eta: '25–30 min', fee: 20, minOrder: 199 },
  { id: 'hsr-layout', name: 'HSR Layout', city: 'Bengaluru', eta: '30–35 min', fee: 30, minOrder: 249 },
  { id: 'mg-road', name: 'MG Road', city: 'Bengaluru', eta: '25–35 min', fee: 25, minOrder: 199 },
];

export const HOMEPAGE_BESTSELLER_IDS = [
  'chicken-rice-bowl',
  'cottage-rice-bowl',
  'banana-beast',
  'cottage-sandwich',
];

export const FREE_DELIVERY_THRESHOLD = 299;

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}
