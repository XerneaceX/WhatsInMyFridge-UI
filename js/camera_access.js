const server_config = {
    url: "http://localhost:3900"
}

let lastResult, countResults = 0;

let html5QrcodeScanner = new Html5QrcodeScanner(
    "qr-reader", {fps: 10, qrbox: 250});

function onScanSuccess(decodedText, decodedResult) {
    if (decodedText !== lastResult) {
        ++countResults;
        lastResult = decodedText;
        console.log(`Scan result = ${decodedText}`, decodedResult);

        // Optional: To close the QR code scannign after the result is found
        //html5QrcodeScanner.clear();
        getIngredientFromBarcode(decodedResult).then((result) => {
                setIngredients(result);
                console.log(result)
                displayIngredients();
            }
        ).catch(e => {
            console.error(e);
        });
    }
}

// Optional callback for error, can be ignored.
function onScanError(qrCodeError) {
    // This callback would be called in case of qr code scan error or setup error.
    // You can avoid this callback completely, as it can be very verbose in nature.
}

html5QrcodeScanner.render(onScanSuccess, onScanError);