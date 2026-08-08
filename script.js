// =========================================
// NAVEGAÇÃO ENTRE SEÇÕES
// =========================================
function showSection(sectionId) {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => sec.classList.remove('active-section'));
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active-section');
    }
}

// =========================================
// AÇÃO DE ASSINAR O CONTRATO E REINÍCIO DINÂMICO
// =========================================
function assinarContrato() {
    const botoes = document.getElementById('botoes-contrato');
    if (botoes) botoes.style.visibility = 'hidden';
    
    const caneta = document.getElementById('caneta-animada');
    if (caneta) caneta.classList.add('animando');
    
    const assinatura = document.getElementById('assinatura-final');
    if (assinatura) assinatura.classList.add('revelada');

    // REINICIA O CONTRATO AUTOMATICAMENTE APÓS 20 SEGUNDOS
    setTimeout(() => {
        resetarContrato();
    }, 20000);
}

function recusarContrato() {
    const modalErro = document.getElementById('erro-atacadao');
    if (modalErro) {
        modalErro.classList.remove('hide');
        modalErro.style.display = 'flex';
    }
}

function fecharErro() {
    const modalErro = document.getElementById('erro-atacadao');
    if (modalErro) {
        modalErro.classList.add('hide');
        modalErro.style.display = 'none';
    }
}

function resetarContrato() {
    const assinatura = document.getElementById('assinatura-final');
    if (assinatura) assinatura.classList.remove('revelada');

    const caneta = document.getElementById('caneta-animada');
    if (caneta) caneta.classList.remove('animando');

    const botoes = document.getElementById('botoes-contrato');
    if (botoes) botoes.style.visibility = 'visible';
}

// =========================================
// MODAL DOS JOGADORES (HOMENAGENS)
// =========================================
function abrirModalJogador(arg1, arg2) {
    const modal = document.getElementById('modal-jogador');
    const nomeEl = document.getElementById('modal-nome-jogador');
    const descEl = document.getElementById('modal-desc-jogador');
    
    let nome = "";
    let desc = "";

    if (arg2) {
        nome = arg1;
        desc = arg2;
    } else {
        desc = arg1;
        if (window.event && window.event.currentTarget) {
            const span = window.event.currentTarget.querySelector('span');
            if (span) nome = span.innerText;
        }
    }

    if (nomeEl) nomeEl.innerText = nome || "Craque da Família";
    if (descEl) descEl.innerText = desc;

    if (modal) {
        modal.classList.remove('hide');
        modal.style.display = 'flex';
    }
}

function fecharModal() {
    const modal = document.getElementById('modal-jogador');
    if (modal) {
        modal.classList.add('hide');
        modal.style.display = 'none';
    }
}

// =========================================
// ROTAÇÃO DOS CARROSSEIS
// =========================================
let heroSlideIndex = 0;
function autoRotateHeroCarousel() {
    const slide = document.getElementById('carouselSlide');
    if (!slide) return;
    const totalSlides = slide.children.length;
    if (totalSlides === 0) return;
    
    heroSlideIndex = (heroSlideIndex + 1) % totalSlides;
    slide.style.transform = `translateX(-${heroSlideIndex * 100}%)`;
}
setInterval(autoRotateHeroCarousel, 4000);

let modalSlideIndex = 0;
function autoRotateModalCarousel() {
    const slide = document.getElementById('modalSlide');
    if (!slide) return;
    const totalSlides = slide.children.length;
    if (totalSlides === 0) return;
    
    modalSlideIndex = (modalSlideIndex + 1) % totalSlides;
    slide.style.transform = `translateX(-${modalSlideIndex * 100}%)`;
}
setInterval(autoRotateModalCarousel, 5000);