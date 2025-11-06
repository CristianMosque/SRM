function completeLoading() {
			$("#loadingStatus").text("¡Listo para usar!");
			$("#progressBar").css("width", "100%");
			$("#progressText").text("100%");

			gsap.to("#loading-screen", {
				duration: 1.2,
				opacity: 0,
				scale: 0.95,
				ease: "power2.inOut",
				delay: 0.5,
				onComplete: () => {
					$("#loading-screen").hide();
					$('body').removeClass('loading');
					initAnimations();
				}
			});
		}

        function simulateProgress(time, progressBarElement) {
	let progress = 0;
	const totalDuration = Math.max(time, 100);
	const updatesToReach90 = 9;
	const intervalTime = totalDuration / updatesToReach90;

	const $progressBar = $(progressBarElement);

	if (!$progressBar || $progressBar.length === 0) {
		return null;
	}

	const intervalId = setInterval(() => {
		const swalPopup = Swal.getPopup();
		if (!swalPopup || !document.body.contains($progressBar[0]) || !swalPopup.contains($progressBar[0])) {
			clearInterval(intervalId);
			if (currentLoadingInterval === intervalId) {
				currentLoadingInterval = null;
			}
			return;
		}

		progress += 10;
		$progressBar.css('width', `${progress}%`).attr('aria-valuenow', progress);

		if (progress >= 90) {
			clearInterval(intervalId);
		}
	}, intervalTime);

	return intervalId;
} 