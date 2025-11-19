<div class="facility__map">
   <!-- <div id="overlay" class="overlay"></div> -->
   <div id="overlay" class="overlay" aria-hidden="true">
      <!-- floating label that follows the mouse -->
      <div id="overlayCloseLabel" class="overlay-close-label" aria-hidden="true">
         <img src="asset/images/icon/close.svg" alt="">
      </div>
   </div>

   <!-- SIDE PANEL -->
   <div id="sidePanel" class="side-panel">
      <div class="close-btn" onclick="closePanel()">
         <i class="fa-solid fa-xmark"></i>
      </div>

      <h4 class="title" id="panelTitle"></h4>
      <p class="address" id="panelAddress"></p>

      <div class="type">
         <div>
            <span>Type</span>
            <div class="icon">
               <img id="panelIcon" src="" alt="">
               <h4 id="panelType"></h4>
            </div>
         </div>

         <div>
            <span>Region</span>
            <div class="icon">
               <h4 id="panelRegion"></h4>
            </div>
         </div>
      </div>

      <div class="row sidelist">
         <div class="col-lg-6">
            <h5>Capabilities</h5>
            <ul id="panelCapabilities"></ul>
         </div>

         <div class="col-lg-6">
            <h5>Services</h5>
            <ul id="panelService"></ul>
         </div>
      </div>

      <div class="contacts">
         <h3>Contact Branch</h3>

         <div class="row">
            <div class="col-lg-7 mb-4 mb-lg-0">
               <div class="contacts_card">
                  <img src="asset/images/icon/mail-color.png" alt="">
                  <div>
                     <h5>Email</h5>
                     <p id="panelEmail"></p>
                  </div>
               </div>
            </div>

            <div class="col-lg-5">
               <div class="contacts_card">
                  <img src="asset/images/icon/phone-color.png" alt="">
                  <div>
                     <h5>Phone</h5>
                     <p id="panelPhone"></p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>

   <!-- FILTER BUTTONS -->
   <div class="dropdown">
      <button class="dropdown-toggle" type="button" data-bs-toggle="dropdown">
         <img src="asset/images/icon/filter.png" alt=""> Filter By
      </button>

      <div class="dropdown-menu">

         <!-- REGION FILTERS -->
         <div class="dropdown-menu-filter">
            <h4>Region</h4>

            <div class="form-check">
               <input id="north-america" class="form-check-input region-filter" type="checkbox" value="North America">
               <label for="north-america" class="form-check-label">North America</label>
            </div>

            <div class="form-check">
               <input id="canada" class="form-check-input region-filter" type="checkbox" value="Canada">
               <label for="canada" class="form-check-label">Canada</label>
            </div>

            <div class="form-check">
               <input id="europe" class="form-check-input region-filter" type="checkbox" value="Europe">
               <label for="europe" class="form-check-label">Europe</label>
            </div>

            <div class="form-check">
               <input id="asia" class="form-check-input region-filter" type="checkbox" value="Asia">
               <label for="asia" class="form-check-label">Asia</label>
            </div>

            <div class="form-check">
               <input id="middle-east" class="form-check-input region-filter" type="checkbox" value="Middle East">
               <label for="middle-east" class="form-check-label">Middle East</label>
            </div>

            <div class="form-check">
               <input id="pacific" class="form-check-input region-filter" type="checkbox" value="Pacific">
               <label for="pacific" class="form-check-label">Pacific</label>
            </div>

         </div>

         <!-- FACILITY FILTERS -->
         <div class="dropdown-menu-filter">
            <h4>Facility Type</h4>

            <div class="form-check">
               <input id="north-america" class="form-check-input region-filter" type="checkbox" value="North America">
               <label for="north-america" class="form-check-label">North America</label>
            </div>

            <div class="form-check">
               <input id="canada" class="form-check-input region-filter" type="checkbox" value="Canada">
               <label for="canada" class="form-check-label">Canada</label>
            </div>

            <div class="form-check">
               <input id="europe" class="form-check-input region-filter" type="checkbox" value="Europe">
               <label for="europe" class="form-check-label">Europe</label>
            </div>

            <div class="form-check">
               <input id="asia" class="form-check-input region-filter" type="checkbox" value="Asia">
               <label for="asia" class="form-check-label">Asia</label>
            </div>

            <div class="form-check">
               <input id="middle-east" class="form-check-input region-filter" type="checkbox" value="Middle East">
               <label for="middle-east" class="form-check-label">Middle East</label>
            </div>

            <div class="form-check">
               <input id="pacific" class="form-check-input region-filter" type="checkbox" value="Pacific">
               <label for="pacific" class="form-check-label">Pacific</label>
            </div>

         </div>

      </div>
   </div>

   <div id="map"></div>
</div>