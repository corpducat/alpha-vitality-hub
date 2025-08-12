<?php
/**
 * The template for displaying the footer
 */
?>
<footer class="bg-gradient-dark text-white">
  <div class="container py-16">
    <div class="grid lg:grid-cols-6 gap-8">
      <div class="lg:col-span-2">
        <a class="flex items-center space-x-2 mb-6" href="<?php echo esc_url(home_url('/')); ?>">
          <div class="h-8 w-8 rounded-lg bg-gradient-gold"></div>
          <span class="text-xl font-bold"><?php bloginfo('name'); ?></span>
        </a>
        <p class="text-white/70 mb-6 leading-relaxed">
          Science-backed solutions for men's health, vitality and intimate life quality.
        </p>
        <div class="flex space-x-4">
          <a class="text-white/70 hover:text-gold" href="#">FB</a>
          <a class="text-white/70 hover:text-gold" href="#">IG</a>
          <a class="text-white/70 hover:text-gold" href="#">YT</a>
          <a class="text-white/70 hover:text-gold" href="#">X</a>
        </div>
      </div>
      <div class="lg:col-span-4 grid md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-sm font-semibold text-gold mb-4">Company</h3>
          <?php
            wp_nav_menu([
              'theme_location' => 'footer',
              'container' => false,
              'menu_class' => 'space-y-3',
              'fallback_cb' => false,
            ]);
          ?>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
      <p class="text-sm text-white/50 mb-4 md:mb-0">© <?php echo date('Y'); ?> <?php bloginfo('name'); ?>.</p>
    </div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>