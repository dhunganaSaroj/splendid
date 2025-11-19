<?php include "include/head.php"; ?>
<?php include "include/header.php"; ?>
<!-- Leaflet CSS -->
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

<div style="min-height: 50vh;">
   <section class="page__info--error">
      <div class="l__container">
         <div class="box">
            <span>404</span>
            <div class="section__title">
               <h1>Something’s wrong here</h1>
            </div>
            <p>This is a 404 error, which means you’ve clicked on a bad link or entered an invalid URL.</p>
            <a href="" class="l__button l__button--primary">Back to Homepage</a>
         </div>
      </div>
   </section>
</div>

<?php include "include/cta.php"; ?>


<?php include "include/footer.php"; ?>
<!-- Leaflet JS -->
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<?php include "include/script.php"; ?>