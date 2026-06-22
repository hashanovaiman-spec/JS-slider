const slides = [
    {
        name: 'Rostov-on-Don, Admiral',
        city: 'Rostov-on-Don\nLCD admiral',
        area: '81 m2',
        time: '3.5 months',
        cost: 'Upon request',
        image: 'images/admiral.png'
    },
    {
        name: 'Sochi Thieves',
        city: 'Sochi\nThieves',
        area: '105 m2',
        time: '4 months',
        cost: 'Upon request',
        image: 'images/thieves.png'
    },
    {
        name: 'Rostov-on-Don Patriotic',
        city: 'Rostov-on-Don\nPatriotic',
        area: '93 m2',
        time: '3 months',
        cost: 'Upon request',
        image: 'images/patriotic.png'
    }
];

function initSlider(options) {
    if (!slides || !slides.length) return;

    options = options || {
        dots: true,
        tabs: true
    };

    const city = document.getElementById('city');
    const area = document.getElementById('area');
    const time = document.getElementById('time');
    const cost = document.getElementById('cost');
    const projectImage = document.getElementById('project-image');

    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');

    const sliderDots = document.getElementById('dots');
    const sliderTabs = document.getElementById('tabs');

    initContent(0);
    initArrows();

    if (options.dots) {
        initDots();
    }

    if (options.tabs) {
        initTabs();
    }

    function initContent(index) {
        city.textContent = slides[index].city;
        area.textContent = slides[index].area;
        time.textContent = slides[index].time;
        cost.textContent = slides[index].cost;

        projectImage.src = slides[index].image;
        projectImage.alt = slides[index].name;
        projectImage.dataset.index = index;
    }

    function initArrows() {
        prevButton.addEventListener('click', function() {
            const currentIndex = Number(projectImage.dataset.index);
            const nextIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;

            moveSlider(nextIndex);
        });

        nextButton.addEventListener('click', function() {
            const currentIndex = Number(projectImage.dataset.index);
            const nextIndex = currentIndex === slides.length - 1 ? 0 : currentIndex + 1;

            moveSlider(nextIndex);
        });
    }

    function initDots() {
        slides.forEach(function(slide, index) {
            const dot = '<button class="projects__dot n' + index + (index === 0 ? ' projects__dot--active' : '') + '" type="button" data-index="' + index + '"></button>';

            sliderDots.innerHTML += dot;
        });

        sliderDots.querySelectorAll('.projects__dot').forEach(function(dot) {
            dot.addEventListener('click', function() {
                moveSlider(this.dataset.index);
            });
        });
    }

    function initTabs() {
        slides.forEach(function(slide, index) {
            const tab = '<button class="projects__tab n' + index + (index === 0 ? ' projects__tab--active' : '') + '" type="button" data-index="' + index + '">' + slide.name + '</button>';

            sliderTabs.innerHTML += tab;
        });

        sliderTabs.querySelectorAll('.projects__tab').forEach(function(tab) {
            tab.addEventListener('click', function() {
                moveSlider(this.dataset.index);
            });
        });
    }

    function moveSlider(index) {
        initContent(index);

        if (options.dots) {
            sliderDots.querySelector('.projects__dot--active').classList.remove('projects__dot--active');
            sliderDots.querySelector('.n' + index).classList.add('projects__dot--active');
        }

        if (options.tabs) {
            sliderTabs.querySelector('.projects__tab--active').classList.remove('projects__tab--active');
            sliderTabs.querySelector('.n' + index).classList.add('projects__tab--active');
        }
    }
}

const sliderOptions = {
    dots: true,
    tabs: true
};

document.addEventListener('DOMContentLoaded', function() {
    initSlider(sliderOptions);
});