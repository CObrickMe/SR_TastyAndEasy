(() => {
    'use strict';

    const RECIPE_DETAILS = {
        'toast-egg-greens': {
            title: 'Тости з яйцем та зеленню',
            meal: 'Сніданок',
            time: 10,
            price: 45,
            desc: 'Поживний старт дня за десять хвилин із хрустким хлібом, яйцем, спеціями та свіжою зеленню.',
            ingredients: [
                'Хліб для тостів або батон — 2 скибочки',
                'Яйця курячі — 2 шт.',
                'Свіжа зелень (кріп, петрушка або зелена цибуля) — 1 пучок',
                'Твердий або кисломолочний сир — за бажанням',
                'Сіль, чорний перець, крапля олії або вершкового масла'
            ],
            steps: 'Підсушіть скибочки хліба на сухій пательні або в тостері по 1–2 хвилини з кожного боку. На тій самій пательні обсмажте яйця (окату яєчню або скрембл) протягом 3–4 хвилин, посоліть та поперчіть. Викладіть яйця на теплі тости, посипте дрібно нарізаною зеленню та подавайте.'
        },
        'noodles-veggies-sesame': {
            title: 'Локшина з овочами та кунжутом',
            meal: 'Обід',
            time: 20,
            price: 65,
            desc: 'Ароматна страва на одній сковороді з морквою, перцем, соєвим соусом і кунжутною заправкою.',
            ingredients: [
                'Локшина (пшенична, яєчна або рисова) — 150 г',
                'Морква та болгарський перець — 150 г',
                'Соєвий соус — 2 ст. л.',
                'Кунжут — 1 ч. л.',
                'Олія для смаження — 1 ст. л., дрібка часнику або імбиру'
            ],
            steps: 'Відваріть локшину згідно з інструкцією на упаковці до стану al dente та злийте воду. Паралельно наріжте моркву й перець тонкою соломкою та швидко обсмажте на розігрітій пательні з олією 5–6 хвилин. Додайте локшину до овочів, влийте соєвий соус, перемішайте на вогні ще 2 хвилини та посипте кунжутом.'
        },
        'roasted-potatoes-herbs': {
            title: 'Рум’яна картопля з травами',
            meal: 'Вечеря',
            time: 25,
            price: 50,
            desc: 'Ситна вечеря з хрусткою скоринкою, паприкою та часниковим соусом — ідеально для затишного вечора.',
            ingredients: [
                'Картопля — 350 г',
                'Часник — 2 зубчики',
                'Олія — 1,5 ст. л.',
                'Паприка, сушені трави (орегано або кріп), сіль — за смаком',
                'Свіжа зелень для подачі'
            ],
            steps: 'Наріжте очищену картоплю невеликими часточками або кубиками, щоб вона швидше приготувалася. Обсмажуйте на розігрітій пательні з олією на середньому вогні 15–18 хвилин до рум’яної скоринки. Наприкінці додайте сіль, паприку, сушені трави та подрібнений часник, прогрійте ще 2 хвилини під кришкою та посипте зеленню.'
        },
        'chicken-rice-bowl': {
            title: 'Куряче філе з рисом та овочами',
            meal: 'Обід',
            time: 25,
            price: 85,
            desc: 'Збалансований обід у контейнері з соковитою куркою, розсипчастим рисом і кукурудзою.',
            ingredients: [
                'Куряче філе — 150 г',
                'Рис (довгозернистий або басматі) — 80 г сухого',
                'Овочі (консервована кукурудза, горошок або перець) — 100 г',
                'Олія — 1 ст. л.',
                'Сіль, перець, куркума або паприка — за смаком'
            ],
            steps: 'Промийте рис, залийте водою у співвідношенні 1:2, підсоліть і варіть під кришкою на слабкому вогні 15–18 хвилин. Тим часом наріжте куряче філе невеликими шматочками, приправте спеціями та обсмажте на пательні 7–8 хвилин до золотистості. Наприкінці додайте овочі, прогрійте 2 хвилини й з’єднайте з готовим рисом.'
        },
        'cheese-quesadilla-snack': {
            title: 'Хрусткий кесадилья-сендвіч із сиром',
            meal: 'Перекус',
            time: 10,
            price: 55,
            desc: 'Швидкий гарячий перекус між парами з тягучим сиром, томатами й зеленню в підсмаженому лаваші.',
            ingredients: [
                'Тонкий лаваш або тортилья — 1 лист',
                'Твердий сир (моцарела, сулугуні або голландський) — 80 г',
                'Свіжий томат — 0,5–1 шт.',
                'Зелень (петрушка або кріп) — кілька гілочок',
                'Дрібка перцю або улюблений соус за бажанням'
            ],
            steps: 'Натріть твердий сир на крупній тертці, наріжте томат тонкими кружальцями й подрібніть зелень. Викладіть начинку на одну половину лаваша, накрийте другою половиною та злегка притисніть. Підсмажте на сухій розігрітій пательні по 2–3 хвилини з кожного боку до хрусткої скоринки й розплавленого сиру, розріжте на трикутники.'
        },
        'omelet-spinach-feta': {
            title: 'Омлет із сиром та зеленню',
            meal: 'Сніданок',
            time: 10,
            price: 48,
            desc: 'Пишний сніданок на одній пательні з яєць, творогу або бринзи й ніжної зелені.',
            ingredients: [
                'Яйця курячі — 3 шт.',
                'Сир (бринза, кисломолочний або твердий) — 40 г',
                'Шпинат або свіжа зелень — 1 жменя',
                'Молоко або вода — 2 ст. л.',
                'Олія або вершкове масло — 1 ч. л., сіль і перець'
            ],
            steps: 'Збийте яйця виделкою з молоком, дрібкою солі та перцю до однорідності. Вилийте суміш на розігріту змащену пательню та готуйте на помірному вогні 3 хвилини. Викладіть зверху шпинат або зелень і покришений сир, складіть омлет навпіл і потримайте під кришкою ще 1–2 хвилини.'
        },
        'buckwheat-mushrooms-dinner': {
            title: 'Гречка по-домашньому з овочами',
            meal: 'Вечеря',
            time: 20,
            price: 52,
            desc: 'Тепла бюджетна вечеря з гречки, обсмаженої цибулі, моркви та духмяних спецій.',
            ingredients: [
                'Гречана крупа — 90 г сухої',
                'Цибуля ріпчаста — 1 невелика шт.',
                'Морква — 1 невелика шт.',
                'Олія — 1 ст. л.',
                'Сіль, чорний перець, лавровий лист або зелень'
            ],
            steps: 'Залийте промиту гречку водою у співвідношенні 1:2, підсоліть і варіть на слабкому вогні 15 хвилин до вбирання води. Паралельно дрібно наріжте цибулю, натріть моркву та пасеруйте їх на олії 5–6 хвилин до м’якості. Перемішайте готову гречку з овочевою засмажкою та спеціями.'
        },
        'pasta-chicken-cream': {
            title: 'Паста з куркою та ніжним соусом',
            meal: 'Вечеря',
            time: 30,
            price: 78,
            desc: 'Насичена страва для великого апетиту з пасти, курячого філе, часнику й тертого сиру.',
            ingredients: [
                'Макарони з твердих сортів — 140 г',
                'Куряче філе — 120 г',
                'Твердий сир — 30 г',
                'Часник — 1 зубчик, олія — 1 ст. л.',
                'Сіль, перець, трохи води від варіння пасти (або вершків/сметани)'
            ],
            steps: 'Відваріть макарони у підсоленій воді до готовності, зберігши 3–4 ст. л. відвару. Наріжте курку смужками та обсмажте з часником 7–8 хвилин до рум’яності. Додайте відварену пасту, трохи відвару для соковитості та тертий сир, швидко перемішайте протягом 1–2 хвилин і подавайте.'
        },
        'veggie-cottage-toast': {
            title: 'Свіжі хлібці з кисломолочним сиром',
            meal: 'Перекус',
            time: 10,
            price: 38,
            desc: 'Легкий бюджетний перекус без варіння — поєднання м’якого сиру, хрустких овочів та зелені.',
            ingredients: [
                'Хлібці цільнозернові або кукурудзяні — 4 шт.',
                'Кисломолочний сир — 100 г',
                'Свіжий огірок — 1 шт.',
                'Зелень, дрібка солі та спецій — за смаком'
            ],
            steps: 'Розімніть кисломолочний сир виделкою з дрібкою солі та дрібно нарізаною зеленню (за бажанням додайте ложку йогурту чи сметани). Намастіть сирну масу на хлібці, зверху викладіть тонкі кружальця свіжого огірка та одразу подавайте.'
        }
    };

    const MENU_STORAGE_KEY = 'smachno_week_menu';
    const PLANNER_STORAGE_KEY = 'smachno_planner_state_v1';
    const DAYS_ORDER = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

    const safeStorageGet = (key) => {
        try {
            return window.localStorage.getItem(key);
        } catch (_) {
            return null;
        }
    };

    const safeStorageSet = (key, value) => {
        try {
            window.localStorage.setItem(key, value);
            return true;
        } catch (_) {
            return false;
        }
    };

    const formatRecipesCount = (count) => {
        const mod10 = count % 10;
        const mod100 = count % 100;
        let word = 'рецептів';
        if (mod10 === 1 && mod100 !== 11) {
            word = 'рецепт';
        } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) {
            word = 'рецепти';
        }
        return `${count} ${word}`;
    };

    // 1. Мобільне меню
    const initMobileMenu = () => {
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (!mobileBtn || !mobileMenu) return;

        mobileBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('hidden') === false;
            mobileBtn.setAttribute('aria-expanded', String(isOpen));
        });
    };

    // 2. Збереження страви в план (сумісно з planner.js)
    const addRecipeToPlannerStorage = (recipeId) => {
        const details = RECIPE_DETAILS[recipeId];
        if (!details) return false;

        // Оновлюємо список ID страв із каталогу
        let menuIds = [];
        const rawMenu = safeStorageGet(MENU_STORAGE_KEY);
        if (rawMenu) {
            try {
                const parsed = JSON.parse(rawMenu);
                if (Array.isArray(parsed)) {
                    menuIds = parsed.filter((id) => typeof id === 'string');
                }
            } catch (_) {
                menuIds = [];
            }
        }
        menuIds.push(recipeId);
        safeStorageSet(MENU_STORAGE_KEY, JSON.stringify(menuIds));

        // Якщо стан планувальника вже ініціалізовано, додаємо запис і туди
        const rawPlanner = safeStorageGet(PLANNER_STORAGE_KEY);
        if (rawPlanner !== null) {
            try {
                const parsedState = JSON.parse(rawPlanner);
                if (parsedState && typeof parsedState === 'object' && Array.isArray(parsedState.entries)) {
                    const nextDay = DAYS_ORDER[parsedState.entries.length % DAYS_ORDER.length];
                    parsedState.entries.push({
                        uid: `${recipeId}-cat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        recipeId,
                        day: nextDay,
                        mealType: details.meal,
                        servings: 1
                    });
                    if (!Array.isArray(parsedState.customItems)) parsedState.customItems = [];
                    if (!Array.isArray(parsedState.checkedIds)) parsedState.checkedIds = [];
                    safeStorageSet(PLANNER_STORAGE_KEY, JSON.stringify(parsedState));
                }
            } catch (_) {
                // Ігноруємо пошкоджений JSON — planner.js підхопить дані з smachno_week_menu
            }
        }

        return true;
    };

    // 3. Модальне вікно перегляду рецепта
    const initRecipeModal = () => {
        const modal = document.getElementById('recipe-modal');
        const closeBtn = document.getElementById('close-modal-btn');
        const badgeEl = document.getElementById('modal-recipe-badge');
        const titleEl = document.getElementById('modal-recipe-title');
        const descEl = document.getElementById('modal-recipe-desc');
        const ingredientsEl = document.getElementById('modal-recipe-ingredients');
        const stepsEl = document.getElementById('modal-recipe-steps');
        const priceEl = document.getElementById('modal-recipe-price');

        if (!modal || !closeBtn || !titleEl || !ingredientsEl || !stepsEl) {
            return { openById: () => {} };
        }

        const plannerLinkEl = modal.querySelector('a[href^="planner.html"]');
        let lastFocusedEl = null;

        const openModal = (recipeId) => {
            const recipe = RECIPE_DETAILS[recipeId];
            if (!recipe) return;

            lastFocusedEl = document.activeElement;

            if (badgeEl) badgeEl.textContent = `${recipe.meal} · ${recipe.time} хв`;
            titleEl.textContent = recipe.title;
            if (descEl) descEl.textContent = recipe.desc;
            stepsEl.textContent = recipe.steps;
            if (priceEl) priceEl.textContent = `~${recipe.price} грн / порція`;

            if (plannerLinkEl) {
                plannerLinkEl.setAttribute('href', `planner.html?recipe=${encodeURIComponent(recipeId)}`);
            }

            ingredientsEl.innerHTML = '';
            recipe.ingredients.forEach((itemText) => {
                const li = document.createElement('li');
                li.textContent = itemText;
                ingredientsEl.appendChild(li);
            });

            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        };

        const closeModal = () => {
            if (modal.classList.contains('hidden')) return;
            modal.classList.add('hidden');
            document.body.style.overflow = '';

            if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
                lastFocusedEl.focus();
            }
        };

        closeBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });

        return { openById: openModal };
    };

    // 4. Фільтрація, пошук, сортування та картки каталогу
    const initCatalog = () => {
        const gridEl = document.getElementById('catalog-grid');
        if (!gridEl) return;

        const cards = Array.from(gridEl.querySelectorAll('article[data-recipe-id]'));
        if (cards.length === 0) return;

        // Зберігаємо початковий порядок для сортування "За замовчуванням"
        cards.forEach((card, index) => {
            card.dataset.defaultOrder = String(index);
        });

        const searchInput = document.getElementById('ingredient-search');
        const clearSearchBtn = document.getElementById('clear-search-btn');
        const timeSelect = document.getElementById('time-filter') || document.querySelector('[data-filter-time]');
        const sortSelect = document.getElementById('catalog-sort');
        const categoryBtns = Array.from(document.querySelectorAll('[data-filter-category]'));
        const ingredientBtns = Array.from(document.querySelectorAll('[data-ingredient]'));
        const resetBtn = document.getElementById('reset-filters-btn');
        const emptyResetBtn = document.getElementById('empty-reset-btn');
        const emptyStateEl = document.getElementById('catalog-empty-state');
        const countEl = document.getElementById('recipes-count');

        const filterState = {
            query: '',
            category: 'all',
            maxTime: 'all',
            ingredients: new Set(),
            sort: 'default'
        };

        const setPillActive = (btn, isActive) => {
            btn.setAttribute('aria-pressed', String(isActive));
            if (isActive) {
                btn.classList.remove('bg-background', 'hover:bg-amber-100', 'border', 'border-border', 'text-text-main');
                btn.classList.add('bg-primary', 'text-white', 'shadow-sm');
            } else {
                btn.classList.remove('bg-primary', 'text-white', 'shadow-sm');
                btn.classList.add('bg-background', 'hover:bg-amber-100', 'border', 'border-border', 'text-text-main');
            }
        };

        const updateClearSearchVisibility = () => {
            if (!clearSearchBtn || !searchInput) return;
            const hasText = searchInput.value.trim().length > 0;
            clearSearchBtn.classList.toggle('hidden', !hasText);
        };

        const applyFiltersAndSort = () => {
            const normalizedQuery = filterState.query.trim().toLowerCase();
            const maxTimeLimit = filterState.maxTime === 'all' ? Infinity : Number(filterState.maxTime);
            const selectedIngredients = Array.from(filterState.ingredients);

            const matchedCards = [];

            cards.forEach((card) => {
                const category = card.dataset.category || '';
                const cookTime = Number(card.dataset.cookTime) || 0;
                const ingredientsStr = (card.dataset.ingredients || '').toLowerCase();
                const titleText = (card.querySelector('h2')?.textContent || '').toLowerCase();
                const descText = (card.querySelector('p')?.textContent || '').toLowerCase();
                const searchableText = `${titleText} ${descText} ${ingredientsStr}`;

                const matchesCategory = filterState.category === 'all' || category === filterState.category;
                const matchesTime = cookTime <= maxTimeLimit;
                const matchesQuery = !normalizedQuery || searchableText.includes(normalizedQuery);
                const matchesTags = selectedIngredients.every((tag) => {
                    const tokens = tag.toLowerCase().split(/\s+/).filter(Boolean);
                    return tokens.some((token) => ingredientsStr.includes(token));
                });

                const isVisible = matchesCategory && matchesTime && matchesQuery && matchesTags;
                card.classList.toggle('hidden', !isVisible);

                if (isVisible) {
                    matchedCards.push(card);
                }
            });

            // Сортування усіх карток у DOM
            const sortedCards = [...cards].sort((a, b) => {
                if (filterState.sort === 'time-asc') {
                    return (Number(a.dataset.cookTime) || 0) - (Number(b.dataset.cookTime) || 0);
                }
                if (filterState.sort === 'price-asc') {
                    return (Number(a.dataset.price) || 0) - (Number(b.dataset.price) || 0);
                }
                return (Number(a.dataset.defaultOrder) || 0) - (Number(b.dataset.defaultOrder) || 0);
            });

            sortedCards.forEach((card) => gridEl.appendChild(card));

            if (countEl) {
                countEl.textContent = formatRecipesCount(matchedCards.length);
            }

            if (emptyStateEl) {
                emptyStateEl.classList.toggle('hidden', matchedCards.length > 0);
            }
        };

        const resetAllFilters = () => {
            filterState.query = '';
            filterState.category = 'all';
            filterState.maxTime = 'all';
            filterState.ingredients.clear();
            filterState.sort = 'default';

            if (searchInput) searchInput.value = '';
            if (timeSelect) timeSelect.value = 'all';
            if (sortSelect) sortSelect.value = 'default';

            categoryBtns.forEach((btn) => {
                setPillActive(btn, btn.dataset.filterCategory === 'all');
            });

            ingredientBtns.forEach((btn) => {
                setPillActive(btn, false);
            });

            updateClearSearchVisibility();
            applyFiltersAndSort();
        };

        if (searchInput) {
            searchInput.addEventListener('input', () => {
                filterState.query = searchInput.value;
                updateClearSearchVisibility();
                applyFiltersAndSort();
            });
        }

        if (clearSearchBtn && searchInput) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                filterState.query = '';
                updateClearSearchVisibility();
                applyFiltersAndSort();
                searchInput.focus();
            });
        }

        if (timeSelect) {
            timeSelect.addEventListener('change', () => {
                filterState.maxTime = timeSelect.value || 'all';
                applyFiltersAndSort();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                filterState.sort = sortSelect.value || 'default';
                applyFiltersAndSort();
            });
        }

        categoryBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const chosen = btn.dataset.filterCategory || 'all';
                filterState.category = chosen;
                categoryBtns.forEach((otherBtn) => {
                    setPillActive(otherBtn, otherBtn === btn);
                });
                applyFiltersAndSort();
            });
        });

        ingredientBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const tag = (btn.dataset.ingredient || '').trim();
                if (!tag) return;

                if (filterState.ingredients.has(tag)) {
                    filterState.ingredients.delete(tag);
                    setPillActive(btn, false);
                } else {
                    filterState.ingredients.add(tag);
                    setPillActive(btn, true);
                }
                applyFiltersAndSort();
            });
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', resetAllFilters);
        }

        if (emptyResetBtn) {
            emptyResetBtn.addEventListener('click', resetAllFilters);
        }

        const modalController = initRecipeModal();

        // Делегування кліків на картках ("Рецепт" та "+ У план")
        gridEl.addEventListener('click', (event) => {
            const openBtn = event.target.closest('[data-open-recipe]');
            if (openBtn) {
                const recipeId = openBtn.dataset.openRecipe;
                if (recipeId) modalController.openById(recipeId);
                return;
            }

            const addBtn = event.target.closest('[data-add-menu]');
            if (addBtn) {
                const recipeId = addBtn.dataset.addMenu;
                if (!recipeId || addBtn.dataset.addedFeedback === 'true') return;

                const saved = addRecipeToPlannerStorage(recipeId);
                if (!saved) return;

                const originalText = addBtn.textContent.trim();
                addBtn.dataset.addedFeedback = 'true';
                addBtn.textContent = '✓ Додано';
                addBtn.classList.remove('bg-secondary/80', 'hover:bg-secondary', 'text-text-main');
                addBtn.classList.add('bg-primary', 'text-white');

                window.setTimeout(() => {
                    addBtn.textContent = originalText;
                    addBtn.classList.remove('bg-primary', 'text-white');
                    addBtn.classList.add('bg-secondary/80', 'hover:bg-secondary', 'text-text-main');
                    delete addBtn.dataset.addedFeedback;
                }, 1400);
            }
        });

        // Якщо перехід відбувся з головної сторінки за посиланням catalog.html?recipe=...
        try {
            const recipeParam = new URLSearchParams(window.location.search).get('recipe');
            if (recipeParam && RECIPE_DETAILS[recipeParam]) {
                modalController.openById(recipeParam);
            }
        } catch (_) {
            // Ігноруємо помилки парсингу URL
        }

        updateClearSearchVisibility();
        applyFiltersAndSort();
    };

    const bootstrap = () => {
        initMobileMenu();
        initCatalog();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }
})();