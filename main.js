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