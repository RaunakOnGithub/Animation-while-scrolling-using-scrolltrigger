// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// Select your elements just like before
let imageItems = [...document.querySelectorAll('.img-wrap')];
let titles = [...document.querySelectorAll('h2')];

// --- Setup ---
// This part is your original code, which works great!
imageItems.forEach((item, idx) => {
    item.children[0].style.backgroundImage = `url(./images/${idx + 1}.jpeg)`;
    idx % 2 == 0 ? item.style.left = '55%' : item.style.left = '5%';
});

titles.forEach((title, idx) => {
    idx % 2 == 0 ? title.style.left = '45%' : title.style.left = '35%';
});


// --- Animations with GSAP ---

// 1. Animate the Images
imageItems.forEach((item) => {
    // Get the child .img element
    const img = item.children[0];

    // Create a GSAP timeline for each image
    // This will play once when the trigger element (item) hits the viewport
    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: item,
            scrub:2,
            start: "top 80%", // When the top of the item hits 80% from the top of the viewport
            toggleActions: "play none none none" // Play once on enter
        }
    });

    // Add animations to the timeline
    tl.fromTo(item,
        { width: "1px", opacity: 0 }, // from...
        { 
            width: "40vw", 
            opacity: 1, 
            scrub:2,
            duration: 1.8, // Sightly faster
            ease: "power3.out" 
        } // to...
    )
    .fromTo(img,
        { scale: 1.6, filter: "grayscale(100%)" }, // from...
        { 
            scale: 1, 
            filter: "grayscale(0%)", // Let's fade in the color too!
            duration: 1.8, 
            scrub:2,
            ease: "power3.out" 
        }, // to...
        "<" // Start this animation at the same time as the previous one
    );
});


// 2. Animate the Titles (Fade-in and Parallax)
titles.forEach((title) => {

    // a) The fade-in animation (replaces your h2.active)
    gsap.fromTo(title,
        { opacity: 0 },
        {
            opacity: 1,
            duration: 2,
            scrub:2,
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                toggleActions: "play none none none"
            }
        }
    );

    // b) The parallax scroll effect (replaces your requestAnimationFrame)
    // This will "scrub" the animation as you scroll
    gsap.to(title, {
        y: -150, // Move the title up by 150px
        ease: "none", // No easing, for a direct link to scroll
        scrollTrigger: {
            trigger: title.parentElement, // Trigger based on the whole section
            start: "top bottom", // When the top of the section hits the bottom of the viewport
            end: "bottom top", // When the bottom of the section hits the top of the viewport
            scrub: 2 // This is the magic! It links the animation to the scrollbar
        }
    });
});
// Register the plugin



// This is the GSAP way to handle responsiveness
ScrollTrigger.matchMedia({

  // --- DESKTOP ANIMATIONS ---
  "(min-width: 769px)": function() {
    
    
    console.log("Running desktop animations");

    imageItems.forEach((item, idx) => {
        // ...
        idx % 2 == 0 ? item.style.left = '55%' : item.style.left = '5%';
        // ... GSAP animation for desktop ...
    });
    
    titles.forEach((title, idx) => {
        // ...
        idx % 2 == 0 ? title.style.left = '45%' : title.style.left = '35%';
        // ... GSAP animation for desktop ...
    });
  },

  // --- MOBILE ANIMATIONS ---
  "(max-width: 768px)": function() {

    // Put all your new, centered animations here
    
    console.log("Running mobile animations");
    
    imageItems.forEach((item, idx) => {
        // Set centered styles for mobile
        item.style.left = '50%';
        item.style.transform = 'translateX(-50%)';
        
        // ... GSAP animation for mobile (e.g., animate from 80vw) ...
    });

    titles.forEach((title, idx) => {
        // Set centered styles for mobile
        title.style.left = '50%';
        title.style.transform = 'translateX(-50%)';
        title.style.textAlign = 'center';

        // ... GSAP animation for mobile ...
    });
  }

});