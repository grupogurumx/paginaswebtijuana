<?php
/**
 * Entrada individual.
 *
 * @package puente-nichupte
 */
get_header();
while ( have_posts() ) :
	the_post();
	$cats = get_the_category();
	$meta = '<span>' . esc_html( get_the_date( 'j \d\e F \d\e Y' ) ) . '</span><span>' . esc_html( pn_reading_time() ) . ' min de lectura</span>';
	if ( $cats ) {
		$meta = '<span>' . esc_html( $cats[0]->name ) . '</span>' . $meta;
	}
	get_template_part( 'template-parts/page-hero', null, array(
		'title' => get_the_title(),
		'meta'  => $meta,
		'img'   => pn_post_image( get_the_ID(), 'full' ),
	) );
	$share = rawurlencode( get_permalink() );
	$st    = rawurlencode( get_the_title() );
	?>
	<div class="pn-wrap">
		<div class="pn-conteudo">
			<article <?php post_class( 'pn-entry' ); ?>>
				<?php the_content(); ?>
				<div class="pn-tags"><?php the_tags( '', '' ); ?></div>
				<div class="pn-share">
					<strong>Compartir:</strong>
					<a href="https://wa.me/?text=<?php echo esc_attr( $st . '%20' . $share ); ?>" target="_blank" rel="noopener">WhatsApp</a>
					<a href="https://www.facebook.com/sharer/sharer.php?u=<?php echo esc_attr( $share ); ?>" target="_blank" rel="noopener">Facebook</a>
					<a href="https://twitter.com/intent/tweet?url=<?php echo esc_attr( $share ); ?>&amp;text=<?php echo esc_attr( $st ); ?>" target="_blank" rel="noopener">X</a>
					<a href="https://www.linkedin.com/sharing/share-offsite/?url=<?php echo esc_attr( $share ); ?>" target="_blank" rel="noopener">LinkedIn</a>
				</div>
			</article>
			<?php get_template_part( 'template-parts/sidebar' ); ?>
		</div>
	</div>
	<?php
	$related = new WP_Query( array(
		'posts_per_page'      => 3,
		'post__not_in'        => array( get_the_ID() ),
		'category__in'        => wp_list_pluck( $cats, 'term_id' ),
		'ignore_sticky_posts' => true,
	) );
	if ( $related->have_posts() ) :
		?>
		<section class="pn-secao pn-secao--arena">
			<div class="pn-wrap">
				<header class="pn-cabeca"><span class="pn-rotulo" data-texto="ctn">Sigue leyendo</span><h2 class="pn-titulo-l" data-texto="h">Artículos relacionados</h2></header>
				<div class="pn-posts">
					<?php
					$i = 0;
					while ( $related->have_posts() ) :
						$related->the_post();
						get_template_part( 'template-parts/post-card', null, array( 'delay' => $i * 80 ) );
						$i++;
					endwhile;
					wp_reset_postdata();
					?>
				</div>
			</div>
		</section>
		<?php
	endif;
endwhile;
get_template_part( 'template-parts/contact-section' );
get_footer();
