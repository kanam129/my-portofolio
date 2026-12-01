document.addEventListener('DOMContentLoaded', () => {
  const content = document.getElementById('project-detail-content');
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id');

  if (!content || typeof projects === 'undefined' || !projectId) return;

  const project = projects.find(p => p.id === projectId);

  if (!project) {
    content.innerHTML = `
      <div style="text-align:center; padding: 80px 0;">
        <h1 style="font-family:'Outfit',sans-serif; font-size:2.5rem; font-weight:800; color:var(--text-primary); margin-bottom:16px;">Project Not Found</h1>
        <p style="color:var(--text-secondary); margin-bottom:40px;">The project you're looking for doesn't exist.</p>
        <a href="projects.html" class="btn-secondary">← Back to Projects</a>
      </div>
    `;
    return;
  }

  // Update page title
  document.title = `${project.title} — Khoirul Anam`;

  const hasImages = project.imageUrls && project.imageUrls.length > 0;
  const mainImgSrc = hasImages ? project.imageUrls[0] : 'https://placehold.co/1200x600/0d1628/63b3ed?text=Project';

  const thumbnailsHTML = hasImages && project.imageUrls.length > 1
    ? project.imageUrls.map((url, i) => `
        <img src="${url}" alt="Thumbnail ${i + 1}" class="detail-thumb ${i === 0 ? 'active' : ''}" data-index="${i}" loading="lazy">
      `).join('')
    : '';

  content.innerHTML = `
    <a href="projects.html" class="detail-back-link fade-in-up">
      <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      All Projects
    </a>

    <div class="fade-in-up fade-delay-1">
      <h1 class="detail-title">${project.title}</h1>
      <div class="detail-tags">
        ${project.tags.map(tag => `<span class="tag-chip">${tag}</span>`).join('')}
      </div>
    </div>

    <div class="detail-main-image fade-in-up fade-delay-2">
      <img id="main-image" src="${mainImgSrc}" alt="${project.title}">
      <button type="button" id="main-image-preview-btn" class="detail-image-zoom-btn" aria-label="Preview full-size image">
        <span class="detail-zoom-badge">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          Preview
        </span>
      </button>
    </div>

    ${thumbnailsHTML ? `<div id="thumbnail-container" class="detail-thumbnails fade-in-up fade-delay-3">${thumbnailsHTML}</div>` : ''}

    <div class="detail-prose fade-in-up fade-delay-3">
      ${project.longDescription || `<p>${project.description}</p>`}
    </div>

    <div class="detail-cta fade-in-up fade-delay-4">
      ${project.liveUrl && project.liveUrl !== '#' ? `
        <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          Visit Live Site
        </a>
      ` : ''}
      ${project.sourceUrl && project.sourceUrl !== '#' ? `
        <a href="${project.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
          Source Code
        </a>
      ` : ''}
    </div>
  `;

  // Initial portrait detection for project cards area and detail image
  setTimeout(() => {
    if (window.detectPortraitImages) window.detectPortraitImages('.detail-main-image');
  }, 100);

  // ============================================================
  // IMAGE GALLERY & LIGHTBOX PREVIEW LOGIC
  // ============================================================
  const galleryUrls = hasImages ? project.imageUrls : [mainImgSrc];
  const mainImage = document.getElementById('main-image');
  const previewBtn = document.getElementById('main-image-preview-btn');
  const thumbContainer = document.getElementById('thumbnail-container');

  let currentIndex = 0;
  let autoSlide = null;
  let resumeAutoTimer = null;

  const stopAuto = () => {
    clearInterval(autoSlide);
    autoSlide = null;
    clearTimeout(resumeAutoTimer);
    resumeAutoTimer = null;
  };

  const updateImage = (index, animate = true) => {
    if (!mainImage) return;
    currentIndex = (index + galleryUrls.length) % galleryUrls.length;

    const applySrc = () => {
      mainImage.src = galleryUrls[currentIndex];
      mainImage.style.opacity = '1';
      mainImage.style.transform = 'scale(1)';

      // Re-detect portrait on image switch
      const wrap = mainImage.closest('.detail-main-image');
      if (wrap) {
        const existing = wrap.querySelector('.img-blur-bg');
        if (existing) existing.remove();
        wrap.classList.remove('is-portrait');
      }
      if (window.detectPortraitImages) window.detectPortraitImages('.detail-main-image');
    };

    if (animate) {
      mainImage.style.transition = 'opacity 0.3s ease, transform 0.4s ease';
      mainImage.style.opacity = '0';
      mainImage.style.transform = 'scale(1.02)';
      setTimeout(applySrc, 200);
    } else {
      applySrc();
    }

    if (thumbContainer) {
      thumbContainer.querySelectorAll('.detail-thumb').forEach((t, i) => {
        t.classList.toggle('active', i === currentIndex);
      });
    }
  };

  const startAuto = () => {
    if (galleryUrls.length <= 1) return;
    stopAuto();
    autoSlide = setInterval(() => {
      updateImage(currentIndex + 1);
    }, 5000);
  };

  if (thumbContainer && galleryUrls.length > 1) {
    thumbContainer.addEventListener('click', (e) => {
      const thumb = e.target.closest('.detail-thumb');
      if (!thumb) return;
      stopAuto();
      updateImage(parseInt(thumb.dataset.index, 10));
      resumeAutoTimer = setTimeout(startAuto, 6000);
    });
    startAuto();
  }

  // ============================================================
  // NATIVE <dialog> IMAGE LIGHTBOX (with light-dismiss & top-layer exit fallbacks)
  // ============================================================
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  if (lightbox && lightboxImage && previewBtn) {
    let supportsDisplayTransition;
    const canTransitionDisplay = () => {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
        return false;
      }
      const probe = document.createElement('div');
      probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = 'none';
      supportsDisplayTransition = getComputedStyle(probe).display === 'block';
      probe.remove();
      return supportsDisplayTransition;
    };

    const supportsTopLayerExit = () =>
      Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());

    const closeTopLayer = async (dialogEl) => {
      if (!dialogEl.open) return;
      if (!supportsTopLayerExit()) {
        if (dialogEl.hasAttribute('data-closing')) return;
        dialogEl.setAttribute('data-closing', '');
        const animations = dialogEl.getAnimations({ subtree: true });
        if (animations.length > 0) {
          await Promise.race([
            Promise.allSettled(animations.map((a) => a.finished)),
            new Promise((r) => setTimeout(r, 2000)),
          ]);
        }
        if (!dialogEl.hasAttribute('data-closing')) return;
        dialogEl.removeAttribute('data-closing');
      }
      dialogEl.close();
    };

    const renderLightboxIndex = (index) => {
      const nextIdx = (index + galleryUrls.length) % galleryUrls.length;
      if (nextIdx !== currentIndex) {
        updateImage(nextIdx, false);
      }
      lightboxImage.src = galleryUrls[currentIndex];
      lightboxImage.alt = `${project.title} — Image ${currentIndex + 1} of ${galleryUrls.length}`;

      const hasMultiple = galleryUrls.length > 1;
      if (lightboxCounter) {
        lightboxCounter.textContent = hasMultiple ? `${currentIndex + 1} / ${galleryUrls.length}` : '';
      }
      if (lightboxPrev) lightboxPrev.hidden = !hasMultiple;
      if (lightboxNext) lightboxNext.hidden = !hasMultiple;
    };

    previewBtn.addEventListener('click', () => {
      stopAuto();
      lightbox.removeAttribute('data-closing');
      renderLightboxIndex(currentIndex);
      if (!lightbox.open) {
        lightbox.showModal();
      }
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        void closeTopLayer(lightbox);
      });
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => renderLightboxIndex(currentIndex - 1));
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => renderLightboxIndex(currentIndex + 1));
    }

    // Keyboard Left/Right navigation while lightbox modal is open (Esc is handled natively by <dialog>)
    lightbox.addEventListener('keydown', (e) => {
      if (galleryUrls.length <= 1) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderLightboxIndex(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderLightboxIndex(currentIndex + 1);
      }
    });

    // Route native close requests (Esc, closedby light dismiss) through closeTopLayer when exit fallback is needed
    lightbox.addEventListener('cancel', (e) => {
      if (!supportsTopLayerExit()) {
        e.preventDefault();
        void closeTopLayer(lightbox);
      }
    });

    // Fallback light-dismiss for browsers without native <dialog closedby="any"> support (e.g. Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutsideDialog = (e) => {
        const r = lightbox.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      lightbox.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutsideDialog(e);
      });
      lightbox.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutsideDialog(e)) {
          void closeTopLayer(lightbox);
        }
        pressedOutside = false;
      });
    }

    lightbox.addEventListener('close', () => {
      lightbox.removeAttribute('data-closing');
      lightbox.returnValue = '';
      if (galleryUrls.length > 1) {
        startAuto();
      }
    });
  }
});
