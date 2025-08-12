<?php
/**
 * Template for WooCommerce pages
 */
get_header();
?>
<main id="primary" class="container py-8">
  <?php woocommerce_content(); ?>
</main>
<?php get_footer(); ?>