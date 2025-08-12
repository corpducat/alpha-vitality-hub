<?php
/**
 * Main template file
 */
get_header();
?>
<main id="primary" class="container py-8">
  <?php if (is_woocommerce() || function_exists('is_shop') && is_shop()) : ?>
    <?php woocommerce_content(); ?>
  <?php else : ?>
    <?php if (have_posts()) : ?>
      <div class="grid gap-8">
        <?php while (have_posts()) : the_post(); ?>
          <article id="post-<?php the_ID(); ?>" <?php post_class('prose max-w-none'); ?>>
            <h2 class="text-2xl font-bold"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
            <div class="entry-content">
              <?php the_excerpt(); ?>
            </div>
          </article>
        <?php endwhile; ?>
        <div class="pagination">
          <?php the_posts_pagination(); ?>
        </div>
      </div>
    <?php else : ?>
      <p><?php esc_html_e('No posts found.', 'confidex'); ?></p>
    <?php endif; ?>
  <?php endif; ?>
</main>
<?php
get_footer();