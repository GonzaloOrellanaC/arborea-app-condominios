import { BarcodeScanner, BarcodeFormat } from '@capacitor-mlkit/barcode-scanning';
import { Capacitor } from '@capacitor/core';

export const startQRScan = async (): Promise<string | null> => {
  if (Capacitor.getPlatform() === 'web') {
    console.warn('Barcode scanning is not available on web.');
    return null;
  }

  try {
    // 1. Check/Request permissions
    const status = await BarcodeScanner.checkPermissions();
    if (status.camera !== 'granted') {
      const request = await BarcodeScanner.requestPermissions();
      if (request.camera !== 'granted') {
        throw new Error('Camera permission not granted');
      }
    }

    // 2. Install Google Barcode Scanner (Android only requirement for MLKit)
    if (Capacitor.getPlatform() === 'android') {
      try {
        await BarcodeScanner.installGoogleBarcodeScannerModule();
      } catch (e: any) {
        // Ignore "already installed" error
        if (!e.message?.includes('already installed')) {
          console.warn('Google Barcode Scanner Module info:', e.message);
        }
      }
    }

    // 3. Prepare the UI (make body transparent)
    document.body.classList.add('barcode-scanner-active');

    // 4. Start scanning
    // Note: We use scan() for a simple one-off scan.
    // In some versions of MLKit, the camera is behind the webview.
    const { barcodes } = await BarcodeScanner.scan({
      formats: [BarcodeFormat.QrCode]
    });

    // 5. Cleanup UI
    document.body.classList.remove('barcode-scanner-active');

    if (barcodes.length > 0) {
      return barcodes[0].displayValue;
    }
    return null;

  } catch (error) {
    document.body.classList.remove('barcode-scanner-active');
    console.error('QR Scan Error:', error);
    throw error;
  }
};
