(function () {
  'use strict';

  function initSiteNav() {
    // 1. Desktop Tools dropdown
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    Array.prototype.forEach.call(dropdowns, function (wrap) {
      var toggle = wrap.querySelector('[data-dropdown-toggle]');
      function setOpen(open) {
        wrap.setAttribute('data-open', open ? 'true' : 'false');
        if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      wrap.addEventListener('mouseenter', function () { setOpen(true); });
      wrap.addEventListener('mouseleave', function () { setOpen(false); });
      if (toggle) {
        toggle.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(wrap.getAttribute('data-open') !== 'true');
        });
      }
    });

    document.addEventListener('click', function (e) {
      Array.prototype.forEach.call(dropdowns, function (wrap) {
        if (!wrap.contains(e.target)) {
          wrap.setAttribute('data-open', 'false');
          var toggle = wrap.querySelector('[data-dropdown-toggle]');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // 2. Mobile drawer
    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    var drawerClose = document.getElementById('mobile-drawer-close');
    var backdrop = document.getElementById('mobile-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
    if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });

    // 3. Site-wide search overlay
    var searchBtn = document.getElementById('open-search-btn');
    var searchOverlay = document.getElementById('search-overlay');
    var searchClose = document.getElementById('close-search-btn');
    var searchInput = document.getElementById('site-search-input');
    var searchResults = document.getElementById('site-search-results');

    var inSubdir =
      window.location.pathname.indexOf('/developed-tools/') !== -1 ||
      window.location.pathname.indexOf('/resources/') !== -1;
    var prefix = inSubdir ? '../' : '';

    var searchIndex = [
      {
        title: 'Home: Ewunate Assaye Kassaw',
        url: prefix + 'index.html',
        keywords: 'PhD Candidate IIT Delhi Biomedical Engineering 3D medical image segmentation liver fibrosis CARE BraTS MedImgAnnotator SPARK Academy ADHSN C-DAC Jimma University Gondar Hiwot-Fana aewunate@gmail.com'
      },
      {
        title: 'Awards & Honors',
        url: prefix + 'awards.html',
        keywords: 'MICCAI 2026 CARE Challenge Liver Segmentation Best Performance Award CARE-Liver LiSeg Ewunate@MedImg MICCAI 2025 BraTS Lighthouse Challenge 1st Place Tumor Progression MedImg_SK MedImgAnnotator copyright application SW-57136/2026-CO'
      },
      {
        title: 'Developed Tools: Overview',
        url: prefix + 'developed-tools.html',
        keywords: 'MedImgAnnotator Medication Non-Adherence Classifier Acute Respiratory Infection Predictor Streamlit Desktop App GitHub'
      },
      {
        title: 'MedImgAnnotator',
        url: prefix + 'developed-tools/medimgannotator.html',
        keywords: 'MedImgAnnotator batch-wise medical image annotation preprocessing Python plugins MICCAI 2026 CARE Liver Challenge 7093 multi-modal MRI scans scanners GitHub arXiv'
      },
      {
        title: 'Medication Non-Adherence Classifier',
        url: prefix + 'developed-tools/medication-non-adherence.html',
        keywords: 'Medication nonadherence monitoring classification AI app type 2 diabetes PythonAnywhere Frontiers Endocrinology'
      },
      {
        title: 'Acute Respiratory Infection Predictor',
        url: prefix + 'developed-tools/acute-respiratory-infection.html',
        keywords: 'Acute respiratory infection predictor demographic health survey Ethiopian children Streamlit app Research Square preprint'
      },
      {
        title: 'Publications',
        url: prefix + 'publications.html',
        keywords: 'Kassaw MedImgAnnotator arXiv 2611.22450 CARE iterative human-in-the-loop liver Swin UNETR radiomics BraTS fertility rate diabetes adherence khat heart brain metastases EMG ECG muscle fatigue pharmacy acute respiratory MSc Thesis'
      },
      {
        title: 'Resources: Websites, Conferences & Tutorials',
        url: prefix + 'resources/index.html',
        keywords: 'Marie Sklodowska-Curie Actions AFRICAI NeurIPS ICML ICLR CVPR ICCV MIDL ECCV CVIP IPMI CARS IPCAI RSNA MICCAI ISMRM ISBI MIUA SPIE SIIM SpringerLink Wiley Taylor Francis IEEE Elsevier MDPI Scimago SJR JANE MRI Master Radiopaedia Radiology Masterclass SPARK Academy'
      },
      {
        title: 'Resources: Challenges & Dataset Repositories',
        url: prefix + 'resources/challenge-websites.html',
        keywords: 'Medical Image Challenge Tracker Grand challenges MICCAI MRIxFields PhysioNet Synapse Kaggle AMOS CodaLab DKFZ-MIC Zenodo TCIA Hugging Face UCI Stanford AIMI MIDRC ZIMC UK Biobank fastMRI UCSF MNI NITRC Neurodata NIH MedPix IDA OpenNeuro OSF'
      },
      {
        title: 'Resources: Interesting Research',
        url: prefix + 'resources/interesting-research.html',
        keywords: 'CT segmentation nnInteractive nnU-Net nnFoundation NVIDIA Medical Imaging TotalSegmentator RadWorld MedVTok MedSynV2 medDARE SynthECG'
      },
      {
        title: 'Extracurricular Activities',
        url: prefix + 'extracurricular-activities.html',
        keywords: 'Cycling New Delhi Leopard Hills Running Strava Hiking Himachal Pradesh Simien Mountains Ethiopia Football IIT Delhi Basketball'
      }
    ];

    function setSearchOpen(open) {
      if (!searchOverlay) return;
      searchOverlay.classList.toggle('open', open);
      searchOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (open && searchInput) {
        searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
        setTimeout(function () { searchInput.focus(); }, 30);
      }
    }

    if (searchBtn) searchBtn.addEventListener('click', function () { setSearchOpen(true); });
    if (searchClose) searchClose.addEventListener('click', function () { setSearchOpen(false); });
    if (searchOverlay) {
      searchOverlay.addEventListener('click', function (e) {
        if (e.target === searchOverlay) setSearchOpen(false);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        setSearchOpen(false);
        Array.prototype.forEach.call(dropdowns, function (w) {
          w.setAttribute('data-open', 'false');
          var t = w.querySelector('[data-dropdown-toggle]');
          if (t) t.setAttribute('aria-expanded', 'false');
        });
      }
    });

    if (searchInput && searchResults) {
      searchInput.addEventListener('input', function () {
        var q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchResults.innerHTML = '';
          return;
        }
        var matches = searchIndex.filter(function (item) {
          return item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1;
        });
        searchResults.innerHTML = '';
        if (matches.length === 0) {
          var empty = document.createElement('div');
          empty.className = 'search-empty';
          empty.textContent = 'No matching pages found.';
          searchResults.appendChild(empty);
          return;
        }
        matches.forEach(function (item) {
          var a = document.createElement('a');
          a.className = 'search-result-item';
          a.href = item.url;
          var t = document.createElement('div');
          t.className = 'search-result-title';
          t.textContent = item.title;
          var sub = document.createElement('div');
          sub.className = 'search-result-sub';
          sub.textContent = item.keywords;
          a.appendChild(t);
          a.appendChild(sub);
          searchResults.appendChild(a);
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSiteNav);
  } else {
    initSiteNav();
  }
})();
