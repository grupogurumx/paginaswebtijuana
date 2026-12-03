<?php
/**
 * Sección de contacto con formulario (capta prospectos).
 *
 * @package puente-nichupte
 */
$interest = isset( $args['interest'] ) ? $args['interest'] : '';
?>
<section class="pn-contato" id="contacto" data-fundo="claro">
	<div class="pn-wrap pn-contato__grade">
		<div class="pn-contato__txt">
			<span class="pn-rotulo" data-texto="ctn">Contacto</span>
			<h2 class="pn-titulo-l"><span data-texto="h">Que te vean</span> <em class="pn-cursiva" data-texto="a">quienes cruzan</em></h2>
			<p data-texto="p">Si tienes un negocio, hotel, desarrollo inmobiliario o servicio en Cancún, te ayudamos a llegar a la audiencia que consulta horarios, rutas y noticias del puente.</p>
			<ul class="pn-lista" data-texto="ctn">
				<li>Banners y patrocinio de secciones de alto tráfico: horarios, transporte, galería.</li>
				<li>Artículos patrocinados y reseñas posicionadas en Google.</li>
				<li>Paquetes para hoteles, tours, restaurantes y desarrollos en la Zona Hotelera.</li>
			</ul>
			<ul class="pn-contato__canais" data-texto="ctn">
				<?php if ( pn_opt( 'whatsapp' ) ) : ?>
					<li><?php echo pn_icon( 'phone' ); // phpcs:ignore ?><a href="https://wa.me/<?php echo esc_attr( preg_replace( '/\D/', '', pn_opt( 'whatsapp' ) ) ); ?>" target="_blank" rel="noopener">WhatsApp directo</a></li>
				<?php endif; ?>
				<?php if ( pn_opt( 'contact_email' ) ) : ?>
					<li><?php echo pn_icon( 'mail' ); // phpcs:ignore ?><a href="mailto:<?php echo esc_attr( antispambot( pn_opt( 'contact_email' ) ) ); ?>"><?php echo esc_html( antispambot( pn_opt( 'contact_email' ) ) ); ?></a></li>
				<?php endif; ?>
				<li><?php echo pn_icon( 'pin' ); // phpcs:ignore ?><span><?php echo esc_html( pn_opt( 'address', 'Cancún, Quintana Roo, México' ) ); ?></span></li>
			</ul>
		</div>
		<div class="pn-contato__form" data-texto="ctn">
			<?php echo pn_contact_form( array( 'interest' => $interest, 'id' => 'sec' ) ); // phpcs:ignore ?>
		</div>
	</div>
</section>
