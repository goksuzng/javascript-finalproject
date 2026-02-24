function shuffleGallery() {
    const container = document.querySelector('.container');
    const divs = Array.from(container.querySelectorAll('.div1'));
    
    // Fisher-Yates shuffle
    for (let i = divs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tempHTML = divs[i].innerHTML;
        divs[i].innerHTML = divs[j].innerHTML;
        divs[j].innerHTML = tempHTML;
    }
    
    // Event listener'ları yeniden kur
    setTimeout(() => {
        setupModalListeners();
    }, 100);
}

function setupModalListeners() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.close');
    
    // Tüm resim elementlerini seç
    const galleryImages = document.querySelectorAll('.gallery-img');
    
    galleryImages.forEach(img => {
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Tıklandı:', this.src);
            modal.classList.add('show');
            modalImage.src = this.src;
        });
    });

    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
    });

    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            modal.classList.remove('show');
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    shuffleGallery();
});