window.downloadQuotationPdf = async function (element, options) {
    if (typeof window.html2pdf !== 'function') {
        throw new Error('The PDF library did not load.');
    }

    const blob = await window.html2pdf()
        .set(options)
        .from(element)
        .outputPdf('blob');

    if (!(blob instanceof Blob) || blob.type !== 'application/pdf' || blob.size === 0) {
        throw new Error('PDF generation returned an invalid file.');
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = options.filename;
    link.style.position = 'fixed';
    link.style.left = '-10000px';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
};
