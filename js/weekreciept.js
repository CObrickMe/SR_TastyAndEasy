(() => {
    const widgetEl = document.getElementById('hero-week-recipes');
    if (!widgetEl) return;

    const cardEl = widgetEl.querySelector('[data-week-recipe-card]');
    const bannerEl = widgetEl.querySelector('[data-recipe-banner]');
    const iconEl = widgetEl.querySelector('[data-recipe-icon]');
    const mealEl = widgetEl.querySelector('[data-recipe-meal]');
    const timeEl = widgetEl.querySelector('[data-recipe-time]');
    const titleEl = widgetEl.querySelector('[data-recipe-title]');
    const descEl = widgetEl.querySelector('[data-recipe-desc]');
    const priceEl = widgetEl.querySelector('[data-recipe-price]');
    const linkEl = widgetEl.querySelector('[data-recipe-link]');
    const prevBtn = widgetEl.querySelector('[data-recipe-prev]');
    const nextBtn = widgetEl.querySelector('[data-recipe-next]');

    if (!cardEl || !titleEl || !descEl || !priceEl || !linkEl) return;

    const recipes = [
        {
            id: 'omelet-spinach-feta',
            meal: 'Сніданок',
            time: '10 хв',
            title: 'Омлет із сиром та зеленню',
            desc: 'Пишний сніданок на одній пательні з яєць, твердого або кисломолочного сиру та свіжої зелені.',
            price: '~48 грн / порція',
            iconId: '#icon-egg',
            bannerClasses: ['from-amber-300', 'via-yellow-400', 'to-orange-400'],
            url: 'catalog.html?recipe=omelet-spinach-feta'
        },
        {
            id: 'chicken-rice-bowl',
            meal: 'Обід',
            time: '25 хв',
            title: 'Куряче філе з рисом та овочами',
            desc: 'Збалансований обід для контейнера з соковитою куркою, розсипчастим рисом і спеціями.',
            price: '~85 грн / порція',
            iconId: '#icon-utensils',
            bannerClasses: ['from-amber-500', 'via-orange-400', 'to-yellow-300'],
            url: 'catalog.html?recipe=chicken-rice-bowl'
        },
        {
            id: 'buckwheat-mushrooms-dinner',
            meal: 'Вечеря',
            time: '20 хв',
            title: 'Гречка по-домашньому з овочами',
            desc: 'Тепла бюджетна вечеря з гречки, обсмаженої цибулі, моркви та духмяних спецій.',
            price: '~52 грн / порція',
            iconId: '#icon-basket',
            bannerClasses: ['from-orange-500', 'via-amber-500', 'to-yellow-300'],
            url: 'catalog.html?recipe=buckwheat-mushrooms-dinner'
        },
        {
            id: 'cheese-quesadilla-snack',
            meal: 'Перекус',
            time: '10 хв',
            title: 'Хрусткий кесадилья-сендвіч із сиром',
            desc: 'Швидкий гарячий перекус між парами з тягучим сиром, томатами й зеленню в підсмаженому лаваші.',
            price: '~55 грн / порція',
            iconId: '#icon-egg',
            bannerClasses: ['from-yellow-400', 'via-amber-400', 'to-orange-400'],
            url: 'catalog.html?recipe=cheese-quesadilla-snack'
        }
    ];

    const allBannerClasses = [...new Set(recipes.flatMap((item) => item.bannerClasses))];
    const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rotateDelayMs = 4200;
    const transitionMs = prefersReducedMotion ? 0 : 220;
    let currentIndex = 0;
    let timerId = null;
    let fadeTimeoutId = null;
    let isTransitioning = false;

    const setSvgIcon = (href) => {
        if (!iconEl || !href) return;
        const useEl = iconEl.querySelector('use');
        if (useEl) {
            useEl.setAttribute('href', href);
        } else {
            iconEl.innerHTML = `<use href="${href}"/>`;
        }
    };

    const applyRecipeContent = (index) => {
        const item = recipes[index];
        if (!item) return;

        cardEl.setAttribute('data-recipe-id', item.id);
        if (mealEl) mealEl.textContent = item.meal;
        if (timeEl) timeEl.textContent = item.time;
        titleEl.textContent = item.title;
        descEl.textContent = item.desc;
        priceEl.textContent = item.price;
        linkEl.setAttribute('href', item.url);

        setSvgIcon(item.iconId);

        if (bannerEl) {
            allBannerClasses.forEach((cls) => bannerEl.classList.remove(cls));
            item.bannerClasses.forEach((cls) => bannerEl.classList.add(cls));
        }
    };

    const setCardVisible = (visible) => {
        if (prefersReducedMotion) {
            cardEl.classList.remove('opacity-0', 'translate-y-1.5');
            cardEl.classList.add('opacity-100', 'translate-y-0');
            return;
        }
        if (visible) {
            cardEl.classList.remove('opacity-0', 'translate-y-1.5');
            cardEl.classList.add('opacity-100', 'translate-y-0');
        } else {
            cardEl.classList.remove('opacity-100', 'translate-y-0');
            cardEl.classList.add('opacity-0', 'translate-y-1.5');
        }
    };

    const showRecipeSmooth = (nextIndex) => {
        if (isTransitioning) return;

        if (transitionMs === 0) {
            currentIndex = nextIndex;
            applyRecipeContent(currentIndex);
            setCardVisible(true);
            return;
        }

        isTransitioning = true;

        if (fadeTimeoutId !== null) {
            window.clearTimeout(fadeTimeoutId);
            fadeTimeoutId = null;
        }

        setCardVisible(false);

        fadeTimeoutId = window.setTimeout(() => {
            currentIndex = nextIndex;
            applyRecipeContent(currentIndex);
            setCardVisible(true);

            fadeTimeoutId = window.setTimeout(() => {
                isTransitioning = false;
                fadeTimeoutId = null;
            }, transitionMs);
        }, transitionMs);
    };

    const restartAutoplay = () => {
        if (timerId !== null) {
            window.clearInterval(timerId);
            timerId = null;
        }
        startAutoplay();
    };

    const startAutoplay = () => {
        if (timerId !== null) return;
        timerId = window.setInterval(() => {
            const nextIdx = (currentIndex + 1) % recipes.length;
            showRecipeSmooth(nextIdx);
        }, rotateDelayMs);
    };

    const stopAutoplay = () => {
        if (timerId === null) return;
        window.clearInterval(timerId);
        timerId = null;
    };

    const goToStep = (delta) => {
        const nextIdx = (currentIndex + delta + recipes.length) % recipes.length;
        showRecipeSmooth(nextIdx);
    };

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToStep(-1);
            restartAutoplay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToStep(1);
            restartAutoplay();
        });
    }

    widgetEl.addEventListener('mouseenter', stopAutoplay);
    widgetEl.addEventListener('mouseleave', startAutoplay);

    applyRecipeContent(currentIndex);
    setCardVisible(true);

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startAutoplay();
            } else {
                stopAutoplay();
            }
        });
        observer.observe(widgetEl);
    } else {
        startAutoplay();
    }
})();