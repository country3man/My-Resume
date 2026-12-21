const downloadBtn = document.getElementById('downloadPdfBtn');
const cvContent = document.getElementById('cv-content');
const btnText = downloadBtn.querySelector('span');

downloadBtn.addEventListener('click', async function () {
  if (typeof html2pdf === 'undefined') {
    window.print();
    return;
  }

  downloadBtn.disabled = true;
  btnText.textContent = 'Generating PDF...';
  cvContent.classList.add('exporting');

  const options = {
    margin: 0,
    filename: 'Ais_Kolip_Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['css', 'legacy'] }
  };

  try {
    await html2pdf().set(options).from(cvContent).save();
  } catch (err) {
    window.print();
  } finally {
    cvContent.classList.remove('exporting');
    downloadBtn.disabled = false;
    btnText.textContent = 'Download as PDF';
  }
});
