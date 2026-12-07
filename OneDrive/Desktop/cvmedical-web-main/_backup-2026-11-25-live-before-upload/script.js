        // Mobil menüyü açıp kapatma işlevi
		const menuToggle = document.querySelector('.menu-toggle');
		const navMenu = document.querySelector('.nav-menu');

		if (menuToggle && navMenu) {
			menuToggle.addEventListener('click', () => {
				navMenu.classList.toggle('active');
			});
		}
		
		// scroll effect
		window.addEventListener("scroll", function() {
			const header = document.getElementById("main-header");
			if (window.scrollY > 50) {
			  header.classList.add("scrolled");
			} else {
			  header.classList.remove("scrolled");
			}
		});
		
		// Menü linklerine tıklandığında menüyü kapatma (isteğe bağlı ama kullanıcı deneyimi için iyi)
		document.querySelectorAll('.nav-menu a').forEach(link => {
			link.addEventListener('click', () => {
				if (navMenu.classList.contains('active')) {
					navMenu.classList.remove('active');
				}
			});
		});
				
        // Animate cards on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.feature-card, .article-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });

        //  Testimonials Slideshow JavaScript
        let slideIndex = 1;
        showSlides(slideIndex);

        function plusSlides(n) {
            showSlides(slideIndex += n);
        }

        function currentSlide(n) {
            showSlides(slideIndex = n);
        }

        function showSlides(n) {
            let i;
            let slides = document.getElementsByClassName("mySlides");
            let dots = document.getElementsByClassName("dot");
            if (n > slides.length) {
                slideIndex = 1
            }
            if (n < 1) {
                slideIndex = slides.length
            }
            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            for (i = 0; i < dots.length; i++) {
                dots[i].className = dots[i].className.replace(" active", "");
            }
            slides[slideIndex - 1].style.display = "block";
            dots[slideIndex - 1].className += " active";
        }

        function autoSlides() {
            plusSlides(1);
            setTimeout(autoSlides, 10000);
        }

        document.addEventListener("DOMContentLoaded", () => {
            autoSlides();
        });

        // App Features Slideshow JavaScript (Main Page)
        let slideIndexApp = 1;
        showSlidesApp(slideIndexApp);

        function plusSlidesApp(n) {
            showSlidesApp(slideIndexApp += n);
        }

        function currentSlideApp(n) {
            showSlidesApp(slideIndexApp = n);
        }

        function showSlidesApp(n) {
            let i;
            let slides = document.getElementsByClassName("mySlides-app");
            let dots = document.getElementsByClassName("dot-app");
            if (n > slides.length) {
                slideIndexApp = 1
            }
            if (n < 1) {
                slideIndexApp = slides.length
            }
            for (i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            for (i = 0; i < dots.length; i++) {
                dots[i].className = dots[i].className.replace(" active-app", "");
            }
            slides[slideIndexApp - 1].style.display = "block";
            dots[slideIndexApp - 1].className += " active-app";
        }

        function autoSlidesApp() {
            plusSlidesApp(1);
            setTimeout(autoSlidesApp, 10000);
        }

        document.addEventListener("DOMContentLoaded", () => {
            autoSlidesApp();
        });
        // Video modalını açma fonksiyonu
		function openVideoModal() {
			const modal = document.getElementById("videoModal");
			const videoPlayer = document.getElementById("demoVideoPlayer");
			
			// Videonun URL'sini buraya yapıştırın.
			const videoUrl = "https://www.youtube.com/embed/b7vKoadCMAc?modestbranding=0&controls=0&showinfo=0&fs=0&wmode=transparent"; 
			//const videoUrl = "https://cvmedicalsoftware.com/cvd_demo_video"; 
			
			videoPlayer.src = videoUrl;
			modal.style.display = "block";
		}

		// Video modalını kapatma fonksiyonu
		function closeVideoModal() {
			const modal = document.getElementById("videoModal");
			const videoPlayer = document.getElementById("demoVideoPlayer");
			
			modal.style.display = "none";
			videoPlayer.src = ""; // Videoyu durdurmak için src'yi sıfırlar
		}

		// Modal dışına tıklandığında kapanmasını sağlar
		window.onclick = function(event) {
			const modal = document.getElementById("videoModal");
			if (event.target == modal) {
				closeVideoModal();
			}
		}



