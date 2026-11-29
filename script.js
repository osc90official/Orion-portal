// ════════════════════════════════════════
// Custom Nav Links — Add yours here!
// ════════════════════════════════════════
const NAV_LINKS = [
  // { label: 'GitHub', url: 'https://github.com/osc90official' },
  // { label: 'Discord', url: 'https://discord.gg/xxx' },
  // { label: 'YouTube', url: 'https://youtube.com/@xxx' },
];

// EmailJS Configuration
// ════════════════════════════════════════

const EMAILJS_PUBLIC_KEY = '6Bb4zay7eqK3ZtlCL';
const EMAILJS_SERVICE_ID = 'service_q2e43zd';
const EMAILJS_TEMPLATE_ID = 'template_mjbuy8n';

emailjs.init(EMAILJS_PUBLIC_KEY);


// ════════════════════════════════════════
// Modal Functions
// ════════════════════════════════════════

function openModal() {
    document.getElementById('modalOverlay').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
}

function closeOnOverlay(event) {
    if (event.target.id === 'modalOverlay') {
        closeModal();
    }
}


// ════════════════════════════════════════
// Toast Notification
// ════════════════════════════════════════

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');

    if (!toast) return;

    toast.textContent = message;
    toast.className = 'toast ' + type;
    toast.style.display = 'block';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 3500);
}


// ════════════════════════════════════════
// Send Request
// ════════════════════════════════════════

async function sendRequest(event) {
    if (event) event.preventDefault();

    const name = document.getElementById('user_name').value.trim();
    const email = document.getElementById('user_email').value.trim();
    const idea = document.getElementById('app_idea').value.trim();

    const submitBtn = document.getElementById('submitBtn');

    if (!name || !email || !idea) {
        showToast('Please fill in all fields.', 'error');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            user_name: name,
            user_email: email,
            app_idea: idea,
            to_email: 'osc.official90@gmail.com'
        });

        showToast('Your request has been sent successfully!', 'success');

        document.getElementById('requestForm').reset();
        closeModal();

    } catch (error) {
        console.error('EmailJS Error:', error);
        showToast('Failed to send request. Please try again.', 'error');

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Request';
    }
}


// ════════════════════════════════════════
// Form Event
// ════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('requestForm');
    if (form) {
        form.addEventListener('submit', sendRequest);
    }

    // Render nav links
    const navLinksContainer = document.getElementById('nav-links');
    if (navLinksContainer) {
        NAV_LINKS.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.textContent = link.label;
            a.target = '_blank';
            a.rel = 'noopener';
            a.className = 'nav-link';
            navLinksContainer.appendChild(a);
        });
    }
});
