

// Initialize Lenis
const lenis = new Lenis({
   lerp: window.innerWidth <= 768 ? 0.04 : 0.1, // Smoother scroll on mobile
   smooth: true,
   autoResize: true,
});

function raf(time) {
   lenis.raf(time);
   requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
   console.log(e);
});



function loop1() {
   var tl = gsap.timeline({
      scrollTrigger: {
         trigger: "#page1",
         // markers:true,
         start: "50% 50%",
         end: "100% 30%",
         pin: true,
         scrub: 2,
      }
   })

   tl.to(".wrapper-coco-div", {
      rotate: "-20deg",
      scale: 0.8,
   }, "same")

   tl.to(".coco-div1", {
      marginTop: "5%",
   }, "same")

   tl.to(".coco-div2", {
      marginTop: "-45%",
   }, "same")

   tl.to(".coco-div3", {
      marginTop: "-37%",
   }, "same")


   tl.to(".coco-div4", {
      marginTop: "-59%",
   }, "same")

   tl.to(".coco-div5", {
      marginTop: "-25%",
   }, "same")
   tl.to(".coco-div6", {
      marginTop: "-50%",
   }, "same")

   tl.to(".overlay", {

      marginTop: "-48%",
      opacity: "1",
   }, "same")

   tl.to(".heading-dv h1", {
      delay: .2,
      opacity: 1,
      duration: .1,
   }, "same")

}
loop1();

function page2(){
   var tl = gsap.timeline({
      scrollTrigger: {
         trigger: "#page2",
         // markers: true,
         start: "top 77%",
         end: "top 75%",
         // scrub: 1,
      }
   });

   tl.to(".verti-scrol p",{
          bottom:"0",
   })



      var tl2 = gsap.timeline({
      scrollTrigger: {
         trigger: "#page2",
         // markers: true,
         start: "top 55%",
         end: "top 50%",
         // scrub: 1,
      }
   });

   tl2.to(".mg-dv",{
          bottom:"0px",
   })



   var tl3 = gsap.timeline({
      scrollTrigger: {
         trigger: "#page2",
         // markers: true,
         start: "top 57%",
         end: "top 46%",
         // scrub: 1,
      }
   });

   tl3.from(".dv-vid-trn",{
          y:"-500px",
          scale:"5"
   })


   var tl4 = gsap.timeline({
      scrollTrigger: {
         trigger: "#page2",
         // markers: true,
         start: "top 25%",
         end: "top 18%",
         // scrub: 1,
      }
   });

   tl4.to(".dv-vid-trn2",{
          
          scale:"1"
   },"same")



    var tl5 = gsap.timeline({
      scrollTrigger: {
         trigger: "#page2",
         // markers: true,
         start: "top 27%",
         end: "top 20%",
         // scrub: 1,
      }
   });

   tl5.from(".mg-dv2",{
          
          y:"-200px"
   },"same")

}
page2();

function page3(){
   var tl1=gsap.timeline({
      scrollTrigger:{
         trigger:"#page3",
         // markers:true,
         start:"top 55%",
         end:"top 10%",
         scrub:true,
      }
   })
   tl1.to(".md-p3-sec .txt-p3-wrapper .p3-row1 .p1",{
      marginTop:"0px",
      opacity:"1"
   })
    tl1.to(".md-p3-sec .txt-p3-wrapper .p3-row1 .p2",{
      marginTop:"0px",
      opacity:"1"
   })
   tl1.to(".md-p3-sec .txt-p3-wrapper .p3-row1 .p3",{
      marginTop:"0px",
      opacity:"1"
   })
   tl1.to(".md-p3-sec .txt-p3-wrapper .p3-row1 .p4",{
      marginTop:"0px",
      opacity:"1"
   })
   tl1.to(".md-p3-sec .txt-p3-wrapper .p3-row1 .p5",{
      marginTop:"0px",
      opacity:"1"
   })
     tl1.to(".btm-p3-hed",{
      opacity:"1"
   })
//   tl1.to("#page3", {
//   backgroundColor: "#FAD59A",
//   duration: 1, // optional: control speed
//   ease: "power1.inOut" // optional: for smooth transition
// });
}
page3();


// function page4(){
//    let tl1 = gsap.timeline({
//   scrollTrigger: {
//     trigger: "#page4",
//     start: "top 50%",
//     end: "top 22%",
//     scrub: true,
//    //  markers: true,
//   }
// });

// tl1.to(".dv-Snickers", {
//   backgroundColor: "#FAD59A",
// },"same");
// tl1.to(".back-headding h1",{
//    color:"#38383897",
// },"same")
// tl1.to("#page3",{
//    backgroundColor:"#FAD59A",
// },"same")



//     gsap.from(".snikers", {
//        y: -700,
//       // opacity: 0.5,
//       scrollTrigger: {
//          trigger: ".dv-Snickers",
//          // markers:true,
//          start: "left center",
//          end: "right 70%",
//          scrub: true,
//          // markers: true,
//       }
//    });


//       var tl = gsap.timeline({
//       scrollTrigger: {
//          trigger: "#page4",
//          //  markers:true,
//          start: "top 0%",
//          end: "end -500%",
//          scrub: 2,
//          pin: true,
//       }
//    })

//    tl.to(".p4-mid-cont", {
//       transform: "translateX(-400%)",
//    })

//    gsap.from(".galaxy", {
//       y: 1200,
//       // opacity: 0.5,
//       scrollTrigger: {
//          trigger: ".dv-Galaxy",
//          // markers:true,
//          start: "left -10%",
//          end: "right 10%",
//          scrub: true,
//          // markers: true,
//       }
//    });

//    gsap.from(".lindt", {
//       x: 1000,
//       // opacity: 0.5,
//       scrollTrigger: {
//          trigger: ".dv-Lindt",
//          // markers: true,
//          start: "left -80%",
//          end: "right -80%",
//          scrub: true,
//          // markers: true,
//       }
//    });

//    gsap.from(".milkybar", {
//       y: -700,
//       x: -700,
//       // opacity: 0.5,
//       scrollTrigger: {
//          trigger: ".dv-Milkybar",
//          // markers: true,
//          start: "left -150%",
//          end: "right -180%",
//          scrub: true,
//          // markers: true,
//       }
//    });


//    gsap.from(".fabelle", {
//       y: 700,
//       x: 700,
//       // opacity: 0.5,
//       scrollTrigger: {
//          trigger: ".dv-Fabelle",
//          // markers: true,
//          start: "left -310%",
//          end: "right -310%",
//          scrub: true,
//          // markers: true,
//       }
//    });

// }
// page4();


function page5(){
    var tl1=gsap.timeline({
      scrollTrigger:{
      trigger:"#page5",
      // markers:true,
      start:"top 70%",
      end:"top 10%",
      scrub:true,
   //   once: true,
      }
    })
   
    tl1.to(".st-1",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-2",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-3",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-4",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-5",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-6",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-7",{
      transform:"translateY(-100%)"
    },"same")
     tl1.to(".st-8",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-9",{
      transform:"translateY(-100%)"
    },"same")
    tl1.to(".st-10",{
      transform:"translateY(-100%)"
    },"same")
}
page5();






// {
//    /* @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=EB+Garamond:ital,wght@0,400..800;1,400..800&family=Gruppo&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Mulish:ital,wght@0,200..1000;1,200..1000&family=Oswald:wght@200..700&family=Playwrite+DK+Loopet:wght@100..400&family=Poetsen+One&family=Quicksand:wght@300..700&family=Roboto+Condensed:ital,wght@0,100..900;1,100..900&family=Roboto:ital,wght@0,100..900;1,100..900&family=Share+Tech&display=swap');

// * {
//   margin: 0;
//   padding: 0;
//   box-sizing: border-box;
//   list-style: none;
//   text-decoration: none;
// }

// :root {
//   --headerTxtColor: aliceblue;
//   --page1Backcolor: rgb(0, 0, 0);
// }

// html,
// body {
//   height: 100%;
//   width: 100%;
// }

// .d-flex {
//   display: flex;
//   align-items: center;
//   justify-content: center;
// }

// hr {
//   border: 0.2px solid #000;
//   width: 24vw;
//   margin: 20px auto;
//   display: inline-block;
// }

// header {
//   height: 9vh;
//   width: 100%;
//   z-index: 6;
//   position: absolute;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 0px 30px;
//   mix-blend-mode: difference;
//   position: fixed;
// }

// header .logo {
//   font-size: 3vw;
//   font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
//   font-weight: 500;
//   color: var(--headerTxtColor);
//   cursor: pointer;
// }

// header nav {
//   height: 100%;
//   width: 30vw;
// }

// nav ul {
//   height: 100%;
//   width: 100%;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   color: var(--headerTxtColor);
// }

// li {
//   color: var(--headerTxtColor);
//   font-size: 1.2vw;
//   cursor: pointer;
// }

// /* ...........................................page1.................................................... */

// #page1 {
//   position: relative;
//   height: 100vh;
//   width: 100%;
//   background-color: var(--page1Backcolor);
//   overflow: hidden;
// }

// .wrapper-coco-div {
//   position: relative;
//   height: 200vh;
//   width: 205vw;
//   background-color: var(--page1Backcolor);
//   gap: 10px;
//   left: -30%;
//   scale: 1;
// }

// .overlay {
//   position: absolute;
//   height: 260vh;
//   width: 400vw;
//   background-color: rgba(0, 0, 0, 0.804);
//   opacity: 0;
// }

// .wrapper-coco-div .coco-div1 {
//   margin-top: -95% !important;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div1 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div2 {
//   margin-top: -5%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div2 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div3 {
//   margin-top: -8%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div3 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div4 {
//   margin-top: -12%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div4 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div5 {
//   margin-top: -15%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div5 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div6 {
//   margin-top: -21%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div6 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div7 {
//   margin-top: -21%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div7 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div8 {
//   margin-top: -21%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div8 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .wrapper-coco-div .coco-div9 {
//   margin-top: -21%;
//   height: 100%;
//   width: 30vw;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
// }

// .coco-div9 img {
//   height: 30vw;
//   width: 20vw;
//   object-fit: cover;
//   margin-top: 27px;
//   border-radius: 10px;
// }

// .heading-dv {
//   position: absolute;
//   height: 100vh;
//   width: 100%;
//   top: 0;
//   left: 0;
//   mix-blend-mode: difference;
// }

// .heading-dv h1 {
//   font-size: 7vw;
//   font-family: "Gill Sans", "Gill Sans MT", Calibri, "Trebuchet MS", sans-serif;
//   color: rgb(255, 255, 255);
//   font-weight: 400;
//   opacity: 0;
// }



// #page2{
//   /* height: 100vh; */
//   width: 100%;
//   background-color: rgb(0, 0, 0);
// }


// .tp-cont-dv{
//   position: relative;
//   height: 100px;
//   width: 100%;
// }

// .tp-cont-dv .verti-scrol{
//   position: absolute;
//   bottom: 0;
//   height: 50px;
//   width: 100%;
//   /* background-color: lightcoral; */
//   overflow: hidden;
// }

// .tp-cont-dv .verti-scrol p{
//   font-size: 22px;
//   color: white;
//    font-family: sans-serif;
//   font-weight: 400;
//   font-style: normal;
//   position: absolute;
//   bottom: -23px;
//   left: 30.5%;
//   margin-top: 30px;  
// }


// .btm-cont-dv{
//   /* height: calc(100vh - 22px); */
//   width: 100%;
//   padding: 50px;
// }

// .btm-cont-dv .row1-dv-p2{
//        height: 260px;
//        width: 100%;
//        /* background-color: lightblue; */
// }

// .row1-dv-p2 .dv-spin{
//   position: relative;
//    height: 100%;
//    width: 100%;
//    overflow: hidden;
// }

// .row1-dv-p2 .dv-spin .mg-dv{
//   position: relative;
//   font-size: 120px;
//   color: white;
//    bottom: -140px;
//     font-family: "Poetsen One", sans-serif;
//     padding: 0px 10px;
// }

// .row1-dv-p2 .dv-spin .dv-vid-trn .dv-vd{
//   position: relative;
//   height: 122px;
//     width: 248px;
// }

// .row1-dv-p2 .dv-spin .dv-vid-trn{
//   position: relative;
//     top: 8px;
//     height: 122px;
//     width: 248px;
//     object-fit: cover;
//     border-radius: 10px;
// }



// .btm-cont-dv .row2-dv-p2{
//        height: 260px;
//        width: 100%;
//        /* background-color: rgb(223, 173, 230); */
//        color: rgb(222, 219, 219);
// }

// .btm-cont-dv .row2-dv-p2 .dv-spin2{
//    position: relative;
//    height: 100%;
//    width: 100%;
//    overflow: hidden;
//        padding-bottom: 80px;
// }

// .row2-dv-p2 .dv-spin2 .mg-dv2{
//   position: relative;
//   font-size: 110px;
//   color: white;
//     font-family: "Poetsen One", sans-serif;
//     padding: 0px 10px;
// }



// .row2-dv-p2 .dv-spin2 .dv-vid-trn2 .dv-vd2{
//   position: relative;
//   height: 122px;
//     width: 248px;
// }

// .row2-dv-p2 .dv-spin2 .dv-vid-trn2{
//   position: relative;
//     top: 8px;
//     height: 122px;
//     width: 248px;
//     object-fit: cover;
//     border-radius: 10px;
//     scale: 0;
// }

// /* ........................................................page 3............................................ */

// #page3{
//   /* height: 100vh; */
//   width: 100%;
//   background-color: rgb(0, 0, 0);

// }


// .slider-dv {
//       overflow: hidden;
//       background-color: white;
//       white-space: nowrap;
//       width: 100%;
//       padding: 20px 0;
     
//     }

// .slider-wrapper {
//       display: flex;
//       width: max-content;
//       animation: scroll 160s  linear infinite;
//   background-color: white;
//     }


// @keyframes scroll {
//     0% {
//     transform: translateX(0);
//   }
//   100% {
//     transform: translateX(-100%);
//   }
// }


// .slider-dv .slider-wrapper .span{

//   font-size: 75px;
//   font-family: "Saira", sans-serif;
//   margin-left: 60px;
//   color:rgb(0, 0, 0);
// }

// .slider-dv .slider-wrapper .span .circlefont{
//   height: 65px;
//   width: 65px;
//   background-color: rgb(0, 0, 0);
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin-left: 15px;
  

// }


// .circlefont i{
//   font-size: 40px;
//   rotate: 0deg;
//   color:rgb(255, 255, 255);
// }

// .md-p3-sec{
//   width: 100%;
//   /* background-color: lightblue; */
// }

//  .md-p3-sec .txt-p3-wrapper{
//   height: 420px;
//   width: 100%;
//   /* background-color: lightcoral; */
//   padding: 80px 5px 0px 5px;
// }
// .md-p3-sec .txt-p3-wrapper .p3-row1{
//   height: 60px;
//   width: 100%;
//   /* background-color: lightgoldenrodyellow; */
//   padding: 0px 10px;
//   overflow: hidden;
// }


// .md-p3-sec .txt-p3-wrapper .p3-row1 p{
//   font-size: 30px;
//   font-family: sans-serif;
//   margin-top: 90px;
//   opacity: 0;
//   color: white;
// }

// .btm-p3-hed{
//   height: 209px;
//   width: 100%;
//   font-size: 120px;
//   display: flex;
//   justify-content: center;
//   font-weight: bolder;
//   text-transform: uppercase;
//   font-family: "Bebas Neue", sans-serif;
//    letter-spacing: -6px;
//    word-spacing: 20px;
//    opacity: 0;
//    color: white;
// }


// /* ........................................page4............................................. */
// /* 


// #page4 {
//     height: 100vh;
//     width: 100%;
//     background-color: rgb(0, 0, 0);
//     overflow: hidden;
// }




// .p4-mid-cont {
//     position: relative;
//     height: 100%;
//     width: 100%;
//     background-color: lightcyan;

// }

//  .back-headding {
//     height: 100%;
//     width: 500%;
//     background-color: lightcoral;
//     display: flex;
//     text-transform: uppercase;
// }


// .dv-Snickers {
//     height: 100%;
//     width: 100vw;
//     background-color: rgb(0, 0, 0);
    
// }


// .wraper-snikers {
//     position: absolute;
//     height: 100%;
//     width: 100%;
// }

// .wraper-snikers img {
//     height: 550px;
//     width: 370px;
//     object-fit: cover;

// }

// .dv-Galaxy {
//     height: 100%;
//     width: 100vw;
//     background-color: #735557
// }

// .dv-Lindt {
//     height: 100%;
//     width: 100vw;
//     background-color: #DCA06D;
// }

// .dv-Lindt img {
//     height: 570px;
//     width: 390px;
//     object-fit: cover;
// }

// .dv-Milkybar {
//     height: 100%;
//     width: 100vw;
//     background-color: #EFDCAB;
// }

// .dv-Fabelle {
//     height: 100%;
//     width: 100vw;
//     background-color: #FFB4B4;
// }

// .dv-Fabelle img {
//     height: 680px;
//     width: 420px;
//     object-fit: cover;
// }



// .back-headding h1 {
//     font-size: 15vw;
//     color: #ffffff;
// }








// @keyframes scroll-left {
//     0% {
//         transform: translateX(0%);
//     }

//     100% {
//         transform: translateX(-50%);
//     }
// } */ 


// /*  ............................................page 5................................. */
// #page5 {
//   position: relative;
//   height: 100vh;
//   width: 100%;
//   overflow: hidden;
// }

// #mainVideo {
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   z-index: 1;
//   transform: translateX(0);
// }

// .strip-container {
//   display: flex;
//   height: 100%;
//   width: 100%;
//   position: relative;
//   z-index: 2;
// }

// .video-strip {
//   position: relative;
//   width: 10%;
//   height: 100%;
//   overflow: hidden;
// }

// .video-strip::after {
//   content: "";
//   position: absolute;
//   top: 0;
//   left: calc(var(--i) * -100%);
//   width: 1000%;
//   height: 100%;
//   background: black;
//   background-image: url(''); /* fallback or screenshot frame */
//   background-repeat: no-repeat;
//   background-size: 1000% 100%;
//   background-position: left;
//   pointer-events: none;
// }

// .st-1 {
//   transform: translateY(-40%);
//   z-index: 3;
// }

// .st-2{
//    transform: translateY(-0%);
//   z-index: 3;
// }
// .st-3{
//    transform: translateY(-70%);
//   z-index: 3;
// }
// .st-4{
//    transform: translateY(-10%);
//   z-index: 3;
// }
// .st-5{
//    transform: translateY(-47%);
//   z-index: 3;
// }
// .st-6{
//    transform: translateY(-15%);
//   z-index: 3;
// }
// .st-7{
//    transform: translateY(-78%);
//   z-index: 3;
// }
// .st-8{
//    transform: translateY(-11%);
//   z-index: 3;
// }
// .st-9{
//    transform: translateY(-56%);
//   z-index: 3;
// }
// .st-10{
//    transform: translateY(-4%);
//   z-index: 3;
// }



// /* .....................page6........................ */

// #page6{
//    height: 100vh;
//    width: 100%;
//    background-color: black;
//    color: white;
// }

// .wrapper-txt-p6{
//   height: 14.28vh;
//   width: 100%;
//   background-color: rgb(0, 0, 0);
//   position: relative;
//   overflow: hidden;
//   border-bottom: 1px solid #616161;
// }

// .scale-dv{
//   position: absolute;
//   top: 52px;
//   height: 100%;
//   width: 100%;
//   background-color: black;
//    transition: all ease .7s;
//     transform: translate(0, -50%) scaleY(0);

// }

// .wrapper-txt-p6 p{
//   height: 100%;
//   width: 100%;
//   width: max-content;
//   position: absolute;
//   font-size: 60px;
//   font-family: Arial, Helvetica, sans-serif;
//   transition: all ease .7s;
//   padding: 0px 60px;
// }

// .wrapper-txt-p6:hover .scale-dv{
//    transform: translate(0, -50%) scaleY(1);
//      background-color: rgb(255, 255, 255);
// }
// .wrapper-txt-p6:hover p{
//   color: black;
// } */
// } 