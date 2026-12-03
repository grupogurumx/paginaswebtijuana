<?php
/**
 * Página Galería (slug: galeria). Muestra el banco de fotos del tema y,
 * debajo, el contenido editable de la página (puedes agregar bloques Galería).
 *
 * @package puente-nichupte
 */
get_header();
while ( have_posts() ) :
	the_post();
	get_template_part( 'template-parts/page-hero', null, array(
		'lead' => has_excerpt() ? get_the_excerpt() : 'Fotografías del Puente Nichupté: laguna, manglar, atardeceres y la Zona Hotelera de Cancún.',
		'img'  => pn_photo( 'puente-nichupte-manglar-vista-aerea', '', true ),
	) );
	?>
	<section class="pn-secao" style="padding-top:70px">
		<div class="pn-wrap">
			<div class="pn-mosaico">
				<?php
				$n = 1;
				foreach ( pn_photos() as $slug => $alt ) {
					printf(
						'<a class="pn-g%1$d" data-texto="slide" href="%2$s" data-pn-zoom data-caption="%3$s">%4$s</a>',
						$n,
						pn_img( $slug . '.jpg' ),
						esc_attr( $alt ),
						pn_photo( $slug, '', false, '(max-width:760px) 50vw, 33vw' ) // phpcs:ignore
					);
					$n++;
				}
				?>
			</div>
			<div class="pn-entry" style="margin-top:60px"><?php the_content(); ?></div>
		</div>
	</section>
	<?php
endwhile;
get_template_part( 'template-parts/contact-section' );
get_footer();
