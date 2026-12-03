<?php
/**
 * Tarjeta de entrada.
 *
 * @package puente-nichupte
 */
$feature = ! empty( $args['feature'] );
$cats    = get_the_category();
?>
<article class="pn-post<?php echo $feature ? ' pn-post--destaque' : ''; ?>" data-texto="ctn">
	<a class="pn-post__img" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
		<?php echo pn_post_image( get_the_ID(), $feature ? 'large' : 'pn-card' ); // phpcs:ignore ?>
	</a>
	<div class="pn-post__corpo">
		<div class="pn-post__meta">
			<?php if ( $cats ) : ?><span><?php echo esc_html( $cats[0]->name ); ?></span><?php endif; ?>
			<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date( 'j M Y' ) ); ?></time>
			<span><?php echo esc_html( pn_reading_time() ); ?> min</span>
		</div>
		<h3 class="pn-post__titulo"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
		<p class="pn-post__resumo"><?php echo esc_html( get_the_excerpt() ); ?></p>
	</div>
</article>
