<?php
/**
 * Formulario de contacto: envío al correo configurado, respuesta automática
 * al usuario y registro de cada prospecto en Escritorio → Prospectos.
 * Shortcode: [pn_contacto]
 *
 * @package puente-nichupte
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Opciones del campo "interés". */
function pn_interests() {
	return array(
		'publicidad'   => 'Publicidad y patrocinio en el sitio',
		'negocio'      => 'Promocionar mi negocio cerca del puente',
		'inmobiliaria' => 'Bienes raíces e inversión en Cancún',
		'turismo'      => 'Tours, hoteles y experiencias',
		'prensa'       => 'Prensa, medios y colaboraciones',
		'informacion'  => 'Información general del puente',
	);
}

/* ---------- Tipo de contenido Prospectos ---------- */
add_action( 'init', function () {
	register_post_type( 'pn_lead', array(
		'labels'          => array(
			'name'          => 'Prospectos',
			'singular_name' => 'Prospecto',
			'menu_name'     => 'Prospectos',
			'all_items'     => 'Todos los prospectos',
		),
		'public'          => false,
		'show_ui'         => true,
		'show_in_menu'    => true,
		'menu_icon'       => 'dashicons-email-alt',
		'menu_position'   => 26,
		'supports'        => array( 'title', 'editor' ),
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
	) );
} );

add_filter( 'manage_pn_lead_posts_columns', function ( $cols ) {
	return array(
		'cb'          => $cols['cb'],
		'title'       => 'Nombre',
		'pn_email'    => 'Correo',
		'pn_phone'    => 'Teléfono',
		'pn_interest' => 'Interés',
		'date'        => 'Fecha',
	);
} );
add_action( 'manage_pn_lead_posts_custom_column', function ( $col, $id ) {
	$map = array( 'pn_email' => '_pn_email', 'pn_phone' => '_pn_phone', 'pn_interest' => '_pn_interest' );
	if ( isset( $map[ $col ] ) ) {
		$v = get_post_meta( $id, $map[ $col ], true );
		if ( 'pn_email' === $col ) {
			echo '<a href="mailto:' . esc_attr( $v ) . '">' . esc_html( $v ) . '</a>';
		} else {
			echo esc_html( $v );
		}
	}
}, 10, 2 );

/* ---------- Procesamiento ---------- */
add_action( 'admin_post_nopriv_pn_contact', 'pn_handle_contact' );
add_action( 'admin_post_pn_contact', 'pn_handle_contact' );

function pn_handle_contact() {
	$back = isset( $_POST['pn_back'] ) ? esc_url_raw( wp_unslash( $_POST['pn_back'] ) ) : home_url( '/contacto/' );
	$back = wp_validate_redirect( $back, home_url( '/' ) );
	$fail = function ( $code ) use ( $back ) {
		wp_safe_redirect( add_query_arg( 'pn_err', $code, $back ) . '#contacto' );
		exit;
	};

	if ( ! isset( $_POST['pn_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['pn_nonce'] ) ), 'pn_contact' ) ) {
		$fail( 'nonce' );
	}
	// Anti-spam: campo trampa y tiempo mínimo de llenado (3 s).
	if ( ! empty( $_POST['pn_website'] ) ) {
		$fail( 'spam' );
	}
	$ts = isset( $_POST['pn_ts'] ) ? (int) $_POST['pn_ts'] : 0;
	if ( $ts && ( time() - $ts ) < 3 ) {
		$fail( 'spam' );
	}
	// Límite: 5 envíos por IP cada 10 minutos.
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '0';
	$key = 'pn_rl_' . md5( $ip );
	$hit = (int) get_transient( $key );
	if ( $hit >= 5 ) {
		$fail( 'limit' );
	}
	set_transient( $key, $hit + 1, 10 * MINUTE_IN_SECONDS );

	$name     = isset( $_POST['pn_name'] ) ? sanitize_text_field( wp_unslash( $_POST['pn_name'] ) ) : '';
	$email    = isset( $_POST['pn_email'] ) ? sanitize_email( wp_unslash( $_POST['pn_email'] ) ) : '';
	$phone    = isset( $_POST['pn_phone'] ) ? sanitize_text_field( wp_unslash( $_POST['pn_phone'] ) ) : '';
	$company  = isset( $_POST['pn_company'] ) ? sanitize_text_field( wp_unslash( $_POST['pn_company'] ) ) : '';
	$int_key  = isset( $_POST['pn_interest'] ) ? sanitize_key( wp_unslash( $_POST['pn_interest'] ) ) : 'informacion';
	$message  = isset( $_POST['pn_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['pn_message'] ) ) : '';
	$consent  = ! empty( $_POST['pn_consent'] );
	$interests = pn_interests();
	$interest = isset( $interests[ $int_key ] ) ? $interests[ $int_key ] : $interests['informacion'];
	$source   = isset( $_POST['pn_source'] ) ? sanitize_text_field( wp_unslash( $_POST['pn_source'] ) ) : '';

	if ( strlen( $name ) < 2 || ! is_email( $email ) || strlen( $message ) < 5 || ! $consent ) {
		$fail( 'fields' );
	}

	$to      = pn_opt( 'contact_email', get_option( 'admin_email' ) );
	$subject = sprintf( '[Puente Nichupté] Nuevo prospecto: %s — %s', $name, $interest );
	$rows    = array(
		'Nombre'   => $name,
		'Correo'   => $email,
		'Teléfono' => $phone ? $phone : '—',
		'Empresa'  => $company ? $company : '—',
		'Interés'  => $interest,
		'Página'   => $source ? $source : $back,
		'Fecha'    => wp_date( 'd/m/Y H:i' ),
	);
	$html = '<div style="font-family:Arial,sans-serif;max-width:620px;margin:auto;border:1px solid #e3e8ef;border-radius:14px;overflow:hidden">'
		. '<div style="background:#0f2a26;color:#fff;padding:22px 26px;font-size:18px;font-weight:bold">Nuevo mensaje desde puentenichupte.com</div>'
		. '<table style="width:100%;border-collapse:collapse;font-size:14px">';
	foreach ( $rows as $k => $v ) {
		$html .= '<tr><td style="padding:10px 26px;color:#5B6B80;width:120px;border-bottom:1px solid #eef2f6">' . esc_html( $k ) . '</td><td style="padding:10px 26px;border-bottom:1px solid #eef2f6;color:#14233A"><strong>' . esc_html( $v ) . '</strong></td></tr>';
	}
	$html .= '</table><div style="padding:22px 26px;font-size:15px;line-height:1.6;color:#14233A"><p style="margin:0 0 6px;color:#5B6B80">Mensaje:</p>' . nl2br( esc_html( $message ) ) . '</div></div>';

	$headers = array( 'Content-Type: text/html; charset=UTF-8', 'Reply-To: ' . $name . ' <' . $email . '>' );
	if ( pn_opt( 'contact_cc' ) ) {
		$headers[] = 'Cc: ' . pn_opt( 'contact_cc' );
	}
	$sent = wp_mail( $to, $subject, $html, $headers );

	// Guardar prospecto aunque el correo falle, para no perder el contacto.
	$lead = wp_insert_post( array(
		'post_type'    => 'pn_lead',
		'post_status'  => 'private',
		'post_title'   => $name,
		'post_content' => $message,
	) );
	if ( $lead && ! is_wp_error( $lead ) ) {
		update_post_meta( $lead, '_pn_email', $email );
		update_post_meta( $lead, '_pn_phone', $phone );
		update_post_meta( $lead, '_pn_company', $company );
		update_post_meta( $lead, '_pn_interest', $interest );
		update_post_meta( $lead, '_pn_source', $source );
		update_post_meta( $lead, '_pn_mail_sent', $sent ? 'si' : 'no' );
	}

	// Respuesta automática al usuario.
	wp_mail(
		$email,
		'Recibimos tu mensaje — Puente Nichupté',
		'<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#14233A">Hola ' . esc_html( $name ) . ',<br><br>Gracias por escribirnos. Recibimos tu solicitud sobre <strong>' . esc_html( $interest ) . '</strong> y te responderemos en menos de 24 horas hábiles.<br><br>Equipo de puentenichupte.com</div>',
		array( 'Content-Type: text/html; charset=UTF-8' )
	);

	wp_safe_redirect( add_query_arg( 'pn_ok', '1', remove_query_arg( 'pn_err', $back ) ) . '#contacto' );
	exit;
}

/* ---------- Formulario (HTML) ---------- */
function pn_contact_form( $args = array() ) {
	static $n = 0;
	$n++;
	$args = wp_parse_args( $args, array( 'title' => 'Hablemos de tu proyecto', 'interest' => '', 'id' => '' ) );
	$id   = 'pnf' . $n . ( $args['id'] ? '-' . sanitize_key( $args['id'] ) : '' );
	ob_start();
	$msgs = array(
		'fields' => 'Revisa nombre, correo, mensaje y acepta el aviso de privacidad.',
		'nonce'  => 'La sesión expiró. Recarga la página e inténtalo de nuevo.',
		'spam'   => 'No pudimos validar el envío. Inténtalo de nuevo.',
		'limit'  => 'Demasiados envíos seguidos. Espera unos minutos.',
	);
	$privacy = get_privacy_policy_url() ? get_privacy_policy_url() : home_url( '/aviso-de-privacidad/' );
	$ok      = pn_opt( 'thanks', 'Gracias. Recibimos tu mensaje y te responderemos en menos de 24 horas hábiles.' );
	?>
	<form class="pn-form" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" method="post" novalidate data-pn-form data-ok="<?php echo esc_attr( $ok ); ?>">
		<h3 class="pn-form__titulo"><?php echo esc_html( $args['title'] ); ?></h3>
		<p class="pn-form__nota">Respuesta en menos de 24 horas hábiles. Tus datos están protegidos.</p>
		<?php if ( isset( $_GET['pn_ok'] ) ) : ?>
			<div class="pn-alerta pn-alerta--ok" role="status"><?php echo esc_html( $ok ); ?></div>
		<?php elseif ( isset( $_GET['pn_err'] ) ) : $e = sanitize_key( wp_unslash( $_GET['pn_err'] ) ); ?>
			<div class="pn-alerta pn-alerta--erro" role="alert"><?php echo esc_html( isset( $msgs[ $e ] ) ? $msgs[ $e ] : $msgs['fields'] ); ?></div>
		<?php endif; ?>
		<input type="hidden" name="action" value="pn_contact">
		<input type="hidden" name="pn_back" value="<?php echo esc_url( remove_query_arg( array( 'pn_ok', 'pn_err' ), pn_current_url() ) ); ?>">
		<input type="hidden" name="pn_source" value="<?php echo esc_attr( wp_get_document_title() ); ?>">
		<input type="hidden" name="pn_ts" value="<?php echo esc_attr( time() ); ?>">
		<?php wp_nonce_field( 'pn_contact', 'pn_nonce', true, true ); ?>
		<div class="pn-hp" aria-hidden="true"><label>Sitio web <input type="text" name="pn_website" tabindex="-1" autocomplete="off"></label></div>
		<div class="pn-form__grade">
			<?php
			$campos = array(
				array( 'pn_name', 'text', 'Nombre completo', true, 'name', 'Escribe tu nombre.' ),
				array( 'pn_phone', 'tel', 'WhatsApp', false, 'tel', '' ),
				array( 'pn_email', 'email', 'Correo electrónico', true, 'email', 'Escribe un correo válido.' ),
				array( 'pn_company', 'text', 'Empresa (opcional)', false, 'organization', '' ),
			);
			foreach ( $campos as $c ) :
				$fid = $id . '-' . $c[0];
				?>
				<div class="pn-campo">
					<input id="<?php echo esc_attr( $fid ); ?>" name="<?php echo esc_attr( $c[0] ); ?>" type="<?php echo esc_attr( $c[1] ); ?>" <?php echo $c[3] ? 'required' : ''; ?> autocomplete="<?php echo esc_attr( $c[4] ); ?>" placeholder=" " aria-describedby="<?php echo esc_attr( $fid ); ?>-e">
					<label for="<?php echo esc_attr( $fid ); ?>"><?php echo esc_html( $c[2] . ( $c[3] ? ' *' : '' ) ); ?></label>
					<span class="pn-campo__erro" id="<?php echo esc_attr( $fid ); ?>-e" data-erro="<?php echo esc_attr( $c[5] ); ?>"></span>
				</div>
			<?php endforeach; ?>
			<div class="pn-campo pn-campo--cheio pn-campo--select is-cheio">
				<select id="<?php echo esc_attr( $id ); ?>-pn_interest" name="pn_interest" data-select>
					<?php foreach ( pn_interests() as $k => $v ) : ?>
						<option value="<?php echo esc_attr( $k ); ?>" <?php selected( $args['interest'], $k ); ?>><?php echo esc_html( $v ); ?></option>
					<?php endforeach; ?>
				</select>
				<label for="<?php echo esc_attr( $id ); ?>-pn_interest">¿En qué te podemos ayudar? *</label>
			</div>
			<div class="pn-campo pn-campo--cheio">
				<textarea id="<?php echo esc_attr( $id ); ?>-pn_message" name="pn_message" required placeholder=" " rows="4" aria-describedby="<?php echo esc_attr( $id ); ?>-pn_message-e"></textarea>
				<label for="<?php echo esc_attr( $id ); ?>-pn_message">Mensaje *</label>
				<span class="pn-campo__erro" id="<?php echo esc_attr( $id ); ?>-pn_message-e" data-erro="Cuéntanos qué necesitas."></span>
			</div>
		</div>
		<label class="pn-consent"><input type="checkbox" name="pn_consent" value="1" required aria-describedby="<?php echo esc_attr( $id ); ?>-c-e"> <span>Acepto el <a href="<?php echo esc_url( $privacy ); ?>" target="_blank" rel="noopener">aviso de privacidad</a> y autorizo ser contactado.</span></label>
		<span class="pn-campo__erro" id="<?php echo esc_attr( $id ); ?>-c-e" data-erro="Acepta el aviso de privacidad para continuar."></span>
		<button class="pn-btn pn-form__enviar" type="submit" data-enviar><span data-enviar-txt>Enviar mensaje</span> <?php echo pn_icon( 'arrow' ); // phpcs:ignore ?></button>
		<div class="pn-form__recebido" data-recebido hidden tabindex="-1">
			<?php echo pn_simbolo(); // phpcs:ignore ?>
			<p class="pn-titulo-m">Recibido</p>
			<p><?php echo esc_html( $ok ); ?></p>
		</div>
	</form>
	<?php
	return ob_get_clean();
}

add_shortcode( 'pn_contacto', function ( $atts ) {
	return pn_contact_form( shortcode_atts( array( 'title' => 'Hablemos de tu proyecto', 'interest' => '' ), $atts ) );
} );

/** Correo "From" con el dominio del sitio para mejor entregabilidad. */
add_filter( 'wp_mail_from', function ( $from ) {
	if ( 0 === strpos( $from, 'wordpress@' ) ) {
		$host = wp_parse_url( home_url(), PHP_URL_HOST );
		return 'contacto@' . preg_replace( '/^www\./', '', $host );
	}
	return $from;
} );
add_filter( 'wp_mail_from_name', function ( $name ) {
	return 'WordPress' === $name ? 'Puente Nichupté' : $name;
} );
