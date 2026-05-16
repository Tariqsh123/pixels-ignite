/////////////////SHERY JS
Shery.mouseFollower({});
Shery.makeMagnet(".magnet", {
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 0.2,
});

Shery.textAnimate(".animateUp",{
  style: 1,
  y: 10,
  delay: 0.1,
  duration: 0.5,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  multiplier: 0.1,
});

/////////////////SHERY JS

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
ScrollSmoother.create({
    smooth: 1,
    effects: true,
});

let scrollY = document.querySelectorAll('.scrollY');
scrollY.forEach((item)=>{
    let y = item.getAttribute('y');
    gsap.to(item,{
        y:y,
        scrollTrigger:{
            trigger:item,
            start:'top bottom',
            end:'bottom top',
            scrub:true
        }
    });
});

let scrollX = document.querySelectorAll('.scrollX');
scrollX.forEach((item)=>{
    let x = item.getAttribute('x');
    gsap.to(item,{
        x:x,
        scrollTrigger:{
            trigger:item,
            start:'top bottom',
            end:'bottom top',
            scrub:true
        }
    });
});

let width991 = window.innerWidth;
if(width991 > 991){
    // document.addEventListener("DOMContentLoaded", function () {
        const ff_top = document.querySelectorAll(".ff_top");
        ff_top.forEach((item)=>{
            gsap.from(item, {
                opacity: 0,
                y:-100,
                duration:1,
                stagger: {
                    each: 0.1,
                },
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    end: "bottom bottom",
                },
            });
        });

        const ff_bottom = document.querySelectorAll(".ff_bottom");
        ff_bottom.forEach((item)=>{
            gsap.from(item, {
                opacity: 0,
                y:100,
                // ease: "bounce",
                duration:0.5,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    end: "bottom bottom",
                },
            });
        });

        const ff_left = document.querySelectorAll(".ff_left");
        ff_left.forEach((item)=>{
            gsap.from(item, {
                opacity: 0,
                x:-100,
                duration:0.5,
                stagger: {
                    each: 0.1,
                },
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    end: "bottom bottom",
                },
            });
        });

        const ff_right = document.querySelectorAll(".ff_right");
        ff_right.forEach((item)=>{
            gsap.from(item, {
                opacity: 0,
                x:100,
                duration:0.5,
                stagger: {
                    each: 0.1,
                },
                scrollTrigger: {
                    trigger: item,
                    start: "top 80%",
                    end: "bottom bottom",
                },
            });
        });
    // });
}

const topHeader = gsap.utils.toArray('header');
topHeader.forEach((header) => {
    gsap.from(header, {
        scrollTrigger: {
            start: 'top bottom',
            end: 'bottom-=50px',
            trigger: header,
            onEnter() {
                header.classList.remove('sticky');
            },
            onLeave() {
                header.classList.add('sticky');
            },
            onEnterBack() {
                header.classList.remove('sticky');
            },
            onLeaveBack() {
                header.classList.add('sticky');
            }
        }
    });
});

let counter = document.querySelector('#counter');
if (counter) {
    var a = 0;
    $(window).scroll(function() {
        var oTop = $(counter).offset().top - window.innerHeight;
        if (a == 0 && $(window).scrollTop() > oTop) {
            $('.counter-value').each(function() {
                var $this = $(this),countTo = $this.attr('data-count');
                $({
                    countNum: $this.text()
                }).animate({
                    countNum: countTo
                },
                {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.floor(this.countNum));
                    },
                    complete: function() {
                        $this.text(this.countNum);
                        //alert('finished');
                    }
                });
            });
        a = 0;
        }
    });
}
let hasDrop = document.querySelectorAll('.hasDrop');
let megaMenu = document.querySelectorAll('.megaMenu');
let cls_menu = document.querySelectorAll('.cls_menu');
hasDrop.forEach((hasDropItem)=>{
    hasDropItem.addEventListener('click',()=>{
        let targetFrom = hasDropItem.getAttribute('targetFrom');
        megaMenu.forEach((item)=>{
            let targetTo = item.getAttribute('targetTo');
            if (targetFrom === targetTo) {
                item.classList.add('activeDrop')
            }
            // else{
            //     item.classList.remove('activeDrop');
            // }
            cls_menu.forEach((clsBtn)=>{
                clsBtn.addEventListener('click',()=>{
                    // item.classList.remove('activeDrop');
                    clsBtn.parentElement.classList.remove('activeDrop');
                });
            });
        });
    });
});

////////////////SCROLL EFFECTS
let scrl_img = document.querySelectorAll('.scrl_img');
let srcl_right = document.querySelectorAll('.srcl_right');
let srcl_left = document.querySelectorAll('.srcl_left');
let bgScroll_top = document.querySelectorAll('.bgScroll_top');
let section = document.querySelectorAll('section');
// let offering_img = document.querySelectorAll('.offering_img');

var X = 0;
window.addEventListener('scroll',()=>{
    let scrl = window.scrollY;
    if (bgScroll_top) {
        bgScroll_top.forEach((bg)=>{
            bg.style.backgroundPositionY=`-${scrl/2}px`;
        });
    }
    if (scrl_img) {
        scrl_img.forEach((item)=>{
            let speed = item.getAttribute('speed');
            item.style.transform=`translate(0px, -${scrl/speed}px)`;
        });
    }
    
    if (srcl_right) {
        srcl_right.forEach((item)=>{
            let speed = item.getAttribute('speed');
            item.style.transform=`translate(${scrl/speed}px)`;
        });
    }
    if (srcl_left) {
        srcl_left.forEach((item)=>{
            let speed = item.getAttribute('speed');
            item.style.transform=`translate(-${scrl/speed}px)`;
        });
    }
    // if (offering_img) {
    //     offering_img.forEach((item)=>{
    //         let speed = item.getAttribute('speed');
    //         item.style.transform=`rotate(-${scrl/speed}deg)`;
    //     });
    // }
    section.forEach((item)=>{
        var oTop = item.offsetTop - window.innerHeight + 200;
        if (X == 0 && scrl > oTop ) {
            item.classList.add('rvl_start');
            setTimeout(()=>{
                item.classList.remove('rvl_start');
                item.classList.add('rvl_finish');
            },500);
        }
        else{
            item.classList.remove('rvl_start');
            item.classList.remove('rvl_start');
            item.classList.remove('rvl_finish');
            mainBanner.classList.remove('rvl_start');
        }
    });
}); 

let mainBanner = document.querySelector('.mainBanner');
setTimeout(()=>{
    mainBanner.classList.add('rvl_start');
},500);
setTimeout(()=>{
    mainBanner.classList.remove('rvl_start');
    mainBanner.classList.add('rvl_finish');
},3500);
////////////////SCROLL EFFECTS




////////////////HAMBURGER JS
var hamBurger = document.querySelector('.hamBurger')
var hamAnchors = document.querySelectorAll('.mainAnchor')
var layer = document.querySelectorAll('.layer');
var responsive_menu = document.querySelector('.responsive_menu');
hamBurger.addEventListener('click', ()=>{
    hamBurger.classList.toggle('active');
    responsive_menu.classList.toggle('openMenu');
    setTimeout(()=>{
        closeBtn.style.top="-10px";
    },1000);
    layer.forEach((item)=>{
        item.classList.toggle('activeLayer');
    });
    hamAnchors.forEach((anchor,index)=>{
        setTimeout(()=>{
            anchor.classList.add('active_anchor');
            anchor.style.transitionDelay=`.${index}s`;
        },1000);
    });
});

var cultureWrap = document.querySelectorAll('.cultureWrap');
var cultureImg = document.querySelectorAll('.cultureImg');
var peopleCulture = document.querySelector('.peopleCulture');

if (cultureWrap && peopleCulture) {
    cultureWrap.forEach((item, index) => {
        item.style.transitionDelay = `.${index}s`;
    });

    peopleCulture.addEventListener('mousemove', (e) => {
        let X = (e.clientX / window.innerWidth) * 2 - 1;
        let Y = (e.clientY / window.innerHeight) * 2 - 1;

        cultureImg.forEach((item) => {
            let speed = parseFloat(item.getAttribute('speed'));
            let translateX = -X / speed;
            let translateY = -Y / speed;

            item.style.transform = `translate(${translateX}px, ${translateY}px)`;
        });
    });
}

var closeBtn = document.querySelector('.closeBtn');
var responsive_menu = document.querySelector('.responsive_menu');
closeBtn.addEventListener('click', ()=>{
    setTimeout(()=>{
        responsive_menu.classList.remove('openMenu');
    },1800);
    closeBtn.style.top="-70px";
    layer.forEach((item)=>{
        setTimeout(()=>{
            item.classList.remove('activeLayer');
        },700);
    });
    hamAnchors.forEach((anchor)=>{
        setTimeout(()=>{
            anchor.classList.remove('active_anchor');
        },0);
    });
    megaMenu.forEach((item)=>{
        item.classList.remove('activeDrop');
    });
});
////////////////HAMBURGER JS



////////////////APPEND NAVIGATION IN MOBILE MENU JS
var top_nav = jQuery('.top_nav').html();
jQuery('.responsive_menu .clm_wrap').append(top_nav);

var sec_menu = jQuery('.second_menu_clm').html();
jQuery('.responsive_menu .clm_wrap').append(sec_menu);
////////////////APPEND NAVIGATION IN MOBILE MENU JS




////////////////ADD ACTIVE CLASS ON NAVIGATION TAB JS
// $(function () {
//     var url = window.location.pathname; //sets the variable "url" to the pathname of the current window
//     var activePage = url.substring(url.lastIndexOf('/') + 1); //sets the variable "activePage" as the substring after the last "/" in the "url" variable
//     $('nav .menu li a').each(function () { //looks in each link item within the primary-nav list
//         var linkPage = this.href.substring(this.href.lastIndexOf('/') + 1); //sets the variable "linkPage" as the substring of the url path in each &lt;a&gt;

//         if (activePage == linkPage) { //compares the path of the current window to the path of the linked page in the nav item
//             $(this).addClass('active'); //if the above is true, add the "active" class to the parent of the &lt;a&gt; which is the &lt;li&gt; in the nav list
//         }
//     });
// });
////////////////ADD ACTIVE CLASS ON NAVIGATION TAB JS




const bannerButtons = document.querySelectorAll('.banner_ser_btn');
if (bannerButtons.length) {
    function cycle() {
        setTimeout(() => {
            const index = Math.floor(Math.random() * bannerButtons.length);

            bannerButtons.forEach(button => button.classList.remove('active-key'));
            bannerButtons[index].classList.add('active-key');

            const activeButton = document.querySelector('.active-key');
            const bgImg = activeButton.getAttribute('data-bg');
            const bannerTxt = activeButton.textContent;
            const animatedTexts = document.querySelectorAll('.anmatedText');
            const animateTxtWrap = document.querySelector('.animateTxtWrap');

            animatedTexts.forEach(item => {
                const textChanger = item.textContent;

                if (textChanger === bannerTxt) {
                    item.classList.add('txtChnaged');
                    item.style.opacity= '1';
                    animateTxtWrap.style.height = `${item.clientHeight}px`;
                } else {
                    item.classList.remove('txtChnaged');
                    item.style.opacity= '0';
                }
            });

            document.querySelector('section.hero_banner').style.backgroundImage = `url(assets/images/${bgImg})`;

            cycle();
        }, 3000);
    }

    cycle(); // Initial call to start the cycling process
}



jQuery(".logoSlider").owlCarousel({
  autoplay: true,
  rewind: false, /* use rewind if you don't want loop */
  margin: 20,
  responsiveClass: true,
  autoHeight: true,
  autoplayTimeout: 7000,
  smartSpeed: 800,
  nav: true,
  dots: false,
  responsive: {
    0: {
      items: 1
    },

    600: {
      items: 2
    },

    768: {
      items: 3
    },

    1200: {
      items: 6
    }
  }
});

jQuery(".imagesSlider1").owlCarousel({
  autoplay: true,
  rewind: false, /* use rewind if you don't want loop */
  margin: 25,
  responsiveClass: true,
  autoHeight: true,
  autoplayTimeout: 5000,
  smartSpeed: 800,
  nav: true,
  dots: false,
  responsive: {
    0: {
      items: 2
    },
  },
});


jQuery(".awardSlider").owlCarousel({
    autoplay: true,
    rewind: false, /* use rewind if you don't want loop */
    margin: 20,
    loop:true,
    rewindesponsiveClass: true,
    autoHeight: true,
    autoplayTimeout: 3000,
    smartSpeed: 800,
    nav: false,
    dots: true,
    center: true,
    responsive: {
        0: {
            items: 3
        },

        1024: {
            items: 5
        },

        1366: {
            items: 7
        }
    }
});
jQuery(".lates_news_slider").owlCarousel({
    autoplay: true,
    rewind: false, /* use rewind if you don't want loop */
    margin: 20,
    // center:true,
    loop: true,
    rewindesponsiveClass: true,
    autoHeight: true,
    autoplayTimeout: 7000,
    smartSpeed: 800,
    nav: false,
    dots: true,
    responsive: {
        0: {
            items: 1
        },

        600: {
            items: 1
        },

        1024: {
            items: 2
        },

        1200: {
            items: 3 
        }
    }
});

//////////////// OWL SCRIPTS

//////////////// SLICK SCRIPTS

$('.slide-1').slick({
    dots: false,
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 5000,
    pauseOnHover: false,
    draggable: false,
    cssEase: 'linear',
    slidesToShow:5,
    slidesToScroll:1 ,
    responsive: [
        {
        breakpoint: 1300,
            settings: {
                slidesToShow:5,
                slidesToScroll: 1,
                infinite: true,
                arrows: false,
                dots: true
            }
        },
        {
        breakpoint: 1280,
            settings: {
                slidesToShow:4,
                slidesToScroll: 1,
                infinite: true,
                arrows: false,
                dots: true
            }
        },
        {
        breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                arrows: false,
                slidesToScroll: 1
            }
        },
        {
        breakpoint: 991,
            settings: {
                slidesToShow: 3,
                arrows: false,
                slidesToScroll: 1
            }
        },
        {
        breakpoint: 576,
            settings: {
                slidesToShow: 2,
                arrows: false,
                slidesToScroll: 1
            }
        }
    ]
});
$('.slide-2').slick({
    dots: false,
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 5000,
    pauseOnHover: false,
    draggable: false,
    cssEase: 'linear',
    slidesToShow: 5,
    slidesToScroll: 1,
    rtl: true,
    responsive: [
        {
            breakpoint: 1300,
            settings: {
                slidesToShow: 5,
                slidesToScroll: 1,
                infinite: true,
                arrows: false,
                dots: true
            }
        },
        {
            breakpoint: 1280,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 1,
                infinite: true,
                arrows: false,
                dots: true
            }
        },
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                arrows: false,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 991,
            settings: {
                slidesToShow: 3,
                arrows: false,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 576,
            settings: {
                slidesToShow: 2,
                arrows: false,
                slidesToScroll: 1
            }
        }
    ]
});

//////////////// SLICK SCRIPTS
$('.testi-slider').slick({
    autoplay: true,
    autoplaySpeed: 1000,
    dots: true,
  centerMode: true,
  centerPadding: '250px',
  speed: 2000,
  slidesToShow: 3,
  responsive: [
    {
      breakpoint: 1367,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 3
      }
    },
    {
      breakpoint: 1281,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 3
      }
    },
    {
      breakpoint: 992,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 3
      }
    },
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: false,
        centerPadding: '0px',
        slidesToShow: 2
      }
    },
    {
      breakpoint: 480,
      settings: {
        arrows: false,
        centerMode: false,
        centerPadding: '0px',
        slidesToShow: 1
      }
    }
  ]
});

