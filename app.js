/* ==========================================================================
   LOCACOMPOST - CORE JAVASCRIPT & APPLICATION LOGIC (CLIENT SIDE)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CONFIGURATION DU MENU HAMBURGER MOBILE ---
    const hamburger = document.getElementById('hamburger-menu-btn');
    const navMenu = document.getElementById('nav-navigation');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        const expanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !expanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fermeture du menu lors du clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- 2. SURBRILLANCE DYNAMIQUE DES LIENS AU DEFILEMENT (Active links on Scroll) ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (pageYOffset >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // --- 3. ACCORDEON DE LA FOIRE AUX QUESTIONS (FAQ) ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            
            // Fermeture de toutes les autres FAQ actives pour une vue sobre
            document.querySelectorAll('.faq-item').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                    item.querySelector('.faq-answer').hidden = true;
                }
            });

            // Toggle element courant
            faqItem.classList.toggle('active');
            btn.setAttribute('aria-expanded', !isExpanded);
            const answer = faqItem.querySelector('.faq-answer');
            answer.hidden = isExpanded;
        });
    });

    // --- 4. CALCULATEUR D'IMPACT ORGANIQUE ---
    const foyerSelect = document.getElementById('foyer-size');
    const freqSelect = document.getElementById('compost-freq');
    const calcWaste = document.getElementById('calc-waste');
    const calcCo2 = document.getElementById('calc-co2');

    function calculateImpact() {
        const foyerValue = parseInt(foyerSelect.value);
        const freqValue = parseFloat(freqSelect.value);

        // Formules basées sur des ratios réalistes de déchets ménagers à Abidjan
        // Une personne produit en moyenne 150g de biodéchets de cuisine par repas
        // CO2e évité = 750g (0.75kg) par kg composté à la source (cahier des charges)
        const wastePerMonth = Math.round(foyerValue * 0.15 * 30 * freqValue * 2);
        const co2Saved = Math.round(wastePerMonth * 0.75 * 10) / 10;

        calcWaste.textContent = `${wastePerMonth} kg`;
        calcCo2.textContent = `${co2Saved} kg`;
    }

    foyerSelect.addEventListener('change', calculateImpact);
    freqSelect.addEventListener('change', calculateImpact);
    calculateImpact(); // Initialisation

    // --- 5. BANNIERE PROMO LIVRET ---
    const banner = document.getElementById('promo-banner');
    const closeBanner = document.getElementById('btn-close-banner');

    if (localStorage.getItem('livret_banner_dismissed') === 'true') {
        banner.style.display = 'none';
    }

    closeBanner.addEventListener('click', () => {
        banner.style.display = 'none';
        localStorage.setItem('livret_banner_dismissed', 'true');
    });

    // --- 6. FORMULAIRES DE CONTACT ET DE CANDIDATURE (Simulé) ---
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactSuccess.classList.remove('hidden');
        contactForm.reset();
        setTimeout(() => contactSuccess.classList.add('hidden'), 5000);
    });

    const partnerForm = document.getElementById('partnership-form');
    const partnerSuccess = document.getElementById('part-success');
    partnerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        partnerSuccess.classList.remove('hidden');
        partnerForm.reset();
        setTimeout(() => partnerSuccess.classList.add('hidden'), 5000);
    });

    // --- 7. MENTION LEGALES MODAL ---
    const modal = document.getElementById('legal-modal');
    const modalContent = document.getElementById('modal-text-content');
    const closeModal = document.getElementById('btn-close-modal');
    const linkMentions = document.getElementById('link-mentions');
    const linkCgu = document.getElementById('link-cgu');

    function openModal(htmlText) {
        modalContent.innerHTML = htmlText;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
    }

    function hideModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    }

    closeModal.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    linkMentions.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(`
            <h2>Mentions Légales</h2>
            <br>
            <p><strong>Éditeur du site :</strong><br>
            Le site vitrine Locacompost est édité par CyclOpeA, cabinet de conseil en économie circulaire.</p>
            <p><strong>Hébergement :</strong><br>
            OVS (Oceanic Virtual Servers) - Abidjan, Côte d'Ivoire.</p>
            <p><strong>Propriété intellectuelle :</strong><br>
            Tous les éléments de ce site sont la propriété exclusive de CyclOpeA / Locacompost.</p>
        `);
    });

    linkCgu.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(`
            <h2>Conditions Générales d'Abonnement</h2>
            <br>
            <p><strong>Service :</strong><br>
            Mise à disposition d'un composteur bois de 1m² et visites mensuelles par un guide-composteur.</p>
            <p><strong>Tarif :</strong><br>
            7 500 FCFA / mois payable d'avance via Orange Money ou WAVE.</p>
            <p><strong>Engagement :</strong><br>
            Sans engagement de durée. Résiliation simple par notification à votre guide-composteur.</p>
        `);
    });

    // --- 8. COOKIES LIMITATION (RGPD compliance) ---
    const cookiePopup = document.getElementById('cookie-popup');
    const acceptCookies = document.getElementById('btn-cookie-accept');
    const denyCookies = document.getElementById('btn-cookie-deny');
    const triggerCookieModal = document.getElementById('btn-cookie-trigger');

    if (!localStorage.getItem('cookies_consent')) {
        cookiePopup.classList.add('active');
    }

    acceptCookies.addEventListener('click', () => {
        localStorage.setItem('cookies_consent', 'accepted');
        cookiePopup.classList.remove('active');
    });

    denyCookies.addEventListener('click', () => {
        localStorage.setItem('cookies_consent', 'denied');
        cookiePopup.classList.remove('active');
    });

    triggerCookieModal.addEventListener('click', () => {
        cookiePopup.classList.add('active');
    });

    // --- 9. DYNAMIC BLOG CRUDE SYSTEM (localStorage backed) ---
    const defaultArticles = [
        {
            id: 1,
            title: "5 astuces pour réussir son compost en saison des pluies 🌧️",
            category: "Tutoriels",
            date: "11/06/2026",
            summary: "Comment gérer le surplus d'eau dans votre bac à compost pendant l'hivernage à Abidjan pour éviter les odeurs.",
            content: "La saison des pluies apporte beaucoup d'humidité. Pour garder votre compost sain, augmentez les apports en matières carbonées sèches (feuilles mortes séchées, copeaux de bois) et assurez-vous que le couvercle de votre bac de location Locacompost est bien fermé.",
            image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 2,
            title: "L'importance du tri des déchets de cuisine à la source",
            category: "Écologie",
            date: "08/06/2026",
            summary: "Pourquoi composter ses restes de cuisine permet de réduire de 40% nos poubelles et d'éviter les décharges saturées.",
            content: "À Abidjan, près de la moitié de nos poubelles domestiques sont composées de restes alimentaires riches en eau. Les enfouir en décharge coûte cher et produit du méthane. Le compostage individuel est la solution d'éco-citoyenneté par excellence.",
            image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=400"
        },
        {
            id: 3,
            title: "Formez-vous gratuitement pour devenir Guide-Composteur",
            category: "Événements",
            date: "05/06/2026",
            summary: "Locacompost et CyclOpeA lancent une session de formation pratique ouverte à tous les passionnés d'écologie à Cocody.",
            content: "Devenez l'ambassadeur du zéro déchet dans votre quartier ! Notre formation de guide-composteur aborde la biologie du compostage, la gestion des nuisibles et l'accompagnement pédagogique. Inscription obligatoire via notre formulaire.",
            image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=400"
        }
    ];

    // Initialisation du localStorage avec articles par défaut si vide
    if (!localStorage.getItem('locacompost_blog_posts')) {
        localStorage.setItem('locacompost_blog_posts', JSON.stringify(defaultArticles));
    }

    const postsContainer = document.getElementById('blog-posts-container');
    const adminTableBody = document.getElementById('admin-posts-table-body');
    const adminForm = document.getElementById('blog-admin-form');
    const btnToggleForm = document.getElementById('btn-toggle-admin-form');
    const editIdInput = document.getElementById('post-edit-id');
    const titleInput = document.getElementById('post-title');
    const categoryInput = document.getElementById('post-category');
    const imageInput = document.getElementById('post-image');
    const summaryInput = document.getElementById('post-summary');
    const contentInput = document.getElementById('post-content');
    const btnCancel = document.getElementById('btn-cancel-post');

    function getPosts() {
        return JSON.parse(localStorage.getItem('locacompost_blog_posts'));
    }

    function savePosts(posts) {
        localStorage.setItem('locacompost_blog_posts', JSON.stringify(posts));
    }

    // Rendu public et administration
    function renderBlog() {
        const posts = getPosts();
        
        // 1. Rendu vue publique (grille)
        postsContainer.innerHTML = '';
        posts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card';
            
            // Image fallback si vide
            const imgUrl = post.image || 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400';
            
            card.innerHTML = `
                <div class="blog-img" style="background-image: url('${imgUrl}')" role="img" aria-label="${post.title}"></div>
                <div class="blog-body">
                    <span class="blog-cat">${post.category}</span>
                    <h3>${post.title}</h3>
                    <p class="blog-text">${post.summary}</p>
                    <div class="blog-footer">
                        <span>📅 ${post.date}</span>
                        <a href="#actus" class="read-more" data-id="${post.id}">Lire la suite &rarr;</a>
                    </div>
                </div>
            `;
            postsContainer.appendChild(card);
        });

        // Liaison évènement "Lire la suite"
        document.querySelectorAll('.read-more').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const id = parseInt(link.getAttribute('data-id'));
                const post = getPosts().find(p => p.id === id);
                if (post) {
                    openModal(`
                        <h2>${post.title}</h2>
                        <p style="color:var(--color-orange); font-weight:700; font-size:0.9rem; margin-bottom:12px;">📅 Publié le ${post.date} dans la catégorie ${post.category}</p>
                        <hr style="border:0; border-top:1.5px solid var(--color-border); margin-bottom:16px;">
                        <p>${post.content}</p>
                    `);
                }
            });
        });

        // 2. Rendu tableau d'administration CRUD
        adminTableBody.innerHTML = '';
        posts.forEach(post => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${post.title}</strong></td>
                <td>${post.category}</td>
                <td>${post.date}</td>
                <td>
                    <button class="btn-action-mod" data-id="${post.id}">Modifier</button>
                    <button class="btn-action-del" data-id="${post.id}">Supprimer</button>
                </td>
            `;
            adminTableBody.appendChild(tr);
        });

        // Liaison boutons de modification / suppression
        document.querySelectorAll('.btn-action-mod').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                prepareEdit(id);
            });
        });

        document.querySelectorAll('.btn-action-del').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                if (confirm('Voulez-vous vraiment supprimer cet article du blog ?')) {
                    deletePost(id);
                }
            });
        });
    }

    // Basculer l'affichage du formulaire admin
    btnToggleForm.addEventListener('click', () => {
        adminForm.classList.toggle('hidden');
        resetForm();
        if (!adminForm.classList.contains('hidden')) {
            btnToggleForm.textContent = 'Fermer le formulaire';
        } else {
            btnToggleForm.textContent = 'Créer un nouvel article';
        }
    });

    btnCancel.addEventListener('click', () => {
        adminForm.classList.add('hidden');
        btnToggleForm.textContent = 'Créer un nouvel article';
        resetForm();
    });

    function resetForm() {
        editIdInput.value = '';
        titleInput.value = '';
        categoryInput.value = 'Tutoriels';
        imageInput.value = '';
        summaryInput.value = '';
        contentInput.value = '';
        document.getElementById('btn-save-post').textContent = 'Enregistrer l\'article';
    }

    // Préparer la modification
    function prepareEdit(id) {
        const posts = getPosts();
        const post = posts.find(p => p.id === id);
        if (post) {
            editIdInput.value = post.id;
            titleInput.value = post.title;
            categoryInput.value = post.category;
            imageInput.value = post.image || '';
            summaryInput.value = post.summary;
            contentInput.value = post.content;
            
            adminForm.classList.remove('hidden');
            btnToggleForm.textContent = 'Fermer le formulaire';
            document.getElementById('btn-save-post').textContent = 'Enregistrer les modifications';
            window.location.hash = '#actus';
        }
    }

    // Supprimer un article
    function deletePost(id) {
        const posts = getPosts();
        const updatedPosts = posts.filter(p => p.id !== id);
        savePosts(updatedPosts);
        renderBlog();
    }

    // Soumission du formulaire CRUD (Create / Update)
    adminForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const posts = getPosts();
        const editId = editIdInput.value;

        const postData = {
            title: titleInput.value.trim(),
            category: categoryInput.value,
            summary: summaryInput.value.trim(),
            content: contentInput.value.trim(),
            image: imageInput.value.trim(),
            date: new Date().toLocaleDateString('fr-FR')
        };

        if (editId) {
            // Modification (Update)
            const id = parseInt(editId);
            const index = posts.findIndex(p => p.id === id);
            if (index !== -1) {
                postData.id = id;
                postData.date = posts[index].date; // Préserver la date de création originale
                posts[index] = postData;
            }
        } else {
            // Création (Create)
            const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1;
            postData.id = newId;
            posts.push(postData);
        }

        savePosts(posts);
        renderBlog();
        resetForm();
        adminForm.classList.add('hidden');
        btnToggleForm.textContent = 'Créer un nouvel article';
    });

    // Initialisation du Blog
    renderBlog();

});
