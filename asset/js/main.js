(function ($) {
   "use strict";


   /*--------------------------------------------------------------
     FullHeight
   --------------------------------------------------------------*/
   // function fullHeight() {
   //   $('.full-height').css("height", $(window).height());
   // }

   function dynamicCurrentMenuClass(selector) {
      let FileName = window.location.href.split("/").reverse()[0];

      selector.find("li").each(function () {
         let anchor = $(this).find("a");
         if ($(anchor).attr("href") == FileName) {
            $(this).addClass("current");
         }
      });
      // if any li has .current elmnt add class
      selector.children("li").each(function () {
         if ($(this).find(".current").length) {
            $(this).addClass("current");
         }
      });
      // if no file name return
      if ("" == FileName) {
         selector.find("li").eq(0).addClass("current");
      }
   }

   if ($(".main-menu__list").length) {
      // dynamic current class
      let mainNavUL = $(".main-menu__list");
      dynamicCurrentMenuClass(mainNavUL);
   }


   if ($(".main-menu__list").length && $(".mobile-nav__container").length) {
      let navContent = document.querySelector(".main-menu__list").outerHTML;
      let mobileNavContainer = document.querySelector(".mobile-nav__container");
      mobileNavContainer.innerHTML = navContent;
   }

   if ($(".mobile-nav__container .main-menu__list").length) {
      let dropdownAnchor = $(
         ".mobile-nav__container .main-menu__list .dropdown > a"
      );
      dropdownAnchor.each(function () {
         let self = $(this);
         let toggleBtn = document.createElement("BUTTON");
         toggleBtn.setAttribute("aria-label", "dropdown toggler");
         toggleBtn.innerHTML = "<i class='fa fa-angle-down'></i>";
         self.append(function () {
            return toggleBtn;
         });
         self.find("button").on("click", function (e) {
            e.preventDefault();
            let self = $(this);
            self.toggleClass("expanded");
            self.parent().toggleClass("expanded");
            self.parent().parent().children("ul").slideToggle();
         });
      });
   }

   if ($(".mobile-nav__toggler").length) {
      $(".mobile-nav__toggler").on("click", function (e) {
         e.preventDefault();
         $(".mobile-nav__wrapper").toggleClass("expanded");
         $("body").toggleClass("locked");
      });
   }

   if ($(".search-toggler").length) {
      $(".search-toggler").on("click", function (e) {
         e.preventDefault();
         $(".search-popup").toggleClass("active");
         $(".mobile-nav__wrapper").removeClass("expanded");
         $("body").toggleClass("locked");
      });
   }
})(jQuery);


$(".accordion__item--title").on("click", function () {
   const parentItem = $(this).closest(".accordion__item");
   const content = parentItem.find(".accordion__item--content");

   // Toggle this item
   parentItem.toggleClass("active");
   content.slideToggle("fast");

   // Close other items
   $(".accordion__item").not(parentItem).removeClass("active")
      .find(".accordion__item--content").slideUp("fast");
});


$('input[name=date_of_appointment]').attr('min', new Date().toISOString().substring(0, 10))


$('.service__carousel').owlCarousel({
   loop: true,
   margin: 20,
   responsiveClass: true,
   autoplay: false,
   autoplayHoverPause: true,
   autoplaySpeed: 600,
   navText: [
      '<i class="fa-solid fa-chevron-left"></i>',
      '<i class="fa-solid fa-chevron-right"></i>'
   ],
   responsive: {
      0: {
         items: 1,
         dots: true,
         nav: false,
      },
      768: {
         items: 2,
         dots: false,
         nav: true,
      },
      1000: {
         items: 3,
         dots: true,
         nav: true,
      },
      1100: {
         items: 3,
         dots: true,
         nav: true,
      },
      1200: {
         items: 3,
         dots: true,
         nav: true,
      },
   },
},
);



$(function () {
   const MD_BREAKPOINT = 992; // <768px => enable. Change to 992 if your "md" is 992.

   const $tabs = $('.office .tab .tab__buttons');

   function toggleTabsCarousel() {
      const isBelowMd = window.innerWidth < MD_BREAKPOINT;

      if (isBelowMd) {
         if (!$tabs.hasClass('owl-carousel')) {
            $tabs.addClass('owl-carousel owl-theme');
            if ($.fn.owlCarousel) {
               $tabs.owlCarousel({
                  autoWidth: true,
                  margin: 16,
                  dots: false,
                  nav: true,
                  navText: [
                     '<i class="fas fa-chevron-left"></i>',
                     '<i class="fas fa-chevron-right"></i>'
                  ],
                  responsive: {
                     0: {
                        items: 2
                     },
                     480: {
                        items: 3
                     },
                     640: {
                        items: 3
                     }
                  }
               });
            }
         }
      } else {
         if ($tabs.hasClass('owl-carousel')) {
            // Destroy Owl (if initialized) and clean up
            if ($tabs.data('owl.carousel')) {
               $tabs.trigger('destroy.owl.carousel');
            }
            $tabs.removeClass('owl-carousel owl-theme owl-loaded');
            // If any wrappers remain (depends on Owl version), unwrap safely
            $tabs.find('.owl-stage-outer').children().unwrap();
            $tabs.find('.owl-stage').children().unwrap();
            $tabs.find('.owl-item').children().unwrap();
         }
      }
   }

   // Init + responsive toggle
   toggleTabsCarousel();
   $(window).on('resize orientationchange', debounce(toggleTabsCarousel, 150));

   function debounce(fn, wait) {
      let t;
      return function () {
         clearTimeout(t);
         t = setTimeout(() => fn.apply(this, arguments), wait);
      };
   }
});


// const map = L.map("map", { zoomControl: false }).setView([20, 10], 2);
// L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
// L.control.zoom({ position: "bottomleft" }).addTo(map);


// const markerImages = {
//    office: "asset/images/icon/office.svg",
//    assembly_unit: "asset/images/icon/assembly.svg",
//    warehouse: "asset/images/icon/warehouse.svg",
//    bonded_warehouse: "asset/images/icon/bonded.svg"
// };

// // Store all markers
// const markersByType = {
//    office: [],
//    assembly_unit: [],
//    warehouse: [],
//    bonded_warehouse: []
// };



// // Load JSON data dynamically
// fetch("data.json")
//    .then(res => res.json())
//    .then(locations => {
//       locations.forEach(loc => {
//          // Ensure loc.type exists in markerImages
//          const imgSrc = markerImages[loc.type] || markerImages["office"];

//          const icon = L.divIcon({
//             html: `
//                <div class="marker-dot">
//                   <img src="${imgSrc}"/>
//                </div>
//             `,
//             className: "",
//             iconSize: [40, 40],
//             iconAnchor: [20, 20]
//          });

//          const marker = L.marker([loc.lat, loc.lng], { icon });

//          const formattedType = loc.type
//             .replace(/_/g, " ")
//             .replace(/\b\w/g, (c) => c.toUpperCase());

//          marker.bindPopup(`
//             <div class="popup-card">
//                <div class="popup-card-head">
//                   <img src="${imgSrc}"/>
//                   <h3>${formattedType}</h3>
//                </div>
//                   <div class="popup-card-body">
//                      <h4>${loc.name}</h4>
//                      <p>${loc.address}</p>
//                   </div>
//             </div>
//          `);

//          marker.on("mouseover", function () {
//             this.openPopup();
//             this.setZIndexOffset(1000); // bring marker on top
//          });

//          marker.on("mouseout", function () {
//             this.closePopup();
//             this.setZIndexOffset(0); // reset
//          });


//          marker.on("click", () => openPanel(loc));

//          marker.addTo(map);
//          markersByType[loc.type].push(marker);
//       });
//    })
//    .catch(err => console.error("Error loading JSON:", err));


// // SIDE PANEL FUNCTIONS
// function openPanel(data) {
//    // Set title, type, address, region, country
//    document.getElementById("panelTitle").innerText = data.name;
//    document.getElementById("panelType").innerText = data.type.replace(/_/g, " ").toLowerCase();
//    document.getElementById("panelPhone").innerText = data.phone;
//    document.getElementById("panelEmail").innerText = data.email;
//    document.getElementById("panelAddress").innerText = data.address;
//    document.getElementById("panelRegion").innerText = data.region;

//    // ⭐ Set icon image
//    const iconSrc = markerImages[data.type] || markerImages["office"];
//    document.getElementById("panelIcon").src = iconSrc;

//    // ⭐ Fill capabilities list
//    const capList = document.getElementById("panelCapabilities");
//    capList.innerHTML = ""; // clear old items
//    data.capabilities.forEach(item => {
//       const li = document.createElement("li");
//       li.textContent = item;
//       capList.appendChild(li);
//    });

//    // ⭐ Fill services list
//    const serviceList = document.getElementById("panelService");
//    serviceList.innerHTML = ""; // clear old items
//    data.service.forEach(item => {
//       const li = document.createElement("li");
//       li.textContent = item;
//       serviceList.appendChild(li);
//    });

//    // Open panel + overlay + blur
//    document.getElementById("sidePanel").classList.add("active");
//    document.getElementById("overlay").classList.add("active");
//    document.getElementById("map").classList.add("blur");
// }


// function closePanel() {
//    document.getElementById("sidePanel").classList.remove("active");
//    document.getElementById("overlay").classList.remove("active");

//    document.getElementById("map").classList.remove("blur");
// }

// const overlay = document.getElementById("overlay");
// const closeBtn = document.getElementById("closeBtn");

// // Show close button when mouse enters overlay
// overlay.addEventListener("mouseenter", () => {
//    closeBtn.classList.add("show");
// });

// // Hide close button when mouse leaves overlay
// overlay.addEventListener("mouseleave", () => {
//    closeBtn.classList.remove("show");
// });


// // ⭐ Close when clicking the overlay
// document.getElementById("overlay").addEventListener("click", closePanel);

