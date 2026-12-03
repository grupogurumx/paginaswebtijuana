<?php
/**
 * Encabezado de páginas interiores: la foto en un arco que se abre.
 *
 * @package puente-nichupte
 */
$title = isset( $args['title'] ) ? $args['title'] : get_the_title();
$lead  = isset( $args['lead'] ) ? $args['lead'] : '';
$meta  = isset( $args['meta'] ) ? $args['meta'] : '';
$img   = isset( $args['img'] ) ? $args['img'] : '';
?>
<section class="pn-phero" data-fundo="claro">
	<div class="pn-wrap pn-phero__grade">
		<div class="pn-phero__txt">
			<?php pn_breadcrumbs(); ?>
			<h1 class="pn-phero__titulo" data-texto="h"><?php echo wp_kses_post( $title ); ?></h1>
			<?php if ( $lead ) : ?><p class="pn-phero__lead" data-texto="p"><?php echo esc_html( $lead ); ?></p><?php endif; ?>
			<?php if ( $meta ) : ?><div class="pn-phero__meta" data-texto="ctn"><?php echo wp_kses_post( $meta ); ?></div><?php endif; ?>
		</div>
		<div class="pn-phero__foto" data-texto="slide">
			<?php echo $img ? $img : pn_photo( 'puente-nichupte-zona-hotelera-panoramica', '', true ); // phpcs:ignore ?>
		</div>
	</div>
</section>
