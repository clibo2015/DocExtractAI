class OCRService:
    def __init__(self, languages=['en']):
        try:
            import easyocr
            self.reader = easyocr.Reader(languages)
            self.available = True
        except ImportError:
            print("Warning: easyocr not installed. OCR service unavailable.")
            self.reader = None
            self.available = False

    def extract_text(self, image_path):
        """
        Extracts text from an image with bounding boxes.
        Returns a list of dictionaries: [{'text': str, 'bbox': list, 'conf': float}]
        """
        if not self.available or self.reader is None:
            # Return mock data when easyocr is not installed
            return self._mock_extract()
        results = self.reader.readtext(image_path)
        extracted = []
        for (bbox, text, conf) in results:
            # bbox is [[x1, y1], [x2, y2], [x3, y3], [x4, y4]]
            extracted.append({
                'text': text,
                'bbox': bbox,
                'conf': conf
            })
        return extracted
    
    def _mock_extract(self):
        """Return mock OCR data for testing when easyocr isn't available."""
        return []

if __name__ == "__main__":
    # Quick test if needed
    pass
