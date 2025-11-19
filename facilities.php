<?php include "include/head.php"; ?>
<?php include "include/header.php"; ?>
<!-- Leaflet CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

<div style="min-height: 50vh;">
   <!-- facility section start -->
   <section class="facility facility__page">
      <div class="l__container">
         <div class="row">
            <div class="col-lg-5">
               <div class="section__title">
                  <h2>Our Facilities</h2>
                  <p>Infrastructure for operational excellence. Facilities with security, logistics, and capacity.</p>
               </div>
            </div>
            <div class="col-lg-7">
               <ul class="list">
                  <li>
                     <div class="list__icon">
                        <img src="asset/images/icon/office.svg" alt="">
                        <h6>office</h6>
                     </div>
                  </li>
                  <li>
                     <div class="list__icon">
                        <img src="asset/images/icon/warehouse.svg" alt="">
                        <h6>Warehouse</h6>
                     </div>
                  </li>
                  <li>
                     <div class="list__icon">
                        <img src="asset/images/icon/bonded.svg" alt="">
                        <h6>Bonded Warehouse</h6>
                     </div>
                  </li>
                  <li>
                     <div class="list__icon">
                        <img src="asset/images/icon/assembly.svg" alt="">
                        <h6>Assembly unit</h6>
                     </div>
                  </li>
               </ul>
            </div>
         </div>

      </div>
      <?php include "include/facility.php"; ?>

   </section>
   <!-- facility section end -->
</div>

<?php include "include/cta.php"; ?>


<?php include "include/footer.php"; ?>
<!-- Leaflet JS -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<?php include "include/script.php"; ?>