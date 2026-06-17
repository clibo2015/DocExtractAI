from extraction.layout import LayoutAnalyzer
from extraction.parser import DocumentParser

def test_extraction():
    # Mock OCR results for a typical invoice
    mock_ocr = [
        {'text': 'ACME CORP', 'bbox': [[10, 10], [100, 10], [100, 30], [10, 30]], 'conf': 0.99},
        {'text': '123 Business Rd, City', 'bbox': [[10, 35], [150, 35], [150, 50], [10, 50]], 'conf': 0.95},
        {'text': 'INVOICE', 'bbox': [[400, 10], [500, 10], [500, 40], [400, 40]], 'conf': 0.99},
        {'text': 'Invoice #:', 'bbox': [[400, 50], [460, 50], [460, 65], [400, 65]], 'conf': 0.98},
        {'text': 'INV-2023-001', 'bbox': [[470, 50], [550, 50], [550, 65], [470, 65]], 'conf': 0.99},
        {'text': 'Date:', 'bbox': [[400, 70], [440, 70], [440, 85], [400, 85]], 'conf': 0.98},
        {'text': 'June 15, 2026', 'bbox': [[450, 70], [530, 70], [530, 85], [450, 85]], 'conf': 0.99},
        {'text': 'Item', 'bbox': [[10, 150], [50, 150], [50, 165], [10, 165]], 'conf': 0.98},
        {'text': 'Description', 'bbox': [[60, 150], [150, 150], [150, 165], [60, 165]], 'conf': 0.98},
        {'text': 'Amount', 'bbox': [[450, 150], [500, 150], [500, 165], [450, 165]], 'conf': 0.98},
        {'text': 'Consulting Services', 'bbox': [[60, 180], [200, 180], [200, 195], [60, 195]], 'conf': 0.97},
        {'text': '1,000.00', 'bbox': [[450, 180], [520, 180], [520, 195], [450, 195]], 'conf': 0.99},
        {'text': 'Tax (5%)', 'bbox': [[350, 220], [400, 220], [400, 235], [350, 235]], 'conf': 0.98},
        {'text': '50.00', 'bbox': [[450, 220], [520, 220], [520, 235], [450, 235]], 'conf': 0.99},
        {'text': 'Total Amount:', 'bbox': [[350, 250], [440, 250], [440, 270], [350, 270]], 'conf': 0.98},
        {'text': '1,050.00', 'bbox': [[450, 250], [530, 250], [530, 270], [450, 270]], 'conf': 0.99},
    ]

    layout_analyzer = LayoutAnalyzer()
    parser = DocumentParser()

    lines = layout_analyzer.group_by_lines(mock_ocr)
    result = parser.parse(lines)

    print("Extracted Data:")
    import json
    print(json.dumps(result, indent=2))

    # Assertions
    assert result['vendor'] == 'ACME CORP'
    assert result['invoice_number'] == 'INV-2023-001'
    assert result['date'] == 'June 15, 2026'
    assert result['total_amount'] == 1050.0
    assert result['tax_amount'] == 50.0
    print("\nTests passed!")

if __name__ == "__main__":
    test_extraction()
