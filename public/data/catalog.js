const teaVariants = [
  {"id": "800", "price": 200, "portion": "800 мл"},
  {"id": "1200", "price": 240, "portion": "1 200 мл"}
];

const provenceCatalog = [
  {
    "id": "main",
    "label": "Основное",
    "title": "Основное меню",
    "pdf": "menus/main.pdf",
    "sections": [
      {
        "id": "soups",
        "title": "Первые блюда",
        "note": "Готовятся в ограниченном количестве. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "borsch",
            "name": "Борщ",
            "variants": [
              {"id": "standard", "price": 160, "portion": "300 г"}
            ]
          },
          {
            "id": "solyanka",
            "name": "Солянка",
            "variants": [
              {"id": "standard", "price": 190, "portion": "300 г"}
            ]
          },
          {
            "id": "shchi",
            "name": "Щи",
            "variants": [
              {"id": "standard", "price": 150, "portion": "300 г"}
            ]
          },
          {
            "id": "salmon-soup",
            "name": "Уха из лосося",
            "variants": [
              {"id": "standard", "price": 200, "portion": "300 г"}
            ]
          },
          {
            "id": "pea-soup",
            "name": "Гороховый суп с копчёностями",
            "variants": [
              {"id": "standard", "price": 160, "portion": "300 г"}
            ]
          },
          {
            "id": "chicken-broth",
            "name": "Куриный бульон с яйцом и луком",
            "variants": [
              {"id": "standard", "price": 140, "portion": "300 г"}
            ]
          },
          {
            "id": "okroshka",
            "name": "Окрошка на кефире",
            "variants": [
              {"id": "standard", "price": 170, "portion": "300 г"}
            ]
          }
        ]
      },
      {
        "id": "salads",
        "title": "Салаты",
        "note": "Готовятся в ограниченном количестве. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "vitamin",
            "name": "Витаминный",
            "description": "Капуста, огурец, морковь, специи",
            "variants": [
              {"id": "standard", "price": 120, "portion": "100 г"}
            ]
          },
          {
            "id": "olivier",
            "name": "Оливье",
            "description": "Картофель, колбаса, огурец свежий, огурец маринованный, горошек, майонез, зелень",
            "variants": [
              {"id": "standard", "price": 180, "portion": "150 г"}
            ]
          },
          {
            "id": "greek",
            "name": "Греческий",
            "description": "Помидор, огурец, лук красный, перец сладкий, сыр «Сиртаки», масло оливковое, орегано, листья салата, оливки",
            "variants": [
              {"id": "standard", "price": 280, "portion": "150 г"}
            ]
          },
          {
            "id": "caesar-chicken",
            "name": "Цезарь с курицей",
            "description": "Салат «айсберг», соус, помидор, сухари, сыр твёрдый, курица",
            "variants": [
              {"id": "standard", "price": 360, "portion": "200 г"}
            ]
          },
          {
            "id": "caesar-shrimp",
            "name": "Цезарь с креветкой",
            "description": "Салат «айсберг», креветки, соус, помидор, сухари, сыр твёрдый",
            "variants": [
              {"id": "standard", "price": 400, "portion": "200 г"}
            ]
          },
          {
            "id": "mimosa",
            "name": "Мимоза из лосося",
            "description": "Лосось, морковь, сыр, яйцо, майонез",
            "variants": [
              {"id": "standard", "price": 220, "portion": "150 г"}
            ]
          },
          {
            "id": "vinaigrette",
            "name": "Винегрет",
            "description": "Картофель, свёкла, морковь, огурец, консервированный горошек, капуста квашеная",
            "variants": [
              {"id": "standard", "price": 160, "portion": "150 г"}
            ]
          },
          {
            "id": "ham-salad",
            "name": "Коктейль с ветчиной и сыром",
            "description": "Ветчина, огурец свежий, яйцо, сыр, майонез, сметана, перец сладкий",
            "variants": [
              {"id": "standard", "price": 280, "portion": "150 г"}
            ]
          },
          {
            "id": "herring",
            "name": "Сельдь под шубой",
            "description": "Свёкла, морковь, яйцо, лук, сельдь, картофель",
            "variants": [
              {"id": "standard", "price": 200, "portion": "150 г"}
            ]
          },
          {
            "id": "salmon-poke",
            "name": "Поке с лососем",
            "description": "Рис, огурец, авокадо, чука, лосось, соус унаги, ореховый соус, кунжут, лист нори",
            "variants": [
              {"id": "standard", "price": 420, "portion": "350 г"}
            ]
          },
          {
            "id": "shrimp-poke",
            "name": "Поке с креветкой",
            "description": "Рис, огурец, авокадо, чука, креветка, соус унаги, ореховый соус, кунжут, лист нори",
            "variants": [
              {"id": "standard", "price": 470, "portion": "350 г"}
            ]
          },
          {
            "id": "forest-glade-salad",
            "name": "Салат «Лесная полянка»",
            "description": "Картофель, курица, морковь, огурец маринованный, яйцо, майонез, опята, зелень",
            "variants": [
              {"id": "standard", "price": 250, "portion": "150 г"}
            ]
          },
          {
            "id": "meat-salad",
            "name": "Салат мясной",
            "description": "Картофель, свинина, морковь, огурец свежий, горошек, майонез, зелень",
            "variants": [
              {"id": "standard", "price": 200, "portion": "150 г"}
            ]
          },
          {
            "id": "fantasy-salad",
            "name": "Салат «Фантазия»",
            "description": "Морковь, сыр, фасоль, чеснок, майонез, сухарики",
            "variants": [
              {"id": "standard", "price": 180, "portion": "150 г"}
            ]
          }
        ]
      },
      {
        "id": "hot",
        "title": "Горячие блюда",
        "note": "Готовятся в ограниченном количестве. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "schnitzel",
            "name": "Шницель мясной",
            "description": "Свинина, панировочные сухари, специи",
            "variants": [
              {"id": "standard", "price": 220, "portion": "100 г"}
            ]
          },
          {
            "id": "french-pork",
            "name": "Мясо по-французски",
            "description": "Шампиньоны маринованные, свинина, лук, помидор, сыр, майонез",
            "variants": [
              {"id": "standard", "price": 230, "portion": "150 г"}
            ]
          },
          {
            "id": "house-cutlet",
            "name": "Котлета домашняя",
            "description": "Свинина, говядина, специи",
            "variants": [
              {"id": "standard", "price": 220, "portion": "100 г"}
            ]
          },
          {
            "id": "fish-cutlet",
            "name": "Котлета рыбная",
            "description": "Треска, специи",
            "variants": [
              {"id": "standard", "price": 180, "portion": "80 г"}
            ]
          },
          {
            "id": "fried-fish",
            "name": "Рыба жареная",
            "description": "Треска, специи",
            "variants": [
              {"id": "standard", "price": 220, "portion": "100 г"}
            ]
          },
          {
            "id": "homestyle-fish",
            "name": "Рыба по-домашнему",
            "description": "Треска, лук, морковь, помидор, сыр, майонез",
            "variants": [
              {"id": "standard", "price": 220, "portion": "100 г"}
            ]
          },
          {
            "id": "chicken-ham",
            "name": "Курочка с ветчиной",
            "description": "Курица, ветчина, сыр, майонез",
            "variants": [
              {"id": "standard", "price": 210, "portion": "150 г"}
            ]
          },
          {
            "id": "chicken-egg",
            "name": "Филе куриное в яйце",
            "description": "Курица, яйцо, специи",
            "variants": [
              {"id": "standard", "price": 190, "portion": "100 г"}
            ]
          },
          {
            "id": "chicken-smak",
            "name": "Филе куриное «Смак»",
            "description": "Курица, сыр, панировка",
            "variants": [
              {"id": "standard", "price": 230, "portion": "150 г"}
            ]
          },
          {
            "id": "chicken-vegetables",
            "name": "Курочка под овощами",
            "description": "Курица, лук, морковь, помидор, майонез, сыр",
            "variants": [
              {"id": "standard", "price": 210, "portion": "150 г"}
            ]
          },
          {
            "id": "ladoga-cutlet",
            "name": "Котлета «Ладожская»",
            "description": "Свинина, курица, специи",
            "variants": [
              {"id": "standard", "price": 180, "portion": "80 г"}
            ]
          },
          {
            "id": "carbonara",
            "name": "Паста «Карбонара»",
            "description": "Лапша, бекон, пармезан, лук, сливки, чеснок, помидоры черри",
            "variants": [
              {"id": "standard", "price": 400, "portion": "250 г"}
            ]
          },
          {
            "id": "chicken-pasta",
            "name": "Паста с курицей",
            "description": "Лапша, курица, пармезан, лук, сливки, чеснок, помидоры черри",
            "variants": [
              {"id": "standard", "price": 380, "portion": "250 г"}
            ]
          },
          {
            "id": "mushroom-pasta",
            "name": "Паста с грибами",
            "description": "Лапша-гнёзда, грибы, пармезан, лук, сливки, чеснок, помидоры черри",
            "variants": [
              {"id": "standard", "price": 440, "portion": "250 г"}
            ]
          },
          {
            "id": "pelmeni",
            "name": "Пельмени",
            "description": "Тесто, курица, свинина, специи",
            "variants": [
              {"id": "standard", "price": 200, "portion": "250 г"}
            ]
          },
          {
            "id": "cabbage-rolls",
            "name": "Голубцы",
            "description": "Капуста, специи, курица, свинина",
            "variants": [
              {"id": "standard", "price": 300, "portion": "2 шт."}
            ]
          }
        ]
      },
      {
        "id": "sides",
        "title": "Гарниры",
        "note": "Готовятся в ограниченном количестве. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "mashed-potato",
            "name": "Пюре картофельное",
            "variants": [
              {"id": "standard", "price": 90, "portion": "150 г"}
            ]
          },
          {
            "id": "macaroni",
            "name": "Макароны",
            "variants": [
              {"id": "standard", "price": 90, "portion": "150 г"}
            ]
          },
          {
            "id": "buckwheat",
            "name": "Гречка",
            "variants": [
              {"id": "standard", "price": 90, "portion": "150 г"}
            ]
          },
          {
            "id": "rice",
            "name": "Рис",
            "variants": [
              {"id": "standard", "price": 90, "portion": "150 г"}
            ]
          }
        ]
      },
      {
        "id": "fast-food",
        "title": "Фаст-фуд",
        "dishes": [
          {
            "id": "cheese-hot-dog",
            "name": "Хот-дог сырный",
            "description": "Сосиска гриль, пшеничная булочка, сыр чеддер, горчица, томатный соус, сырный соус, хрустящий лук",
            "variants": [
              {"id": "standard", "price": 269, "portion": "1 шт."}
            ]
          },
          {
            "id": "fresh-hot-dog",
            "name": "Хот-дог фреш",
            "description": "Сосиска гриль, пшеничная булочка, пекинская капуста, хрустящий лук, горчица, томатный соус, гамбургер",
            "variants": [
              {"id": "standard", "price": 279, "portion": "1 шт."}
            ]
          },
          {
            "id": "chili-hot-dog",
            "name": "Хот-дог сладкий чили",
            "description": "Сосиска гриль, пшеничная булочка, пекинская капуста, пикантная пепперони, фирменный соус тейси, барбекю, соус сладкий чили, хрустящий лук",
            "variants": [
              {"id": "standard", "price": 289, "portion": "1 шт."}
            ]
          },
          {
            "id": "classic-hot-dog",
            "name": "Хот-дог классик",
            "description": "Сосиска гриль, пшеничная булочка, маринованные огурцы, горчица, томатный соус, кисло-сладкий, хрустящий лук",
            "variants": [
              {"id": "standard", "price": 289, "portion": "1 шт."}
            ]
          },
          {
            "id": "plate-shawarma",
            "name": "Шаверма на тарелке",
            "description": "Огурец, помидор, картофель фри, лук, капуста пекинская, морковь по-корейски, курица, соус",
            "variants": [
              {"id": "standard", "price": 449, "portion": "1 шт."}
            ]
          },
          {
            "id": "classic-shawarma",
            "name": "Шаверма классическая",
            "description": "Лаваш, курица, соус, огурец, помидор, лук",
            "variants": [
              {"id": "standard", "price": 289, "portion": "300 г"}
            ]
          },
          {
            "id": "spicy-shawarma",
            "name": "Шаверма острая",
            "description": "Лаваш, курица, соус, острый соус, огурец, помидор, лук, морковь по-корейски",
            "variants": [
              {"id": "standard", "price": 309, "portion": "350 г"}
            ]
          },
          {
            "id": "european-shawarma",
            "name": "Шаверма по-европейски",
            "description": "Лаваш, курица, соус, огурец, помидор, лук, капуста пекинская, перец болгарский, сыр",
            "variants": [
              {"id": "standard", "price": 349, "portion": "350 г"}
            ]
          },
          {
            "id": "royal-shawarma",
            "name": "Шаверма царская",
            "description": "Лаваш, курица, соус, огурец маринованный, помидор, капуста пекинская, перец болгарский, сыр, ветчина",
            "variants": [
              {"id": "standard", "price": 379, "portion": "400 г"}
            ]
          },
          {
            "id": "cheese-shawarma",
            "name": "Шаверма сырная",
            "description": "Лаваш, курица, соус, огурец, помидор, лук, сыр",
            "variants": [
              {"id": "standard", "price": 309, "portion": "350 г"}
            ]
          },
          {
            "id": "beef-roll",
            "name": "Beef ролл",
            "description": "Лаваш, котлета, салат «айсберг», помидор, лук красный, сыр, соус чесночный",
            "variants": [
              {"id": "standard", "price": 329, "portion": "250 г"}
            ]
          },
          {
            "id": "caesar-roll",
            "name": "Цезарь ролл",
            "description": "Лаваш, курица, соус, огурец маринованный, помидор, лук, капуста пекинская, сыр",
            "variants": [
              {"id": "standard", "price": 349, "portion": "350 г"}
            ]
          },
          {
            "id": "chicken-burger",
            "name": "Чикен бургер",
            "description": "Куриная котлета в панировке, помидор, салат «айсберг», сырный соус, кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 269, "portion": "1 шт."}
            ]
          },
          {
            "id": "cheeseburger",
            "name": "Чизбургер",
            "description": "Говяжий бифштекс, маринованный огурец, сыр чеддер, сухой лук, барбекю соус, кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 289, "portion": "1 шт."}
            ]
          },
          {
            "id": "fresh-chicken-burger",
            "name": "Чикен фреш",
            "description": "Куриная котлета в панировке, помидор, салат «айсберг», сыр чеддер, сырный соус, томатный соус, кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 299, "portion": "1 шт."}
            ]
          },
          {
            "id": "big-fresh",
            "name": "Биг фреш",
            "description": "Говяжий бифштекс, огурец, помидор, красный лук, салат «айсберг», томатный соус, кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 399, "portion": "1 шт."}
            ]
          },
          {
            "id": "big-cheese",
            "name": "Биг чиз",
            "description": "Бифштекс на гриле, сыр чеддер, маринованные огурцы, красный лук, помидор, салат «айсберг», горчица, томатный соус",
            "variants": [
              {"id": "standard", "price": 419, "portion": "1 шт."}
            ]
          },
          {
            "id": "korean-burger",
            "name": "Корейский бургер",
            "description": "Бифштекс на гриле, морковь по-корейски, помидор, салат «айсберг», чесночный соус, кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 459, "portion": "1 шт."}
            ]
          },
          {
            "id": "mega-fries",
            "name": "Мега фри",
            "description": "Бифштекс на гриле, картофель фри, маринованный огурец, помидор, салат «айсберг», сыр чеддер, кисло-сладкий соус, томатный соус, сырный соус",
            "variants": [
              {"id": "standard", "price": 469, "portion": "1 шт."}
            ]
          },
          {
            "id": "nuggets",
            "name": "Наггетсы",
            "variants": [
              {"id": "standard", "price": 209, "portion": "6 шт."}
            ]
          },
          {
            "id": "cheese-sticks",
            "name": "Сырные палочки",
            "variants": [
              {"id": "standard", "price": 279, "portion": "5 шт."}
            ]
          },
          {
            "id": "fries",
            "name": "Картошка фри",
            "variants": [
              {"id": "mini", "price": 139, "portion": "80 г", "label": "Mini"},
              {"id": "max", "price": 219, "portion": "150 г", "label": "Max"}
            ]
          },
          {
            "id": "potato-wedges",
            "name": "Дольки по-деревенски",
            "variants": [
              {"id": "standard", "price": 269, "portion": "150 г"}
            ]
          },
          {
            "id": "sauces",
            "name": "Соусы в ассортименте",
            "variants": [
              {"id": "garlic", "price": 60, "label": "Чесночный"},
              {"id": "cheese", "price": 60, "label": "Сырный"},
              {"id": "barbecue", "price": 60, "label": "Барбекю"},
              {"id": "tomato", "price": 60, "label": "Томатный"},
              {"id": "sweet-and-sour", "price": 60, "label": "Кисло-сладкий"}
            ]
          }
        ]
      },
      {
        "id": "pizza",
        "title": "Пицца",
        "note": "Готовятся под заказ. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "assorted",
            "name": "Ассорти",
            "description": "Микс в одной пицце",
            "variants": [
              {"id": "standard", "price": 780, "portion": "600 г"}
            ]
          },
          {
            "id": "three-cheese",
            "name": "Три сыра",
            "description": "Тесто, соус, зелень, адыгейский сыр, сыр моцарелла, соус сырный",
            "variants": [
              {"id": "standard", "price": 630, "portion": "600 г"}
            ]
          },
          {
            "id": "provence",
            "name": "Прованс",
            "description": "Тесто, соус, ветчина, салями, курица, помидор, перец болгарский, зелень, лук, оливки, сыр",
            "variants": [
              {"id": "standard", "price": 780, "portion": "600 г"}
            ]
          },
          {
            "id": "pepperoni",
            "name": "Пепперони",
            "description": "Тесто, соус, сыр моцарелла, помидор, пепперони",
            "variants": [
              {"id": "standard", "price": 650, "portion": "600 г"}
            ]
          },
          {
            "id": "homestyle",
            "name": "Домашняя",
            "description": "Тесто, соус, ветчина, салями, шампиньоны, помидоры, зелень, лук, оливки, сыр",
            "variants": [
              {"id": "standard", "price": 650, "portion": "600 г"}
            ]
          },
          {
            "id": "country",
            "name": "Деревенская",
            "description": "Тесто, соус, сыр, салями, огурец, ветчина, помидоры",
            "variants": [
              {"id": "standard", "price": 700, "portion": "600 г"}
            ]
          },
          {
            "id": "hawaiian",
            "name": "Гавайская",
            "description": "Тесто, соус, сыр, курица, ананас",
            "variants": [
              {"id": "standard", "price": 700, "portion": "600 г"}
            ]
          },
          {
            "id": "tender",
            "name": "Нежная",
            "description": "Тесто, соус, сыр адыгейский, курица, перец болгарский, зелень, сыр моцарелла",
            "variants": [
              {"id": "standard", "price": 650, "portion": "600 г"}
            ]
          }
        ]
      },
      {
        "id": "pies",
        "title": "Пироги",
        "note": "Готовятся под заказ. Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "ossetian-pies",
            "name": "Осетинские пироги",
            "variants": [
              {"id": "standard", "price": 800}
            ]
          },
          {
            "id": "sweet-pies",
            "name": "Сладкие пироги",
            "variants": [
              {"id": "standard", "price": 750, "portion": "1 000 г"}
            ]
          }
        ]
      },
      {
        "id": "desserts",
        "title": "Десерты",
        "note": "Уточняйте по наличию у администратора.",
        "dishes": [
          {
            "id": "pancakes",
            "name": "Блинчики",
            "variants": [
              {"id": "standard", "price": 100, "portion": "2 шт."}
            ]
          },
          {
            "id": "meat-pancakes",
            "name": "Блинчики с мясом",
            "description": "Со сметаной",
            "variants": [
              {"id": "standard", "price": 200, "portion": "2 шт."}
            ]
          },
          {
            "id": "assortment",
            "name": "Десерты в ассортименте",
            "variants": [
              {"id": "strudel", "price": 100, "portion": "1 шт.", "label": "Штрудель", "minimum": true},
              {"id": "cheesecake", "price": 100, "portion": "1 шт.", "label": "Чизкейк", "minimum": true},
              {"id": "trifle", "price": 100, "portion": "1 шт.", "label": "Трейфл", "minimum": true},
              {"id": "meringue-roll", "price": 100, "portion": "1 шт.", "label": "Меренговый рулет", "minimum": true},
              {"id": "donut", "price": 100, "portion": "1 шт.", "label": "Донат", "minimum": true},
              {"id": "tartlet", "price": 100, "portion": "1 шт.", "label": "Тарталетка", "minimum": true}
            ]
          },
          {
            "id": "ice-cream",
            "name": "Мороженое",
            "variants": [
              {"id": "standard", "price": 90, "portion": "1 шарик"}
            ]
          }
        ]
      },
      {
        "id": "tea",
        "title": "Чайная карта",
        "note": "Готовятся по заказу. Уточняйте по наличию у администратора.",
        "collections": [
          {
            "id": "winter-tea",
            "title": "Зимняя коллекция",
            "compact": true,
            "dishes": [
              {
                "id": "citrus-detox",
                "name": "Цитрусовый детокс",
                "description": "Апельсин, лимон, мандарин, имбирь, мёд, чай",
                "photo": "assets/images/menu/main/tea/winter/citrus-detox/photo",
                "variants": teaVariants
              },
              {
                "id": "lingonberry",
                "name": "Брусничный щербет",
                "description": "Чабрец, мята, лимон, яблоко, брусника, мёд, чай",
                "photo": "assets/images/menu/main/tea/winter/lingonberry-sherbet/photo",
                "variants": teaVariants
              },
              {
                "id": "red-berry",
                "name": "Красная ягодка",
                "description": "Смородина, клубника, лимон, каркаде, сахар",
                "photo": "assets/images/menu/main/tea/winter/red-berry/photo",
                "mirrorPhoto": true,
                "variants": teaVariants
              },
              {
                "id": "pine-sea-buckthorn",
                "name": "Хвойная облепиха",
                "description": "Облепиха, хвоя, мята, апельсин, корица, чай, мёд",
                "photo": "assets/images/menu/main/tea/winter/pine-sea-buckthorn/photo",
                "variants": teaVariants
              },
              {
                "id": "spiced-pear",
                "name": "Пряная груша",
                "description": "Груша, бадьян, корица, гвоздика, ваниль, сахар, чай",
                "photo": "assets/images/menu/main/tea/winter/spiced-pear/photo",
                "variants": teaVariants
              }
            ]
          },
          {
            "id": "main-tea",
            "title": "Основная коллекция",
            "dishes": [
              {
                "id": "sweet-raspberry",
                "name": "Сладкая малина",
                "description": "Малина, апельсин, лимон, мята, чай, сахар",
                "variants": teaVariants
              },
              {
                "id": "cherry",
                "name": "Вишнёвый десерт",
                "description": "Вишня, яблоко, корица, миндаль, чёрный чай, мёд",
                "variants": teaVariants
              },
              {
                "id": "blueberry-lavender",
                "name": "Черничная лаванда",
                "description": "Черника, яблоко, лимон, лаванда, зелёный чай, мёд",
                "variants": teaVariants
              },
              {
                "id": "pear-punch",
                "name": "Грушевый пунш",
                "description": "Груша, бадьян, лимон, чай",
                "variants": teaVariants
              },
              {
                "id": "tea-bag",
                "name": "Чай пакетированный",
                "variants": teaVariants
              }
            ]
          }
        ]
      },
      {
        "id": "coffee",
        "title": "Кофейная карта",
        "dishes": [
          {
            "id": "espresso",
            "name": "Эспрессо",
            "variants": [
              {"id": "standard", "price": 90, "portion": "80 мл"}
            ]
          },
          {
            "id": "americano",
            "name": "Американо",
            "variants": [
              {"id": "standard", "price": 90, "portion": "200 мл"}
            ]
          },
          {
            "id": "cappuccino",
            "name": "Капучино",
            "variants": [
              {"id": "200", "price": 100, "portion": "200 мл"},
              {"id": "300", "price": 120, "portion": "300 мл"}
            ]
          },
          {
            "id": "mochaccino",
            "name": "Мокачино",
            "variants": [
              {"id": "standard", "price": 140, "portion": "300 мл"}
            ]
          },
          {
            "id": "latte",
            "name": "Латте",
            "variants": [
              {"id": "standard", "price": 140, "portion": "300 мл"}
            ]
          },
          {
            "id": "toppings",
            "name": "Топинги в ассортименте",
            "variants": [
              {"id": "standard", "price": 50}
            ]
          }
        ]
      },
      {
        "id": "drinks",
        "title": "Напитки",
        "dishes": [
          {
            "id": "milkshake",
            "name": "Молочный коктейль",
            "variants": [
              {"id": "standard", "price": 200, "portion": "400 мл"}
            ]
          },
          {
            "id": "mors",
            "name": "Домашний морс",
            "variants": [
              {"id": "standard", "price": 60, "portion": "250 мл"}
            ]
          },
          {
            "id": "juice",
            "name": "Сок",
            "variants": [
              {"id": "standard", "price": 60, "portion": "250 мл"}
            ]
          },
          {
            "id": "compote",
            "name": "Домашний компот",
            "variants": [
              {"id": "standard", "price": 60, "portion": "250 мл"}
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "sushi",
    "label": "Суши",
    "title": "Японская коллекция",
    "pdf": "menus/sushi.pdf",
    "sections": [
      {
        "id": "sets",
        "title": "Сеты",
        "dishes": [
          {
            "id": "x2",
            "name": "Сет Х2",
            "description": "Ролл «Филадельфия», ролл запечённый «Сяке маки», ролл запечённый «Эби маки», ролл сырные мидии",
            "photo": "assets/images/menu/sushi/sets/x2/photo",
            "variants": [
              {"id": "standard", "price": 1500, "portion": "32 шт."}
            ]
          },
          {
            "id": "friends",
            "name": "Для друзей",
            "description": "«Роллолюкс», ½ «Филадельфия», ½ «Драйв», ролл запечённый сырный, ролл «Прованс», «Аппетитный» ролл",
            "variants": [
              {"id": "standard", "price": 2600, "portion": "48 шт."}
            ]
          },
          {
            "id": "japanese-chic",
            "name": "Японский шик",
            "description": "Ролл «Филадельфия», ролл лосось терияки, ролл запечённый с креветкой, ½ «Каппа маки», ½ «Каппа маки» запечённый, ½ «Сяке маки», ½ «Сяке маки» запечённые",
            "photo": "assets/images/menu/sushi/sets/japanese-chic/photo",
            "variants": [
              {"id": "standard", "price": 1600, "portion": "40 шт."}
            ]
          },
          {
            "id": "party",
            "name": "Вечеринка",
            "description": "Ролл запечённый «Филадельфия», ролл запечённый с лососем, ролл «Фьюжн», ролл запечённый «Прованс», ролл запечённый с мидиями",
            "variants": [
              {"id": "standard", "price": 2400, "portion": "48 шт."}
            ]
          },
          {
            "id": "chicken",
            "name": "Чикен сет",
            "description": "Чикен бекон, «Нежный» ролл с курицей, вкус «Цезаря»",
            "variants": [
              {"id": "standard", "price": 1300, "portion": "24 шт."}
            ]
          },
          {
            "id": "fuji",
            "name": "Фудзи",
            "description": "Ролл «Смак», ролл «Ями», Премиум краб",
            "variants": [
              {"id": "standard", "price": 1400, "portion": "24 шт."}
            ]
          },
          {
            "id": "no-occasion",
            "name": "Без повода",
            "description": "Ролл запечённый «Прованс», ролл запечённый с лососем, ролл «Фьюжн»",
            "variants": [
              {"id": "standard", "price": 1300, "portion": "24 шт."}
            ]
          },
          {
            "id": "party-set",
            "name": "Пати сет",
            "description": "Запечённые «Сяке маки» и «Эби маки», Калифорния лосось, ролл креветка с лососем, «Цезарь» ролл, ролл «Медийный», гункан с имитацией краба",
            "variants": [
              {"id": "standard", "price": 2800, "portion": "52 шт."}
            ]
          },
          {
            "id": "mega-flavour",
            "name": "Мега-вкус",
            "description": "Запечённая Калифорния, гункан с имитацией краба, гункан «Прованс», нигири лосось, запечённый сырный, огненная креветка, запечённые мидии, креветки панко, ролл креветки с лососем",
            "variants": [
              {"id": "standard", "price": 3300, "portion": "50 шт."}
            ]
          }
        ]
      },
      {
        "id": "baked",
        "title": "Запечённые",
        "dishes": [
          {
            "id": "bonito",
            "name": "Бонито",
            "description": "Запечённый ролл в стружке тунца. Заказ по телефону с доставкой или самовывозом.",
            "photo": "assets/images/menu/sushi/baked/bonito/photo",
            "variants": [
              {"id": "standard", "label": "С курицей, лососем или крабом", "price": 490}
            ]
          },
          {
            "id": "baked-salmon",
            "name": "Запечённый с лососем",
            "description": "Сливочный сыр, огурец, лосось, соус для запекания, унаги, кунжут, нори",
            "photo": "assets/images/menu/sushi/baked/baked-salmon-crab/photo",
            "variants": [
              {"id": "standard", "price": 420}
            ]
          },
          {
            "id": "baked-crab",
            "name": "Запечённый с крабом",
            "description": "Сливочный сыр, огурец, имитация краба, соус для запекания, унаги, кунжут, нори",
            "photo": "assets/images/menu/sushi/baked/baked-salmon-crab/photo",
            "variants": [
              {"id": "standard", "price": 440}
            ]
          },
          {
            "id": "baked-california",
            "name": "Запечённая Калифорния",
            "description": "Сливочный сыр, огурец, лосось, нори, соус для запекания, унаги, масаго, кунжут",
            "variants": [
              {"id": "standard", "price": 510}
            ]
          },
          {
            "id": "mussels-roll",
            "name": "Медийный",
            "description": "Сливочный сыр, огурец, мидии, соус для запекания, унаги, кунжут, нори",
            "photo": "assets/images/menu/sushi/baked/mussels-roll/photo",
            "variants": [
              {"id": "standard", "price": 480}
            ]
          },
          {
            "id": "baked-cheese",
            "name": "Запечённый сырный",
            "description": "Сыр плавленый, салат айсберг, курица, нори, сырный соус, унаги, кунжут",
            "photo": "assets/images/menu/sushi/baked/baked-cheese/photo",
            "variants": [
              {"id": "standard", "price": 390}
            ]
          },
          {
            "id": "baked-shrimp",
            "name": "Запечённый с креветкой",
            "description": "Сливочный сыр, огурец, тигровая креветка, соус для запекания, унаги, кунжут, нори",
            "variants": [
              {"id": "standard", "price": 440}
            ]
          },
          {
            "id": "baked-tuna-shrimp",
            "name": "Запечённый с тунцом и тигровой креветкой",
            "description": "Сливочный сыр, нори, огурец, тунец, тигровая креветка, соус для запекания, унаги, кунжут",
            "variants": [
              {"id": "standard", "price": 550}
            ]
          },
          {
            "id": "baked-philadelphia",
            "name": "Запечённая Филадельфия",
            "description": "Сливочный сыр, огурец, нори, лосось, соус для запекания, унаги, кунжут",
            "photo": "assets/images/menu/sushi/baked/baked-philadelphia/photo",
            "variants": [
              {"id": "standard", "price": 520}
            ]
          },
          {
            "id": "fusion",
            "name": "Фьюжн",
            "description": "Сливочный сыр, огурец, нори, соус для запекания, унаги, кунжут, креветка, окунь, тунец",
            "photo": "assets/images/menu/sushi/baked/fusion/photo",
            "variants": [
              {"id": "standard", "price": 490}
            ]
          },
          {
            "id": "baked-eel",
            "name": "Запечённый с угрём",
            "description": "Сливочный сыр, огурец, угорь, соус для запекания, унаги, кунжут, нори",
            "variants": [
              {"id": "standard", "price": 450}
            ]
          },
          {
            "id": "baked-provence",
            "name": "Запечённый Прованс",
            "description": "Сливочный сыр, огурец, нори, курица, угорь, соус для запекания, унаги, кунжут",
            "photo": "assets/images/menu/sushi/baked/baked-provence/photo",
            "variants": [
              {"id": "standard", "price": 480}
            ]
          },
          {
            "id": "crispy-shrimp",
            "name": "Хрустящая креветка",
            "description": "Салат айсберг, креветка панко, масаго, нори, соус для запекания, унаги",
            "photo": "assets/images/menu/sushi/baked/crispy-shrimp/photo",
            "variants": [
              {"id": "standard", "price": 550}
            ]
          }
        ]
      },
      {
        "id": "cold",
        "title": "Холодные",
        "dishes": [
          {
            "id": "fresh-roll",
            "name": "Фреш ролл",
            "description": "Огурец, лосось, креветка, сливочный сыр, нори",
            "photo": "assets/images/menu/sushi/cold/fresh-roll/photo",
            "variants": [
              {"id": "standard", "price": 480}
            ]
          },
          {
            "id": "philadelphia-deluxe",
            "name": "Филадельфия люкс",
            "description": "Сливочный сыр, нори, огурец, имитация икры, лосось",
            "photo": "assets/images/menu/sushi/cold/philadelphia-deluxe/photo",
            "variants": [
              {"id": "standard", "price": 540}
            ]
          },
          {
            "id": "premium-crab",
            "name": "Премиум краб",
            "description": "Сливочный сыр, имитация краба, нори, огурец, имитация икры",
            "variants": [
              {"id": "standard", "price": 540}
            ]
          },
          {
            "id": "double-salmon",
            "name": "Филадельфия «Двойной лосось»",
            "description": "Сливочный сыр, нори, огурец, лосось",
            "photo": "assets/images/menu/sushi/cold/double-salmon/photo",
            "variants": [
              {"id": "standard", "price": 650}
            ]
          },
          {
            "id": "philadelphia",
            "name": "Филадельфия",
            "description": "Сливочный сыр, огурец, лосось, нори",
            "photo": "assets/images/menu/sushi/cold/philadelphia/photo",
            "variants": [
              {"id": "standard", "price": 500}
            ]
          },
          {
            "id": "drive",
            "name": "Драйв",
            "description": "Сливочный сыр, огурец, угорь, лосось, кунжут, нори",
            "variants": [
              {"id": "standard", "price": 580}
            ]
          },
          {
            "id": "fiery-shrimp",
            "name": "Огненная креветка",
            "description": "Сливочный сыр, огурец, тигровая креветка, соус шрирача, масаго, кунжут, нори",
            "variants": [
              {"id": "standard", "price": 450}
            ]
          },
          {
            "id": "california-salmon",
            "name": "Калифорния с лососем",
            "description": "Лосось, огурец, масаго, японский майонез, нори",
            "photo": "assets/images/menu/sushi/cold/california-salmon/photo",
            "variants": [
              {"id": "standard", "price": 540}
            ]
          },
          {
            "id": "california-shrimp",
            "name": "Калифорния с креветкой",
            "description": "Креветка, огурец, сливочный сыр, масаго, нори",
            "variants": [
              {"id": "standard", "price": 560}
            ]
          },
          {
            "id": "roll-deluxe",
            "name": "Роллолюкс",
            "description": "Огурец, лосось, тунец, масаго, соус, нори",
            "variants": [
              {"id": "standard", "price": 570}
            ]
          },
          {
            "id": "smak",
            "name": "Смак",
            "description": "Сливочный сыр, огурец, курица, нори, соус терияки",
            "photo": "assets/images/menu/sushi/cold/smak/photo",
            "variants": [
              {"id": "standard", "price": 420}
            ]
          },
          {
            "id": "salmon-teriyaki",
            "name": "Лосось терияки",
            "description": "Сливочный сыр, терияки, лосось, огурец, помидор, масаго, нори",
            "photo": "assets/images/menu/sushi/cold/salmon-teriyaki/photo",
            "variants": [
              {"id": "standard", "price": 390}
            ]
          },
          {
            "id": "yami",
            "name": "Ями",
            "description": "Сливочный сыр, лосось, нори, пекинская капуста, масаго, соус терияки",
            "photo": "assets/images/menu/sushi/cold/yami/photo",
            "variants": [
              {"id": "standard", "price": 480}
            ]
          }
        ]
      },
      {
        "id": "warm",
        "title": "Тёплые",
        "dishes": [
          {
            "id": "tempura-chicken",
            "name": "Темпура с курочкой",
            "description": "Нори, курица, сливочный сыр, панировка, унаги, кунжут",
            "photo": "assets/images/menu/sushi/warm/tempura-chicken/photo",
            "variants": [
              {"id": "standard", "price": 450}
            ]
          },
          {
            "id": "tempura-shrimp",
            "name": "Темпура с креветкой",
            "description": "Нори, креветка, сливочный сыр, панировка, унаги, кунжут",
            "photo": "assets/images/menu/sushi/warm/tempura-shrimp/photo",
            "variants": [
              {"id": "standard", "price": 490}
            ]
          },
          {
            "id": "tempura-salmon",
            "name": "Темпура с лососем",
            "description": "Нори, лосось, сливочный сыр, панировка, унаги, кунжут",
            "photo": "assets/images/menu/sushi/warm/tempura-salmon/photo",
            "variants": [
              {"id": "standard", "price": 480}
            ]
          },
          {
            "id": "tempura-crab",
            "name": "Темпура с крабом",
            "description": "Нори, имитация краба, сливочный сыр, панировка, унаги, кунжут",
            "photo": "assets/images/menu/sushi/warm/tempura-crab/photo",
            "variants": [
              {"id": "standard", "price": 470}
            ]
          },
          {
            "id": "tempura-eel",
            "name": "Темпура с угрём",
            "description": "Нори, угорь, сливочный сыр, панировка, унаги, кунжут",
            "variants": [
              {"id": "standard", "price": 510}
            ]
          }
        ]
      },
      {
        "id": "starters",
        "title": "Горячие блюда",
        "dishes": [
          {
            "id": "baked-mussels",
            "name": "Запечённые мидии",
            "variants": [
              {"id": "baking-sauce", "price": 500, "portion": "5 шт.", "label": "Под запеканским соусом"},
              {"id": "cheese-sauce", "price": 500, "portion": "5 шт.", "label": "Под сырным соусом"}
            ]
          },
          {
            "id": "panko-shrimp",
            "name": "Креветки панко",
            "description": "Кисло-сладкий соус",
            "variants": [
              {"id": "standard", "price": 490, "portion": "5 шт."}
            ]
          },
          {
            "id": "tom-yum",
            "name": "Том-ям",
            "description": "Паста том-ям, мисо-паста, грибы шиитаке, креветка, курица, кольца кальмара, сливки, специи хандаши, кунжут, помидоры черри",
            "variants": [
              {"id": "standard", "price": 500, "portion": "300 г"}
            ]
          }
        ]
      }
    ]
  }
];
