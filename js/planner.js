(() => {
    'use strict';

    const RECIPES = {
        'toast-egg-greens': {
            title: 'Тости з яйцем та зеленню',
            price: 45,
            meal: 'Сніданок',
            items: [
                { name: 'Хліб', qty: 2, unit: 'скиб.', price: 10 },
                { name: 'Яйця', qty: 2, unit: 'шт.', price: 16 },
                { name: 'Зелень', qty: 1, unit: 'пуч.', price: 19 }
            ]
        },
        'omelet-spinach-feta': {
            title: 'Омлет із сиром та зеленню',
            price: 48,
            meal: 'Сніданок',
            items: [
                { name: 'Яйця', qty: 3, unit: 'шт.', price: 24 },
                { name: 'Сир / бринза', qty: 40, unit: 'г', price: 16 },
                { name: 'Зелень', qty: 1, unit: 'пуч.', price: 8 }
            ]
        },
        'noodles-veggies-sesame': {
            title: 'Локшина з овочами та кунжутом',
            price: 65,
            meal: 'Обід',
            items: [
                { name: 'Локшина', qty: 150, unit: 'г', price: 25 },
                { name: 'Морква і перець', qty: 150, unit: 'г', price: 24 },
                { name: 'Соєвий соус і кунжут', qty: 1, unit: 'порц.', price: 16 }
            ]
        },
        'chicken-rice-bowl': {
            title: 'Куряче філе з рисом та овочами',
            price: 85,
            meal: 'Обід',
            items: [
                { name: 'Куряче філе', qty: 150, unit: 'г', price: 45 },
                { name: 'Рис', qty: 80, unit: 'г', price: 15 },
                { name: 'Овочі / кукурудза', qty: 100, unit: 'г', price: 25 }
            ]
        },
        'roasted-potatoes-herbs': {
            title: 'Рум’яна картопля з травами',
            price: 50,
            meal: 'Вечеря',
            items: [
                { name: 'Картопля', qty: 350, unit: 'г', price: 22 },
                { name: 'Часник і спеції', qty: 1, unit: 'наб.', price: 14 },
                { name: 'Олія і зелень', qty: 1, unit: 'порц.', price: 14 }
            ]
        },
        'buckwheat-mushrooms-dinner': {
            title: 'Гречка по-домашньому з овочами',
            price: 52,
            meal: 'Вечеря',
            items: [
                { name: 'Гречка', qty: 90, unit: 'г', price: 20 },
                { name: 'Цибуля і морква', qty: 150, unit: 'г', price: 18 },
                { name: 'Спеції та олія', qty: 1, unit: 'порц.', price: 14 }
            ]
        },
        'pasta-chicken-cream': {
            title: 'Паста з куркою та ніжним соусом',
            price: 78,
            meal: 'Вечеря',
            items: [
                { name: 'Макарони', qty: 140, unit: 'г', price: 22 },
                { name: 'Куряче філе', qty: 120, unit: 'г', price: 38 },
                { name: 'Твердий сир і часник', qty: 30, unit: 'г', price: 18 }
            ]
        },
        'cheese-quesadilla-snack': {
            title: 'Хрусткий кесадилья-сендвіч із сиром',
            price: 55,
            meal: 'Перекус',
            items: [
                { name: 'Лаваш', qty: 1, unit: 'лист', price: 15 },
                { name: 'Твердий сир', qty: 80, unit: 'г', price: 26 },
                { name: 'Томат і зелень', qty: 1, unit: 'порц.', price: 14 }
            ]
        },
        'veggie-cottage-toast': {
            title: 'Свіжі хлібці з кисломолочним сиром',
            price: 38,
            meal: 'Перекус',
            items: [
                { name: 'Хлібці', qty: 4, unit: 'шт.', price: 10 },
                { name: 'Кисломолочний сир', qty: 100, unit: 'г', price: 18 },
                { name: 'Огірок і зелень', qty: 1, unit: 'порц.', price: 10 }
            ]
        }
    };

    const DAYS = {
        mon: 'Понеділок',
        tue: 'Вівторок',
        wed: 'Середа',
        thu: 'Четвер',
        fri: 'П’ятниця',
        sat: 'Субота',
        sun: 'Неділя'
    };

    const VALID_MEAL_TYPES = new Set(['Сніданок', 'Обід', 'Вечеря', 'Перекус']);
    const MIN_SERVINGS = 1;
    const MAX_SERVINGS = 12;

    const escapeHtml = (value) => {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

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
        } catch (_) {
            // Ігноруємо обмеження storage (наприклад, у приватному режимі браузера)
        }
    };

    const safeStorageRemove = (key) => {
        try {
            window.localStorage.removeItem(key);
        } catch (_) {
            // Ігноруємо обмеження storage
        }
    };

    const isValidServings = (value) => {
        return typeof value === 'number' && Number.isInteger(value) && value >= MIN_SERVINGS && value <= MAX_SERVINGS;
    };

    const formatMealsStat = (mealsCount, servingsCount) => {
        const mod10 = mealsCount % 10;
        const mod100 = mealsCount % 100;
        let word = 'страв';
        if (mod10 === 1 && mod100 !== 11) word = 'страва';
        else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) word = 'страви';
        return `${mealsCount} ${word} (${servingsCount} порц.)`;
    };

    const formatProductsStat = (count) => {
        const mod10 = count % 10;
        const mod100 = count % 100;
        let word = 'продуктів';
        if (mod10 === 1 && mod100 !== 11) word = 'продукт';
        else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) word = 'продукти';
        return `${count} ${word}`;
    };

    const sanitizeEntry = (raw, fallbackIdx) => {
        if (!raw || typeof raw !== 'object') return null;
        const recipeId = typeof raw.recipeId === 'string' ? raw.recipeId : '';
        if (!RECIPES[recipeId]) return null;

        const day = typeof raw.day === 'string' && DAYS[raw.day] ? raw.day : 'mon';
        const mealType = typeof raw.mealType === 'string' && VALID_MEAL_TYPES.has(raw.mealType)
            ? raw.mealType
            : RECIPES[recipeId].meal;
        const servings = Number(raw.servings);
        if (!isValidServings(servings)) return null;

        const uid = typeof raw.uid === 'string' && raw.uid.trim()
            ? raw.uid.trim()
            : `${recipeId}-${fallbackIdx}-${Date.now()}`;

        return { uid, recipeId, day, mealType, servings };
    };

    const sanitizeCustomItem = (raw, fallbackIdx) => {
        if (!raw || typeof raw !== 'object') return null;
        const name = typeof raw.name === 'string' ? raw.name.trim() : '';
        if (!name) return null;

        const qty = typeof raw.qty === 'string' && raw.qty.trim() ? raw.qty.trim() : '1 шт.';
        const numericPrice = Number(raw.price);
        const price = Number.isFinite(numericPrice) && numericPrice >= 0 ? Math.round(numericPrice) : 0;
        const id = typeof raw.id === 'string' && raw.id.trim()
            ? raw.id.trim()
            : `custom-${fallbackIdx}-${Date.now()}`;

        return { id, name, qty, price };
    };

    const initPlannerWidget = (widget) => {
        if (!widget || widget.dataset.plannerMounted === 'true') return;
        widget.dataset.plannerMounted = 'true';

        const plannerStorageKey = widget.dataset.storagePlanner || 'smachno_planner_state_v1';
        const menuStorageKey = widget.dataset.storageMenu || 'smachno_week_menu';

        const errorBox = widget.querySelector('[data-planner-error]');
        const errorTextEl = widget.querySelector('[data-error-text]');
        const gridEl = widget.querySelector('[data-planner-grid]');
        const emptyEl = widget.querySelector('[data-planner-empty]');
        const shoppingListEl = widget.querySelector('[data-shopping-list]');

        const showError = (message) => {
            if (!errorBox) return;
            if (errorTextEl) {
                errorTextEl.textContent = message;
            } else {
                errorBox.textContent = message;
            }
            errorBox.classList.remove('hidden');
        };

        const clearError = () => {
            if (errorBox) {
                errorBox.classList.add('hidden');
            }
        };

        const loadInitialState = () => {
            const rawSaved = safeStorageGet(plannerStorageKey);
            if (rawSaved !== null) {
                try {
                    const parsed = JSON.parse(rawSaved);
                    if (parsed && typeof parsed === 'object' && Array.isArray(parsed.entries) && Array.isArray(parsed.customItems)) {
                        const entries = parsed.entries
                            .map((item, idx) => sanitizeEntry(item, idx))
                            .filter(Boolean);
                        const customItems = parsed.customItems
                            .map((item, idx) => sanitizeCustomItem(item, idx))
                            .filter(Boolean);
                        const checkedIds = Array.isArray(parsed.checkedIds)
                            ? parsed.checkedIds.filter((id) => typeof id === 'string' && id.trim().length > 0)
                            : [];
                        return { entries, customItems, checkedIds };
                    }
                } catch (_) {
                    // Якщо JSON пошкоджений, переходимо до ініціалізації з каталогу/параметрів
                }
            }

            const entries = [];
            const dayKeys = Object.keys(DAYS);

            const rawCatalogMenu = safeStorageGet(menuStorageKey);
            if (rawCatalogMenu) {
                try {
                    const ids = JSON.parse(rawCatalogMenu);
                    if (Array.isArray(ids)) {
                        ids.forEach((id, idx) => {
                            if (typeof id === 'string' && RECIPES[id]) {
                                entries.push({
                                    uid: `${id}-cat-${idx}-${Date.now()}`,
                                    recipeId: id,
                                    day: dayKeys[idx % dayKeys.length],
                                    mealType: RECIPES[id].meal,
                                    servings: 1
                                });
                            }
                        });
                    }
                } catch (_) {
                    // Ігноруємо некоректні дані у smachno_week_menu
                }
            }

            try {
                const recipeParam = new URLSearchParams(window.location.search).get('recipe');
                if (recipeParam && RECIPES[recipeParam] && !entries.some((e) => e.recipeId === recipeParam)) {
                    entries.unshift({
                        uid: `${recipeParam}-url-${Date.now()}`,
                        recipeId: recipeParam,
                        day: 'mon',
                        mealType: RECIPES[recipeParam].meal,
                        servings: 1
                    });
                }
            } catch (_) {
                // Ігноруємо помилки парсингу URL
            }

            if (entries.length === 0) {
                entries.push({
                    uid: `toast-egg-greens-default-${Date.now()}`,
                    recipeId: 'toast-egg-greens',
                    day: 'mon',
                    mealType: 'Сніданок',
                    servings: 1
                });
            }

            return { entries, customItems: [], checkedIds: [] };
        };

        let state = loadInitialState();

        const persistState = () => {
            safeStorageSet(plannerStorageKey, JSON.stringify(state));
        };

        const render = () => {
            const validEntries = state.entries.filter((entry) => RECIPES[entry.recipeId] && isValidServings(entry.servings));
            state.entries = validEntries;

            const checkedSet = new Set(state.checkedIds);

            if (emptyEl) {
                emptyEl.classList.toggle('hidden', validEntries.length > 0);
            }

            if (gridEl) {
                const groupedByDay = {};
                Object.keys(DAYS).forEach((dayKey) => {
                    groupedByDay[dayKey] = [];
                });

                validEntries.forEach((entry) => {
                    if (!groupedByDay[entry.day]) groupedByDay[entry.day] = [];
                    groupedByDay[entry.day].push(entry);
                });

                const daysHtml = Object.entries(DAYS)
                    .filter(([dayKey]) => groupedByDay[dayKey].length > 0)
                    .map(([dayKey, dayLabel]) => {
                        const entriesHtml = groupedByDay[dayKey].map((entry) => {
                            const recipe = RECIPES[entry.recipeId];
                            const itemTotal = recipe.price * entry.servings;
                            const safeUid = escapeHtml(entry.uid);
                            const safeMealType = escapeHtml(entry.mealType);
                            const safeTitle = escapeHtml(recipe.title);

                            return `
                                <div class="bg-surface border border-border/80 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
                                    <div class="min-w-0">
                                        <span class="inline-block text-[11px] font-bold bg-amber-100 text-primary-hover px-2 py-0.5 rounded-full mr-1.5">${safeMealType}</span>
                                        <span class="font-semibold text-sm text-text-main">${safeTitle}</span>
                                        <span class="block text-xs text-text-muted mt-0.5">~${itemTotal} грн (${recipe.price} грн × ${entry.servings} порц.)</span>
                                    </div>
                                    <div class="no-print flex items-center gap-1.5 shrink-0">
                                        <button
                                            type="button"
                                            data-servings-dec="${safeUid}"
                                            ${entry.servings <= MIN_SERVINGS ? 'disabled' : ''}
                                            aria-label="Зменшити кількість порцій для ${safeTitle}"
                                            class="w-7 h-7 rounded-lg bg-background hover:bg-amber-100 disabled:opacity-40 border border-border text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                        >−</button>
                                        <span class="px-2 text-xs font-bold text-text-main" aria-label="Кількість порцій">${entry.servings}</span>
                                        <button
                                            type="button"
                                            data-servings-inc="${safeUid}"
                                            ${entry.servings >= MAX_SERVINGS ? 'disabled' : ''}
                                            aria-label="Збільшити кількість порцій для ${safeTitle}"
                                            class="w-7 h-7 rounded-lg bg-background hover:bg-amber-100 disabled:opacity-40 border border-border text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                        >+</button>
                                        <button
                                            type="button"
                                            data-remove-meal="${safeUid}"
                                            aria-label="Видалити ${safeTitle} з плану"
                                            class="ml-1 w-7 h-7 rounded-lg text-error hover:bg-red-50 text-xs transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                                        >
                                            <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                                        </button>
                                    </div>
                                </div>
                            `;
                        }).join('');

                        return `
                            <div class="bg-background border border-border rounded-2xl p-4 space-y-2.5">
                                <h3 class="font-heading font-bold text-sm uppercase tracking-wider text-primary-hover">${escapeHtml(dayLabel)}</h3>
                                <div class="space-y-2">${entriesHtml}</div>
                            </div>
                        `;
                    })
                    .join('');

                gridEl.innerHTML = daysHtml;
            }

            const aggregatedMap = new Map();
            let mealsBudget = 0;

            validEntries.forEach((entry) => {
                const recipe = RECIPES[entry.recipeId];
                mealsBudget += recipe.price * entry.servings;

                recipe.items.forEach((ingredient) => {
                    const key = `${ingredient.name}__${ingredient.unit}`;
                    const existing = aggregatedMap.get(key) || {
                        id: `ing-${key}`,
                        name: ingredient.name,
                        qty: 0,
                        unit: ingredient.unit,
                        price: 0,
                        isCustom: false
                    };
                    existing.qty += ingredient.qty * entry.servings;
                    existing.price += ingredient.price * entry.servings;
                    aggregatedMap.set(key, existing);
                });
            });

            const shoppingItems = Array.from(aggregatedMap.values());
            let customBudget = 0;

            state.customItems.forEach((customItem) => {
                customBudget += customItem.price;
                shoppingItems.push({
                    id: customItem.id,
                    name: customItem.name,
                    qtyText: customItem.qty,
                    price: customItem.price,
                    isCustom: true
                });
            });

            const totalBudget = mealsBudget + customBudget;

            if (shoppingListEl) {
                if (shoppingItems.length === 0) {
                    shoppingListEl.innerHTML = '<p class="text-xs sm:text-sm text-text-muted text-center py-6">Список покупок порожній. Додайте страви в меню або власний продукт вище.</p>';
                } else {
                    shoppingListEl.innerHTML = shoppingItems.map((item) => {
                        const isChecked = checkedSet.has(item.id);
                        const safeId = escapeHtml(item.id);
                        const safeName = escapeHtml(item.name);
                        const qtyDisplay = item.isCustom
                            ? escapeHtml(item.qtyText)
                            : `${Number(item.qty.toFixed(2))} ${escapeHtml(item.unit)}`;

                        return `
                            <label class="flex items-center justify-between gap-3 bg-background border border-border/80 hover:border-primary/50 rounded-xl px-3.5 py-2.5 cursor-pointer select-none transition">
                                <span class="flex items-center gap-2.5 min-w-0">
                                    <input
                                        type="checkbox"
                                        data-check-item="${safeId}"
                                        ${isChecked ? 'checked' : ''}
                                        class="w-4 h-4 accent-primary rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                    >
                                    <span class="text-xs sm:text-sm font-medium truncate ${isChecked ? 'line-through text-text-muted' : 'text-text-main'}">${safeName}</span>
                                </span>
                                <span class="text-xs text-text-muted shrink-0">${qtyDisplay} · <strong class="text-text-main">${item.price} грн</strong></span>
                            </label>
                        `;
                    }).join('');
                }
            }

            const totalServings = validEntries.reduce((sum, entry) => sum + entry.servings, 0);

            document.querySelectorAll('[data-stat-meals]').forEach((el) => {
                el.textContent = formatMealsStat(validEntries.length, totalServings);
            });
            document.querySelectorAll('[data-stat-budget]').forEach((el) => {
                el.textContent = `${totalBudget} грн`;
            });
            document.querySelectorAll('[data-stat-shopping]').forEach((el) => {
                el.textContent = formatProductsStat(shoppingItems.length);
            });
            widget.querySelectorAll('[data-shopping-cost]').forEach((el) => {
                el.textContent = `${totalBudget} грн`;
            });

            persistState();
        };

        const addMealForm = widget.querySelector('[data-add-meal-form]');
        if (addMealForm) {
            addMealForm.addEventListener('submit', (event) => {
                event.preventDefault();
                clearError();

                const daySelect = widget.querySelector('[data-meal-day]');
                const mealTypeSelect = widget.querySelector('[data-meal-type]');
                const recipeSelect = widget.querySelector('[data-meal-recipe]');
                const servingsInput = widget.querySelector('[data-meal-servings]');

                const day = daySelect && DAYS[daySelect.value] ? daySelect.value : 'mon';
                const recipeId = recipeSelect ? recipeSelect.value : '';
                if (!RECIPES[recipeId]) {
                    showError('Оберіть коректну страву зі списку каталогу.');
                    return;
                }

                const mealType = mealTypeSelect && VALID_MEAL_TYPES.has(mealTypeSelect.value)
                    ? mealTypeSelect.value
                    : RECIPES[recipeId].meal;

                const rawServings = servingsInput ? servingsInput.value.trim() : '';
                const servings = Number(rawServings);
                if (!rawServings || !isValidServings(servings)) {
                    showError(`Кількість порцій має бути цілим числом від ${MIN_SERVINGS} до ${MAX_SERVINGS}.`);
                    return;
                }

                state.entries.push({
                    uid: `${recipeId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    recipeId,
                    day,
                    mealType,
                    servings
                });

                render();
            });
        }

        const customItemForm = widget.querySelector('[data-custom-item-form]');
        if (customItemForm) {
            customItemForm.addEventListener('submit', (event) => {
                event.preventDefault();
                clearError();

                const nameInput = widget.querySelector('[data-custom-item-name]');
                const qtyInput = widget.querySelector('[data-custom-item-qty]');
                const priceInput = widget.querySelector('[data-custom-item-price]');

                const name = nameInput ? nameInput.value.trim() : '';
                const qty = qtyInput && qtyInput.value.trim() ? qtyInput.value.trim() : '1 шт.';
                const rawPrice = priceInput ? priceInput.value.trim() : '';

                if (!name) {
                    showError('Введіть назву власного продукту перед додаванням у список.');
                    return;
                }

                const price = rawPrice === '' ? 0 : Number(rawPrice);
                if (!Number.isFinite(price) || price < 0) {
                    showError('Ціна продукту має бути невід’ємним числом (0 або більше грн).');
                    return;
                }

                state.customItems.push({
                    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    name,
                    qty,
                    price: Math.round(price)
                });

                if (nameInput) nameInput.value = '';
                if (qtyInput) qtyInput.value = '';
                if (priceInput) priceInput.value = '';

                render();
            });
        }

        widget.addEventListener('click', (event) => {
            const decBtn = event.target.closest('[data-servings-dec]');
            if (decBtn) {
                clearError();
                const uid = decBtn.dataset.servingsDec;
                const target = state.entries.find((entry) => entry.uid === uid);
                if (target && target.servings > MIN_SERVINGS) {
                    target.servings -= 1;
                    render();
                }
                return;
            }

            const incBtn = event.target.closest('[data-servings-inc]');
            if (incBtn) {
                clearError();
                const uid = incBtn.dataset.servingsInc;
                const target = state.entries.find((entry) => entry.uid === uid);
                if (target && target.servings < MAX_SERVINGS) {
                    target.servings += 1;
                    render();
                }
                return;
            }

            const removeBtn = event.target.closest('[data-remove-meal]');
            if (removeBtn) {
                clearError();
                const uid = removeBtn.dataset.removeMeal;
                state.entries = state.entries.filter((entry) => entry.uid !== uid);
                render();
                return;
            }

            if (event.target.closest('[data-clear-plan]')) {
                clearError();
                state.entries = [];
                render();
                return;
            }

            if (event.target.closest('[data-clear-purchased]')) {
                clearError();
                const checkedSet = new Set(state.checkedIds);
                state.customItems = state.customItems.filter((item) => !checkedSet.has(item.id));
                state.checkedIds = [];
                render();
                return;
            }

            if (event.target.closest('[data-reset-all]')) {
                clearError();
                state = { entries: [], customItems: [], checkedIds: [] };
                safeStorageRemove(menuStorageKey);
                render();
                return;
            }

            if (event.target.closest('[data-print-shopping]')) {
                clearError();
                window.print();
                return;
            }

            const copyBtn = event.target.closest('[data-copy-shopping]');
            if (copyBtn) {
                clearError();
                const checkboxes = Array.from(widget.querySelectorAll('[data-check-item]'));
                if (checkboxes.length === 0) {
                    showError('Список покупок порожній — нічого копіювати.');
                    return;
                }

                const lines = checkboxes.map((cb) => {
                    const label = cb.closest('label');
                    const text = label ? label.innerText.replace(/\s+/g, ' ').trim() : '';
                    return `${cb.checked ? '[x]' : '[ ]'} ${text}`;
                });

                const clipboardText = `Список покупок («Смачно й просто»):\n${lines.join('\n')}`;
                const labelSpan = copyBtn.querySelector('span');
                const originalLabel = labelSpan ? labelSpan.textContent : '';

                const indicateCopied = () => {
                    if (labelSpan) {
                        labelSpan.textContent = 'Скопійовано!';
                        window.setTimeout(() => {
                            labelSpan.textContent = originalLabel;
                        }, 1800);
                    }
                };

                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    navigator.clipboard.writeText(clipboardText)
                        .then(indicateCopied)
                        .catch(() => {
                            showError('Не вдалося скопіювати автоматично. Спробуйте виділити список вручну або скористайтеся кнопкою «Друк».');
                        });
                } else {
                    showError('Браузер не підтримує автоматичне копіювання в буфер обміну. Скористайтеся кнопкою «Друк».');
                }
                return;
            }

            if (event.target.closest('[data-dismiss-error]')) {
                clearError();
            }
        });

        widget.addEventListener('change', (event) => {
            const checkbox = event.target.closest('[data-check-item]');
            if (!checkbox) return;

            const itemId = checkbox.dataset.checkItem;
            if (!itemId) return;

            const checkedSet = new Set(state.checkedIds);
            if (checkbox.checked) {
                checkedSet.add(itemId);
            } else {
                checkedSet.delete(itemId);
            }
            state.checkedIds = Array.from(checkedSet);
            render();
        });

        render();
    };

    const bootstrap = () => {
        document.querySelectorAll('[data-planner-widget]').forEach(initPlannerWidget);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }
})();