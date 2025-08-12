<?php
/**
 * The header for our theme
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<header class="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
  <div class="container flex h-16 items-center justify-between">
    <a class="flex items-center space-x-2" href="<?php echo esc_url(home_url('/')); ?>">
      <div class="h-8 w-8 rounded-lg bg-gradient-primary"></div>
      <span class="text-xl font-bold text-navy"><?php bloginfo('name'); ?></span>
    </a>

    <nav class="hidden md:flex items-center space-x-6">
      <?php
        wp_nav_menu([
          'theme_location' => 'primary',
          'container' => false,
          'menu_class' => 'flex space-x-6',
          'fallback_cb' => false,
          'items_wrap' => '<ul class="flex space-x-6">%3$s</ul>',
          'link_before' => '',
          'link_after' => '',
        ]);
      ?>
    </nav>

    <div class="flex items-center space-x-4">
      <a class="hidden sm:flex text-sm font-medium" href="#">Sign In</a>
      <a class="hidden sm:flex text-sm font-medium" href="#">Subscribe</a>
      <button class="md:hidden" aria-label="Toggle menu" id="mobile-menu-toggle">☰</button>
    </div>
  </div>

  <div class="md:hidden border-t border-border/50 bg-background/95 backdrop-blur hidden" id="mobile-menu">
    <?php
      wp_nav_menu([
        'theme_location' => 'primary',
        'container' => false,
        'menu_class' => 'container py-4 space-y-2',
        'fallback_cb' => false,
      ]);
    ?>
  </div>
</header>