const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    counter.innerText = '0';

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');

        const c = +counter.innerText;

        const increment = target / 100;

        if (c < target) {

            counter.innerText = `${Math.ceil(c + increment)}`;

            setTimeout(updateCounter, 20);

        } else {

            counter.innerText = target;

        }

    };

    updateCounter();

});
// ================= PRODUCT CATEGORY CLICK =================

const categories = document.querySelectorAll('.selectable-category');

categories.forEach(category => {

    category.addEventListener('click', function(event) {

        // Kung button/link ang pinindot, huwag muna baguhin ang category
        if (event.target.closest('a')) {
            return;
        }

        // Alisin ang kulay sa lahat
        categories.forEach(item => {
            item.classList.remove('active');
        });

        // Kulayan ang pinindot
        this.classList.add('active');

    });

});
// ================= PRODUCT CATEGORY CLICK =================

const categories = document.querySelectorAll('.selectable-category');

categories.forEach(category => {

    category.addEventListener('click', function () {

        // Remove active from all cards
        categories.forEach(item => {
            item.classList.remove('active');
        });

        // Add active to clicked card
        this.classList.add('active');

    });

});
