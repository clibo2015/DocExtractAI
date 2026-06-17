from .ocr import OCRService
from .layout import LayoutAnalyzer
from .parser import DocumentParser

class ExtractionEngine:
    def __init__(self):
        self.ocr_service = OCRService()
        self.layout_analyzer = LayoutAnalyzer()
        self.parser = DocumentParser()

    def process_document(self, image_path):
        """
        Full pipeline from image to structured JSON.
        """
        # 1. OCR
        ocr_results = self.ocr_service.extract_text(image_path)
        
        # 2. Layout Analysis
        lines = self.layout_analyzer.group_by_lines(ocr_results)
        
        # 3. Parsing
        extracted_data = self.parser.parse(lines)
        
        # Add full text for reference or search
        extracted_data['full_text'] = self.layout_analyzer.get_full_text(lines)
        
        return extracted_data

if __name__ == "__main__":
    import sys
    import json
    if len(sys.argv) > 1:
        engine = ExtractionEngine()
        result = engine.process_document(sys.argv[1])
        print(json.dumps(result, indent=2))
