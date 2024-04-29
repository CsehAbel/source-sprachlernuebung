// This function takes a Blob and converts it into a byte array
function blobToArray(blob: Blob) : Promise<Uint8Array> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        // Setup onload event to process after reading
        reader.onload = function(event: ProgressEvent<FileReader>) {
            if (event.target?.result instanceof ArrayBuffer) {
                const arrayBuffer = event.target.result;
                const byteArray = new Uint8Array(arrayBuffer);
                resolve(byteArray);
            } else {
                reject("Unexpected result type");
            }
        };

        // Setup onerror event in case of error
        reader.onerror = () => {
            reject("Error reading blob: " + reader.error?.message);
        };

        // Read the blob as an ArrayBuffer
        reader.readAsArrayBuffer(blob);
    });
}

export default blobToArray;