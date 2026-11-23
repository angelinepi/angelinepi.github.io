pdfjsLib.GlobalWorkerOptions.workerSrc =
    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

document.querySelectorAll('canvas[data-pdf-url]').forEach(canvas => {
    const url = canvas.dataset.pdfUrl;

    renderFirstPage(canvas, url).catch(error => {
        console.error(`Erreur lors du chargement de ${url} :`, error);
    });
});

async function renderFirstPage(canvas, url) {
    const pdf = await pdfjsLib.getDocument(url).promise;
    const page = await pdf.getPage(1);
    const scale = 1.5;
    const viewport = page.getViewport({ scale: scale });
    const context = canvas.getContext('2d');

    canvas.height = viewport.height;
    canvas.width = viewport.width;

    await page.render({
        canvasContext: context,
        viewport: viewport
    }).promise;
}