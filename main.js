const swiper = new Swiper('.swiper', {
  // Optional parameters
//   direction: 'vertical',
//   loop: true,
    speed:400,
    spaceBetween: 30, 
    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  gradCursor: true,
  breaclpoints:{
    640: {
        slidesPerView:1
    },
    7680: {
        slidesPerView:2
    },
    1024: {
        slidesPerView:3
    },        
  }

  // Navigation arrows
//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },

  // And if we need scrollbar
//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },
});


 const nav_menu = document.getElementById("nav-menu");
 const nav_link = document.querySelectorAll(".navlink"); 
 const burger = document.getElementById('hamburger');
 let burg = true;
 burger.addEventListener('click', ()=>{
    nav_menu.classList.toggle("left-[0px]");
    if(burg){
        burger.innerHTML = "&times;";
        burg=!burg;

    }
    else{
        burger.innerHTML = "&equiv;";
        burg=!burg;

    }
 })
 nav_link.forEach((link)=>{
    link.addEventListener('click', ()=>{
        if(burg){
            burger.innerHTML = "&times;";
            burg=!burg;
        }
        else{
            burger.innerHTML = "&equiv;";
            burg=!burg;
        }        
        })
 })
// bgheader
const scrollHeader = ()=>{
    const header = document.getElementById('header');
    if(this.scrollY>=50){
        header.classList.add('border-b', 'border-yellow-500');
    }else{
        header.classList.remove('border-b', 'border-yellow-500');        
    }
}
  window.addEventListener('scroll', scrollHeader)



// Scroller
const scrollup = ()=>{
    const scrollupBtn = document.getElementById('scroll-up');
    if(this.scrollY>=0){
        scrollupBtn.classList.remove('bottom-1/2');
        scrollupBtn.classList.add('bottom-4');
    }else{
        scrollupBtn.classList.remove('bottom-4');        
        scrollupBtn.classList.add('bottom-1/2');
    }
}
  window.addEventListener('scroll', scrollup)

