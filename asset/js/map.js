const map = L.map("map", { zoomControl: false }).setView([20, 10], 2);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
L.control.zoom({ position: "bottomleft" }).addTo(map);

const markerImages = {
   office: "asset/images/icon/office.svg",
   assembly_unit: "asset/images/icon/assembly.svg",
   warehouse: "asset/images/icon/warehouse.svg",
   bonded_warehouse: "asset/images/icon/bonded.svg"
};

let allLocations = [];

const markersByType = {
   office: [],
   assembly_unit: [],
   warehouse: [],
   bonded_warehouse: []
};

/* ---------------------- RENDER MARKERS ---------------------- */
function renderMarkers(locations) {
   Object.values(markersByType).forEach(list => {
      list.forEach(marker => map.removeLayer(marker));
   });

   Object.keys(markersByType).forEach(k => markersByType[k] = []);

   locations.forEach(loc => {
      const imgSrc = markerImages[loc.type] || markerImages.office;

      const icon = L.divIcon({
         html: `<div class="marker-dot"><img src="${imgSrc}"></div>`,
         className: "",
         iconSize: [40, 40],
         iconAnchor: [20, 20]
      });

      const marker = L.marker([loc.lat, loc.lng], { icon });

      marker.on("click", () => openPanel(loc));

      marker.on("mouseover", function () {
         this.openPopup();
         this.setZIndexOffset(1000);
      });

      marker.on("mouseout", function () {
         this.closePopup();
         this.setZIndexOffset(0);
      });

      marker.bindPopup(`
         <div class="popup-card">
            <div class="popup-card-head">
               <img src="${imgSrc}">
               <h3>${loc.type.replace(/_/g, " ")}</h3>
            </div>
            <div class="popup-card-body">
               <h4>${loc.name}</h4>
               <p>${loc.address}</p>
            </div>
         </div>
      `);

      marker.addTo(map);
      markersByType[loc.type].push(marker);
   });
}

/* ---------------------- LOAD DATA ---------------------- */
fetch("data.json")
   .then(res => res.json())
   .then(locations => {
      allLocations = locations;
      renderMarkers(locations);
   });

/* ---------------------- OPEN PANEL ---------------------- */
function openPanel(data) {
   document.getElementById("panelTitle").innerText = data.name;
   document.getElementById("panelType").innerText = data.type.replace(/_/g, " ");
   document.getElementById("panelPhone").innerText = data.phone;
   document.getElementById("panelEmail").innerText = data.email;
   document.getElementById("panelAddress").innerText = data.address;
   document.getElementById("panelRegion").innerText = data.region;

   document.getElementById("panelIcon").src = markerImages[data.type];

   const capList = document.getElementById("panelCapabilities");
   capList.innerHTML = "";
   data.capabilities.forEach(c => {
      const li = document.createElement("li");
      li.innerText = c;
      capList.appendChild(li);
   });

   const capSection = document.querySelector(".col-lg-6"); // Get the section element containing the list
   if (capList.children.length === 0) {
      capSection.style.display = "none"; // Hide the section
   } else {
      capSection.style.display = "block"; // Show the section if not empty
   }

   const serviceList = document.getElementById("panelService");
   serviceList.innerHTML = "";
   data.service.forEach(s => {
      const li = document.createElement("li");
      li.innerText = s;
      serviceList.appendChild(li);
   });

   document.getElementById("sidePanel").classList.add("active");
   document.getElementById("overlay").classList.add("active");
   document.getElementById("map").classList.add("blur");
}

function closePanel() {
   document.getElementById("sidePanel").classList.remove("active");
   document.getElementById("overlay").classList.remove("active");
   document.getElementById("map").classList.remove("blur");
}

document.getElementById("overlay").addEventListener("click", closePanel);

/* ---------------------- FILTER LOGIC ---------------------- */
function applyFilters() {
   const regionFilters = [...document.querySelectorAll(".region-filter:checked")]
      .map(el => el.value);

   const typeFilters = [...document.querySelectorAll(".type-filter:checked")]
      .map(el => el.value);

   let filtered = allLocations;

   if (regionFilters.length > 0) {
      filtered = filtered.filter(loc => regionFilters.includes(loc.region));
   }

   if (typeFilters.length > 0 && !typeFilters.includes("all")) {
      filtered = filtered.filter(loc => typeFilters.includes(loc.type));
   }

   renderMarkers(filtered);
}

document.querySelectorAll(".region-filter, .type-filter")
   .forEach(cb => cb.addEventListener("change", applyFilters));

document.querySelectorAll('.form-check label, .form-check input').forEach(el => {
   el.addEventListener('click', function (e) {
      e.stopPropagation();
   });
});





// Ensure this runs after DOM loaded (or place at bottom of page)
(function () {
   const overlay = document.getElementById('overlay');
   const label = document.getElementById('overlayCloseLabel');
   const closeBtn = document.querySelector('.close-btn');
   let overlayActive = false;

   // Show/hide label when overlay becomes active/inactive
   // (If you already toggle overlay.classList.add('active') elsewhere,
   //  ensure this handler keeps in sync. We also observe class changes below.)
   const updateOverlayState = () => {
      overlayActive = overlay.classList.contains('active');
      if (!overlayActive) {
         label.style.opacity = '0';
      } else {
         label.style.opacity = ''; // follow CSS
      }
   };

   // Watch for class changes on overlay to keep label in sync
   const obs = new MutationObserver(updateOverlayState);
   obs.observe(overlay, { attributes: true, attributeFilter: ['class'] });
   updateOverlayState();

   // Move label with mouse when overlay active
   function onMouseMove(e) {
      if (!overlayActive) return;
      // small offset so label doesn't sit exactly on pointer
      const offsetX = 18;
      const offsetY = 8;

      // Clamp inside viewport margins to avoid getting cropped
      const pad = 12;
      const x = Math.min(Math.max(e.clientX + offsetX, pad), window.innerWidth - pad);
      const y = Math.min(Math.max(e.clientY - offsetY, pad), window.innerHeight - pad);

      label.style.left = x + 'px';
      label.style.top = y + 'px';

      // check distance to close button center, highlight when close
      if (closeBtn) {
         const rect = closeBtn.getBoundingClientRect();
         const cx = rect.left + rect.width / 2;
         const cy = rect.top + rect.height / 2;
         const dx = e.clientX - cx;
         const dy = e.clientY - cy;
         const dist = Math.sqrt(dx * dx + dy * dy);

         const THRESHOLD = Math.max(48, Math.min(120, rect.width * 1.5)); // adaptable
         if (dist <= THRESHOLD) {
            label.classList.add('hover-target');
         } else {
            label.classList.remove('hover-target');
         }
      }
   }

   // Keep label shown when mouse enters overlay and hidden on leave
   overlay.addEventListener('mouseenter', (e) => {
      updateOverlayState();
      if (!overlayActive) return;
      label.style.opacity = ''; // show via CSS
      window.addEventListener('mousemove', onMouseMove);
   });

   overlay.addEventListener('mouseleave', (e) => {
      label.classList.remove('hover-target');
      window.removeEventListener('mousemove', onMouseMove);
      // keep overlay active state to decide final visibility
      label.style.opacity = '0';
   });

   // Clicking the overlay still closes the panel as before
   overlay.addEventListener('click', (e) => {
      // If the user clicked exactly on the label (unlikely, pointer-events:none), ignore
      // But if they click anywhere on overlay, close the panel:
      if (typeof closePanel === 'function') closePanel();
   });

   // Make the label respond on keyboard focus for accessibility:
   if (closeBtn) {
      closeBtn.addEventListener('focus', () => {
         label.classList.add('hover-target');
         // position label near close button center
         const rect = closeBtn.getBoundingClientRect();
         const x = rect.left + rect.width / 2;
         const y = rect.top + rect.height / 2;
         label.style.left = x + 'px';
         label.style.top = y + 'px';
      });
      closeBtn.addEventListener('blur', () => {
         label.classList.remove('hover-target');
      });
   }

   // Prevent label / overlay logic from breaking dropdown: stop propagation on inputs/labels
   document.querySelectorAll('.form-check label, .form-check input').forEach(el => {
      el.addEventListener('click', function (ev) { ev.stopPropagation(); });
   });

})();
