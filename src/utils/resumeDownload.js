export function downloadResumePdf() {
  const anchor = document.createElement('a');
  anchor.href = './Ankit_Bharti_Resume.pdf';
  anchor.download = 'Ankit_Bharti_Resume.pdf';
  anchor.style.display = 'none';
  anchor.rel = 'noopener';

  document.body.appendChild(anchor);
  anchor.click();

  window.setTimeout(() => {
    if (anchor.parentNode) {
      anchor.parentNode.removeChild(anchor);
    }
  }, 1000);
}