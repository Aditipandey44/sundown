const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function page3Animation() {
    var elemC = document.querySelector('#elem-container')
    var fixed = document.querySelector('#fixed-img')
    elemC.addEventListener('mouseenter', function () {
        fixed.style.display = 'block'
    })
    elemC.addEventListener('mouseleave', function () {
        fixed.style.display = 'none'
    })

    var elems = document.querySelectorAll('.elem')
    elems.forEach(function (e) {
        e.addEventListener('mouseenter', function () {
            var img = e.getAttribute('data-image')
            fixed.style.backgroundImage = `url(${img})`
        })
    })
}

function page4Animation() {
    var tabs = document.querySelectorAll('.tab')
    var texts = document.querySelectorAll('.text')
    var imgs = document.querySelectorAll('.img')

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {

            var i = tab.dataset.index

            tabs.forEach(function (t) { t.classList.remove('active') })
            texts.forEach(function (t) { t.classList.remove('active') })
            imgs.forEach(function (t) { t.classList.remove('active') })

            tabs[i].classList.add('active')
            texts[i].classList.add('active')
            imgs[i].classList.add('active')

        })
    })
}

function swiperAnimation() {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 100,
    });
}

swiperAnimation()
page3Animation()
page4Animation()

function menuAnimation() {
    var menu = document.querySelector("nav h3")
    var full = document.querySelector("#full-scr")
    var navimg = document.querySelector("nav img")
    var flag = 0
    menu.addEventListener("click", function () {
        if (flag == 0) {
            full.style.top = 0
            navimg.style.opacity = 0
            flag = 1
        } else {
            full.style.top = "-100%"
            navimg.style.opacity = 1
            flag = 0

        }

    })
}
menuAnimation()
var loader = document.querySelector("#loader")
setTimeout(function(){
    loader.style.top = "-100%"
},4200)