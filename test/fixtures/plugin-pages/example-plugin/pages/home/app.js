const home = document.querySelector('#plugin-home');
const button = document.querySelector('#plugin-home-button');
const status = document.querySelector('#plugin-home-status');

home?.setAttribute('data-loaded', 'true');

button?.addEventListener('click', () => {
	const clicks = Number(button.dataset.clicks ?? '0') + 1;
	button.dataset.clicks = String(clicks);

	if (status) {
		status.textContent = `Botão clicado ${clicks} vez${clicks === 1 ? '' : 'es'}.`;
	}
});
