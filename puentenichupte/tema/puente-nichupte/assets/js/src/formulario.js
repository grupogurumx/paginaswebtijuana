/**
 * Formularios: etiqueta que sube con el foco, selector propio, error por
 * campo, "Enviando…" y "Recibido". Envía de verdad al tema (admin-post.php)
 * con fetch; sin JS, el formulario se envía normal.
 */
import { gsap } from 'gsap';
import { D } from './ease.js';

function selectProprio(sel) {
	const campo = sel.closest('.pn-campo');
	campo.classList.add('is-enhanced');
	const id = `${sel.id}-lista`;
	const wrap = document.createElement('div');
	wrap.className = 'pn-select';
	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 'pn-select__botao';
	btn.setAttribute('aria-haspopup', 'listbox');
	btn.setAttribute('aria-expanded', 'false');
	btn.setAttribute('aria-controls', id);
	const lab = campo.querySelector('label');
	lab.id = `${sel.id}-lab`;
	lab.removeAttribute('for');
	btn.setAttribute('aria-labelledby', `${lab.id} ${sel.id}-val`);
	const val = document.createElement('span');
	val.id = `${sel.id}-val`;
	btn.appendChild(val);
	const ul = document.createElement('ul');
	ul.className = 'pn-select__lista';
	ul.id = id;
	ul.setAttribute('role', 'listbox');
	ul.tabIndex = -1;
	const ops = [...sel.options].map((o, i) => {
		const li = document.createElement('li');
		li.setAttribute('role', 'option');
		li.id = `${id}-${i}`;
		li.textContent = o.textContent;
		li.dataset.v = o.value;
		ul.appendChild(li);
		return li;
	});
	let foco = sel.selectedIndex;
	const pinta = () => {
		val.textContent = sel.options[sel.selectedIndex].textContent;
		ops.forEach((li, i) => { li.setAttribute('aria-selected', String(i === sel.selectedIndex)); li.classList.toggle('is-foco', i === foco); });
		ul.setAttribute('aria-activedescendant', ops[foco].id);
	};
	const abre = () => { wrap.classList.add('is-aberto'); btn.setAttribute('aria-expanded', 'true'); foco = sel.selectedIndex; pinta(); ul.focus(); };
	const fecha = (devolve = true) => { wrap.classList.remove('is-aberto'); btn.setAttribute('aria-expanded', 'false'); if (devolve) btn.focus(); };
	const escolhe = (i) => { sel.selectedIndex = i; sel.dispatchEvent(new Event('change')); foco = i; pinta(); fecha(); };
	btn.addEventListener('click', () => (wrap.classList.contains('is-aberto') ? fecha() : abre()));
	ops.forEach((li, i) => li.addEventListener('click', () => escolhe(i)));
	ul.addEventListener('keydown', (e) => {
		if (e.key === 'ArrowDown') { e.preventDefault(); foco = Math.min(ops.length - 1, foco + 1); pinta(); }
		else if (e.key === 'ArrowUp') { e.preventDefault(); foco = Math.max(0, foco - 1); pinta(); }
		else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolhe(foco); }
		else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); fecha(); }
		else if (e.key === 'Tab') fecha(false);
	});
	btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); abre(); } });
	document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) wrap.classList.remove('is-aberto'); });
	wrap.append(btn, ul);
	sel.after(wrap);
	sel.tabIndex = -1;
	sel.setAttribute('aria-hidden', 'true');
	pinta();
}

export function iniciaFormularios() {
	document.querySelectorAll('[data-pn-form]').forEach((form) => {
		form.querySelectorAll('[data-select]').forEach(selectProprio);
		const btn = form.querySelector('[data-enviar]');
		const btnTxt = form.querySelector('[data-enviar-txt]');
		const recebido = form.querySelector('[data-recebido]');
		const erro = (input, msg) => {
			const campo = input.closest('.pn-campo');
			const alvo = input.type === 'checkbox' ? form.querySelector(`#${input.getAttribute('aria-describedby')}`) : campo?.querySelector('.pn-campo__erro');
			if (campo) campo.classList.toggle('is-erro', !!msg);
			if (alvo) alvo.textContent = msg || '';
			input.setAttribute('aria-invalid', msg ? 'true' : 'false');
		};
		const valida = (input) => {
			const v = input.type === 'checkbox' ? input.checked : input.value.trim();
			let msg = '';
			if (input.required && !v) msg = (input.type === 'checkbox' ? form.querySelector(`#${input.getAttribute('aria-describedby')}`) : input.closest('.pn-campo')?.querySelector('.pn-campo__erro'))?.dataset.erro || 'Campo obligatorio.';
			else if (input.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = 'Escribe un correo válido.';
			erro(input, msg);
			return !msg;
		};
		const campos = [...form.querySelectorAll('input[required], textarea[required]')];
		campos.forEach((c) => {
			c.addEventListener('blur', () => c.value && valida(c));
			c.addEventListener('input', () => c.getAttribute('aria-invalid') === 'true' && valida(c));
			c.addEventListener('change', () => c.type === 'checkbox' && valida(c));
		});
		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			const ok = campos.map(valida).every(Boolean);
			if (!ok) {
				const pri = campos.find((c) => c.getAttribute('aria-invalid') === 'true');
				pri?.focus();
				gsap.fromTo(form.querySelectorAll('.is-erro, .pn-consent'), { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
				return;
			}
			btn.disabled = true;
			const txt0 = btnTxt.textContent;
			btnTxt.textContent = 'Enviando…';
			try {
				const r = await fetch(form.getAttribute('action'), { method: 'POST', body: new FormData(form), credentials: 'same-origin' });
				const url = new URL(r.url, location.href);
				if (url.searchParams.has('pn_ok')) {
					recebido.hidden = false;
					gsap.fromTo(recebido, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: D.longa, ease: 's-out' });
					gsap.fromTo(recebido.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: D.longa, ease: 's-out', stagger: 0.09, delay: 0.1 });
					recebido.focus();
					form.reset();
					if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { form: form.querySelector('[name="pn_interest"]')?.value || '' });
					const u = new URL(location.href);
					u.searchParams.set('pn_ok', '1');
					history.replaceState(null, '', u);
				} else {
					const cod = url.searchParams.get('pn_err') || 'fields';
					const msgs = { nonce: 'La sesión expiró. Recarga la página e inténtalo de nuevo.', spam: 'Espera unos segundos y vuelve a enviar.', limit: 'Demasiados envíos seguidos. Espera unos minutos.', fields: 'Revisa los campos marcados.' };
					let al = form.querySelector('.pn-alerta--erro');
					if (!al) { al = document.createElement('div'); al.className = 'pn-alerta pn-alerta--erro'; al.setAttribute('role', 'alert'); form.querySelector('.pn-form__nota').after(al); }
					al.textContent = msgs[cod] || msgs.fields;
				}
			} catch (err) {
				form.submit();
				return;
			}
			btn.disabled = false;
			btnTxt.textContent = txt0;
		});
	});
}
