<?php
/**
 * Confidex theme functions and definitions
 */

if (!defined('CONFIDEX_VERSION')) {
  define('CONFIDEX_VERSION', '1.0.0');
}

// Theme setup
add_action('after_setup_theme', function () {
  add_theme_support('title-tag');
  add_theme_support('post-thumbnails');
  add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption']);
  add_theme_support('woocommerce');
  add_theme_support('wc-product-gallery-zoom');
  add_theme_support('wc-product-gallery-lightbox');
  add_theme_support('wc-product-gallery-slider');

  register_nav_menus([
    'primary' => __('Primary Menu', 'confidex'),
    'footer'  => __('Footer Menu', 'confidex'),
  ]);
});

// Enqueue assets
add_action('wp_enqueue_scripts', function () {
  $theme_uri = get_template_directory_uri();
  wp_enqueue_style('confidex-style', $theme_uri . '/assets/css/style.css', [], CONFIDEX_VERSION);
  // Avoid enqueuing the React app bundle in WP; use only minimal theme JS
  wp_enqueue_script('confidex-mobile-menu', $theme_uri . '/assets/js/mobile-menu.js', [], CONFIDEX_VERSION, true);
});

// WooCommerce image sizes (optional)
add_filter('woocommerce_get_image_size_thumbnail', function ($size) {
  return [ 'width' => 300, 'height' => 300, 'crop' => 1 ];
});

// Disable WooCommerce default styles (optional if conflicts)
// add_filter('woocommerce_enqueue_styles', '__return_empty_array');