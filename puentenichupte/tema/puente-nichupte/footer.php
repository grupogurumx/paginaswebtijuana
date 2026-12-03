<?php
/**
 * Pie de página (crece y se enciende mientras la invitación se recoge),
 * tarjeta "Anúnciate" y visor de imágenes.
 *
 * @package puente-nichupte
 */
?>
</main>
<footer class="pn-rodape" data-rodape data-fundo="escuro">
	<div class="pn-rodape__dentro" data-rodape-dentro>
		<div class="pn-wrap">
			<div class="pn-rodape__topo">
				<?php pn_logo( 'claro' ); ?>
				<p class="pn-rodape__frase"><span>El puente que une</span> <em class="pn-cursiva">Cancún con su futuro</em></p>
			</div>
			<div class="pn-rodape__grade">
				<div>
					<h2 class="pn-rotulo">Explora</h2>
					<?php
					wp_nav_menu( array(
						'theme_location' => 'footer',
						'container'      => false,
						'depth'          => 1,
						'fallback_cb'    => 'pn_fallback_menu',
						'link_before'    => '<span class="pn-rola" data-rola>',
						'link_after'     => '</span>',
					) );
					?>
				</div>
				<div>
					<h2 class="pn-rotulo">Lo más leído</h2>
					<ul>
						<?php
						foreach ( get_posts( array( 'numberposts' => 4, 'post_status' => 'publish' ) ) as $p ) {
							echo '<li><a href="' . esc_url( get_permalink( $p ) ) . '">' . esc_html( get_the_title( $p ) ) . '</a></li>';
						}
						?>
					</ul>
				</div>
				<div>
					<h2 class="pn-rotulo">Contacto</h2>
					<ul>
						<?php if ( pn_opt( 'phone' ) ) : ?><li><a class="pn-rodape__grande" href="tel:<?php echo esc_attr( preg_replace( '/\D/', '', pn_opt( 'phone' ) ) ); ?>"><?php echo esc_html( pn_opt( 'phone' ) ); ?></a></li><?php endif; ?>
						<?php if ( pn_opt( 'contact_email' ) ) : ?><li><a href="mailto:<?php echo esc_attr( antispambot( pn_opt( 'contact_email' ) ) ); ?>"><?php echo esc_html( antispambot( pn_opt( 'contact_email' ) ) ); ?></a></li><?php endif; ?>
						<li><?php echo esc_html( pn_opt( 'address', 'Cancún, Quintana Roo, México' ) ); ?></li>
						<li><button type="button" class="pn-link-perfil" data-abrir-modal><span class="pn-rola" data-rola>Anúnciate aquí</span></button></li>
					</ul>
					<div class="pn-social">
						<?php foreach ( array( 'facebook', 'instagram', 'youtube', 'tiktok', 'x' ) as $net ) : ?>
							<?php if ( pn_opt( $net ) ) : ?>
								<a href="<?php echo esc_url( pn_opt( $net ) ); ?>" target="_blank" rel="noopener" aria-label="<?php echo esc_attr( ucfirst( $net ) ); ?>"><?php echo pn_icon( $net ); // phpcs:ignore ?></a>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
			<div class="pn-rodape__base">
				<p>© <?php echo esc_html( wp_date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?> · Portal informativo independiente. Datos de fuentes públicas: SICT, Gobierno de Quintana Roo y Municipio de Benito Juárez.</p>
				<?php
				wp_nav_menu( array(
					'theme_location' => 'legal',
					'container'      => false,
					'depth'          => 1,
					'items_wrap'     => '<ul class="pn-legal">%3$s</ul>',
					'fallback_cb'    => false,
				) );
				?>
				<a class="pn-topo-link" href="#contenido" data-volver><span class="pn-rola" data-rola>Volver arriba</span> <svg viewBox="0 0 12 20" aria-hidden="true"><path d="M6 19V2M1 7l5-5 5 5"/></svg></a>
			</div>
		</div>
	</div>
</footer>

<!-- 14 · Tarjeta "Anúnciate": cae girando en perspectiva -->
<div class="pn-modal" data-modal hidden>
	<div class="pn-modal__fundo" data-fechar-modal></div>
	<div class="pn-modal__cartao" role="dialog" aria-modal="true" aria-labelledby="pn-modal-t" data-modal-cartao>
		<button type="button" class="pn-modal__fechar" data-fechar-modal aria-label="Cerrar"><i></i><i></i></button>
		<span class="pn-rotulo" id="pn-modal-t">Anúnciate en puentenichupte.com</span>
		<?php echo pn_contact_form( array( 'title' => 'Hablemos de tu marca', 'interest' => 'publicidad', 'id' => 'modal' ) ); // phpcs:ignore ?>
	</div>
</div>

<?php if ( pn_opt( 'whatsapp' ) ) : ?>
<a class="pn-wa" href="https://wa.me/<?php echo esc_attr( preg_replace( '/\D/', '', pn_opt( 'whatsapp' ) ) ); ?>?text=<?php echo rawurlencode( 'Hola, vengo de puentenichupte.com' ); ?>" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2z"/></svg></a>
<?php endif; ?>
<div class="pn-lightbox" data-pn-lightbox role="dialog" aria-modal="true" aria-label="Imagen ampliada" hidden><button type="button" aria-label="Cerrar">×</button><img src="" alt=""><p data-legenda></p></div>
<?php wp_footer(); ?>
</body>
</html>
