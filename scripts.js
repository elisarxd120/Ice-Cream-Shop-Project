function openModal(title, imageUrl, description) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalImage').src = imageUrl;
    document.getElementById('modalDescription').textContent = description;
    document.getElementById('flavorModal').style.display = "block";
}

function closeModal() {
    document.getElementById('flavorModal').style.display = "none";
}

window.onclick = function(event) {
    if (event.target == document.getElementById('flavorModal')) {
        closeModal();
    }
}

window.addEventListener('keydown', function(event) {
    const flavorModal = document.getElementById('flavorModal');
    if (event.key === 'Escape' && flavorModal.style.display === 'block') {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOMContentLoaded fired. Generating menu items...");
    // const items = document.querySelectorAll('.flavor-item, .extra-item, .pastry-item');
    // items.forEach(item => {
    //     item.addEventListener('click', function() {
    //         const title = this.dataset.title;
    //         const imageUrl = this.dataset.image;
    //         const description = this.dataset.description;
    //         openModal(title, imageUrl, description);
    //     });
    // });

    // Close button for the modal
    document.querySelector('.modal .close').addEventListener('click', closeModal);

    const flavorsData = [
        {
            title: 'Vanilla Dream',
            image: 'ice cream menu/ice cream/vanilla cone.png',
            image2x: 'ice cream menu/ice cream/2.png',
            description: 'Classic creamy vanilla ice cream that is simple and delightful.'
        },
        {
            title: 'Chocolate Delight',
            image: 'ice cream menu/ice cream/chocolate cone.png',
            image2x: 'ice cream menu/ice cream/3.png',
            description: 'Rich and smooth chocolate ice cream for every chocolate lover.'
        },
        {
            title: 'Berry Bliss (Strawberry)',
            image: 'ice cream menu/ice cream/strawberry cone.png',
            image2x: 'ice cream menu/ice cream/4.png',
            description: 'Fresh strawberry ice cream bursting with berry flavor.'
        },
        {
            title: 'Minty Fresh (Mint Chocolate Chip)',
            image: 'ice cream menu/ice cream/mint cone.png',
            image2x: 'ice cream menu/ice cream/5.png',
            description: 'Refreshing mint ice cream with delicious chocolate chips.'
        },
        {
            title: 'Cookie Crunch (Cookies and Cream)',
            image: 'ice cream menu/ice cream/cookies and cream cone.png',
            image2x: 'ice cream menu/ice cream/6.png',
            description: 'Creamy ice cream loaded with crunchy cookie pieces.'
        },
        {
            title: 'Butter Pecan Pop',
            image: 'ice cream menu/ice cream/pecan cone.png',
            image2x: 'ice cream menu/ice cream/7.png',
            description: 'Buttery ice cream with roasted pecan nuts for a nutty delight.'
        },
        {
            title: 'Rocky Road Trip',
            image: 'ice cream menu/ice cream/rocky road cone.png',
            image2x: 'ice cream menu/ice cream/8.png',
            description: 'Chocolate ice cream with marshmallows and nuts for a bumpy, tasty ride.'
        },
        {
            title: 'Morning Brew (Coffee)',
            image: 'ice cream menu/ice cream/coffee cone.png',
            image2x: 'ice cream menu/ice cream/9.png',
            description: 'Smooth coffee ice cream that’s perfect for coffee enthusiasts.'
        },
        {
            title: 'Back to Pistachio',
            image: 'ice cream menu/ice cream/pistachio cone.png',
            image2x: 'ice cream menu/ice cream/10.png',
            description: 'Nutty and creamy pistachio ice cream for a delightful treat.'
        },
        {
            title: 'Doughy Treat (Cookie Dough)',
            image: 'ice cream menu/ice cream/cookie dough cone.png',
            image2x: 'ice cream menu/ice cream/11.png',
            description: 'Creamy ice cream with chunks of delicious cookie dough.'
        },
        {
            title: 'Neapolitan Trio',
            image: 'ice cream menu/ice cream/neapolitan cone.png',
            image2x: 'ice cream menu/ice cream/12.png',
            description: 'A classic trio of chocolate, vanilla, and strawberry in one scoop.'
        },
        {
            title: 'Ube Bliss',
            image: 'ice cream menu/ice cream/ube cone.png',
            image2x: 'ice cream menu/ice cream/13.png',
            description: 'Velvety purple yam ice cream with a unique and sweet flavor.'
        },
        {
            title: 'Birthday Surprise',
            image: 'ice cream menu/ice cream/bday cone.png',
            image2x: 'ice cream menu/ice cream/14.png',
            description: 'Fun and festive ice cream with cake pieces and colorful sprinkles.'
        },
        {
            title: 'Sweet Caramel Swirl (Salted Caramel)',
            image: 'ice cream menu/ice cream/salted caramel cone.png',
            image2x: 'ice cream menu/ice cream/15.png',
            description: 'Creamy ice cream with rich swirls of salted caramel.'
        },
        {
            title: 'Cherry Love (Cherry Garcia)',
            image: 'ice cream menu/ice cream/cherry cone.png',
            image2x: 'ice cream menu/ice cream/16.png',
            description: 'Cherry ice cream with chunks of cherries and chocolate pieces.'
        },
        {
            title: 'Tropical Mango',
            image: 'ice cream menu/ice cream/mangoe cone.png',
            image2x: 'ice cream menu/ice cream/17.png',
            description: 'Sweet and tangy mango ice cream that’s tropical bliss in a scoop.'
        },
        {
            title: 'Raspberry Ripple Delight',
            image: 'ice cream menu/ice cream/raspberry cone.png',
            image2x: 'ice cream menu/ice cream/18.png',
            description: 'Creamy ice cream with ribbons of tart raspberry sauce.'
        },
        {
            title: 'Coconut Cloud',
            image: 'ice cream menu/ice cream/coconut cone.png',
            image2x: 'ice cream menu/ice cream/19.png',
            description: 'Light and creamy coconut ice cream that’s a tropical dream.'
        },
        {
            title: 'Peanut Butter Dream',
            image: 'ice cream menu/ice cream/peanut butter cone.png',
            image2x: 'ice cream menu/ice cream/20.png',
            description: 'Creamy peanut butter ice cream that’s rich and nutty.'
        },
        {
            title: 'Lemon Zest Sorbet',
            image: 'ice cream menu/ice cream/lemon cone.png',
            image2x: 'ice cream menu/ice cream/21.png',
            description: 'Refreshing and tangy lemon sorbet that’s perfect for a sunny day.'
        }
    ];

    const extrasData = [
        {
            title: 'Chill Brew Delight',
            image: 'ice cream menu/coffee/Chill Brew Delight.png',
            image2x: 'ice cream menu/coffee/Chill Brew Delight.png',
            description: 'Smooth brewed coffee served over ice for a refreshing pick-me-up.'
        },
        {
            title: 'Frosty Latte Love',
            image: 'ice cream menu/coffee/Frosty Latte Love.png',
            image2x: 'ice cream menu/coffee/Frosty Latte Love.png',
            description: 'A rich espresso combined with steamed milk and a light layer of foam.'
        },
        {
            title: 'Heavenly Affogato Delight',
            image: 'ice cream menu/coffee/Heavenly Affogato Delight.png',
            image2x: 'ice cream menu/coffee/Heavenly Affogato Delight.png',
            description: 'A scoop of creamy vanilla ice cream drenched in a shot of hot, rich espresso.'
        },
        {
            title: 'Classic Black Milk Tea',
            image: 'ice cream menu/milk tea/Classic Black Milk Tea.png',
            image2x: 'ice cream menu/milk tea/Classic Black Milk Tea.png',
            description: 'Traditional black tea with creamy milk and chewy tapioca pearls.'
        },
        {
            title: 'Matcha Green Milk Tea',
            image: 'ice cream menu/milk tea/Matcha Green Milk Tea.png',
            image2x: 'ice cream menu/milk tea/Matcha Green Milk Tea.png',
            description: 'Earthy matcha green tea blended with creamy milk for a smooth finish.'
        },
        {
            title: 'Taro Milk Tea',
            image: 'ice cream menu/milk tea/Taro Milk Tea.png',
            image2x: 'ice cream menu/milk tea/Taro Milk Tea.png',
            description: 'Creamy and sweet taro root tea with a hint of vanilla, accompanied by tapioca pearls.'
        },
        {
            title: 'Brown Sugar Milk Tea',
            image: 'ice cream menu/milk tea/Brown Sugar Milk Tea.png',
            image2x: 'ice cream menu/milk tea/Brown Sugar Milk Tea.png',
            description: 'Sweet brown sugar syrup with creamy milk tea and tapioca pearls.'
        },
        {
            title: 'Toasted Marshmallow Shake',
            image: 'ice cream menu/milkshake/Toasted Marshmallow Shake.png',
            image2x: 'ice cream menu/milkshake/Toasted Marshmallow Shake.png',
            description: 'Creamy vanilla ice cream with toasted marshmallow flavor.'
        },
        {
            title: 'Salted Caramel Pretzel Shake',
            image: 'ice cream menu/milkshake/Salted Caramel Pretzel Shake.png',
            image2x: 'ice cream menu/milkshake/Salted Caramel Pretzel Shake.png',
            description: 'Caramel ice cream with crunchy pretzel bits.'
        },
        {
            title: 'Matcha Mint Shake',
            image: 'ice cream menu/milkshake/Matcha Mint Shake.png',
            image2x: 'ice cream menu/milkshake/Matcha Mint Shake.png',
            description: 'Earthy matcha green tea blended with refreshing mint.'
        },
        {
            title: 'Raspberry White Chocolate Shake',
            image: 'ice cream menu/milkshake/Raspberry White Chocolate Shake.png',
            image2x: 'ice cream menu/milkshake/Raspberry White Chocolate Shake.png',
            description: 'Tart raspberries blended with sweet white chocolate.'
        },
        {
            title: 'Berry Bliss Duo',
            image: 'ice cream menu/milkshake/Berry Bliss Duo.png',
            image2x: 'ice cream menu/milkshake/Berry Bliss Duo.png',
            description: 'A delightful pair of creamy milkshakes—one bursting with fresh blueberries, the other with ripe strawberries.'
        }
    ];

    const pastriesData = [
        {
            title: 'Butter Bliss Croissant',
            image: 'ice cream menu/pastries/Butter Bliss Croissant.png',
            image2x: 'ice cream menu/pastries/Butter Bliss Croissant.png',
            description: 'Flaky and buttery croissant, perfect for any time of day.'
        },
        {
            title: 'Berry Burst Muffin',
            image: 'ice cream menu/pastries/Berry Burst Muffin.png',
            image2x: 'ice cream menu/pastries/Berry Burst Muffin.png',
            description: 'Moist muffin packed with fresh blueberries.'
        },
        {
            title: 'Choco Chip Delight',
            image: 'ice cream menu/pastries/Choco Chip Delight.png',
            image2x: 'ice cream menu/pastries/Choco Chip Delight.png',
            description: 'Sweet chocolate chips.'
        },
        {
            title: 'Cinnamon Swirl Roll',
            image: 'ice cream menu/pastries/Cinnamon Swirl Roll .png',
            image2x: 'ice cream menu/pastries/Cinnamon Swirl Roll .png',
            description: 'Soft roll with cinnamon filling and a sweet glaze.'
        },
        {
            title: 'Zesty Lemon Dream Tart',
            image: 'ice cream menu/pastries/Zesty Lemon Dream Tart.png',
            image2x: 'ice cream menu/pastries/Zesty Lemon Dream Tart.png',
            description: 'Tangy lemon curd in a crisp tart shell.'
        },
        {
            title: 'Vanilla Cloud Cupcake',
            image: 'ice cream menu/pastries/Vanilla Cloud Cupcake.png',
            image2x: 'ice cream menu/pastries/Vanilla Cloud Cupcake.png',
            description: 'Classic vanilla cupcake with creamy frosting.'
        },
        {
            title: 'Fudgy Indulgence Brownie',
            image: 'ice cream menu/pastries/Fudgy Indulgence Brownie.png',
            image2x: 'ice cream menu/pastries/Fudgy Indulgence Brownie.png',
            description: 'Rich, fudgy chocolate brownie.'
        },
        {
            title: 'Cinnamon Banana Loaf',
            image: 'ice cream menu/pastries/Cinnamon Banana Loaf.png',
            image2x: 'ice cream menu/pastries/Cinnamon Banana Loaf.png',
            description: 'Moist banana bread with a hint of cinnamon.'
        },
        {
            title: 'Chocolate Heaven Eclair',
            image: 'ice cream menu/pastries/Chocolate Heaven Eclair.png',
            image2x: 'ice cream menu/pastries/Chocolate Heaven Eclair.png',
            description: 'Light choux pastry filled with chocolate cream.'
        },
        {
            title: 'Carrot Top Muffin',
            image: 'ice cream menu/pastries/Carrot Top Muffin.png',
            image2x: 'ice cream menu/pastries/Carrot Top Muffin.png',
            description: 'Moist carrot cake in muffin form with a cream cheese center.'
        },
        {
            title: 'Oatmeal Raisin Classic',
            image: 'ice cream menu/pastries/Oatmeal Raisin Classic.png',
            image2x: 'ice cream menu/pastries/Oatmeal Raisin Classic.png',
            description: 'Chewy cookie with oats and raisins.'
        },
        {
            title: 'Coconut Chew Macaroon',
            image: 'ice cream menu/pastries/Coconut Chew Macaroon.png',
            image2x: 'ice cream menu/pastries/Coconut Chew Macaroon.png',
            description: 'Sweet and chewy coconut cookie.'
        }
    ];

    function generateMenuItems(data, containerId, itemClass, sizesAttribute) {
        const container = document.querySelector(containerId);
        if (!container) return;

        container.innerHTML = ''; // Clear existing content

        data.forEach(item => {
            const div = document.createElement('div');
            div.classList.add(itemClass);
            div.dataset.title = item.title;
            div.dataset.image = item.image2x; // Use 2x image for modal for better quality
            div.dataset.description = item.description;
            div.innerHTML = `
                <img src="${item.image}"
                     srcset="${item.image} 1x, ${item.image2x} 2x"
                     sizes="${sizesAttribute}"
                     alt="${item.title}">
                <h3>${item.title}</h3>
            `;
            container.appendChild(div);
        });
    }

    generateMenuItems(flavorsData, '.flavors .flavor-list', 'flavor-item', '(max-width: 600px) 150px, 200px');
    generateMenuItems(extrasData, '.extras-list', 'extra-item', '(max-width: 600px) 250px, 300px');
    generateMenuItems(pastriesData, '.pastries-list', 'pastry-item', '(max-width: 600px) 250px, 300px');

    // Re-attach event listeners after dynamic content generation
    const items = document.querySelectorAll('.flavor-item, .extra-item, .pastry-item');
    items.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.dataset.title;
            const imageUrl = this.dataset.image;
            const description = this.dataset.description;
            openModal(title, imageUrl, description);
        });
    });
});