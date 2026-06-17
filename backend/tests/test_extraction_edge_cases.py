from extraction.layout import LayoutAnalyzer
from extraction.parser import DocumentParser
import json

def test_extraction_edge_cases():
    layout_analyzer = LayoutAnalyzer()
    parser = DocumentParser()

    # Case 1: Vendor line contains "INVOICE"
    # Result should be "ACME CORP"
    mock_ocr_1 = [
        {'text': 'ACME CORP INVOICE', 'bbox': [[10, 10], [200, 10], [200, 30], [10, 30]], 'conf': 0.99},
        {'text': '123 Business Rd', 'bbox': [[10, 35], [150, 35], [150, 50], [10, 50]], 'conf': 0.95},
    ]
    lines_1 = layout_analyzer.group_by_lines(mock_ocr_1)
    result_1 = parser.parse(lines_1)
    print(f"Case 1 (Vendor with INVOICE): {result_1['vendor']}")
    assert result_1['vendor'] == 'ACME CORP'

    # Case 2: Vendor line starts with "INVOICE FROM"
    mock_ocr_2 = [
        {'text': 'INVOICE FROM ACME CORP', 'bbox': [[10, 10], [300, 10], [300, 30], [10, 30]], 'conf': 0.99},
    ]
    lines_2 = layout_analyzer.group_by_lines(mock_ocr_2)
    result_2 = parser.parse(lines_2)
    print(f"Case 2 (INVOICE FROM): {result_2['vendor']}")
    assert result_2['vendor'] == 'ACME CORP'

    # Case 3: Invoice number on next line
    mock_ocr_3 = [
        {'text': 'Invoice Number', 'bbox': [[10, 10], [100, 10], [100, 20], [10, 20]], 'conf': 0.99},
        {'text': 'ABC-123-XYZ', 'bbox': [[10, 25], [100, 25], [100, 35], [10, 35]], 'conf': 0.99},
    ]
    lines_3 = layout_analyzer.group_by_lines(mock_ocr_3)
    result_3 = parser.parse(lines_3)
    print(f"Case 3 (Invoice on next line): {result_3['invoice_number']}")
    assert result_3['invoice_number'] == 'ABC-123-XYZ'

    # Case 4: Total vs Tax confusion
    # Large Tax amount that might be confused with Total if not careful
    mock_ocr_4 = [
        {'text': 'Subtotal: 1000.00', 'bbox': [[10, 10], [200, 10], [200, 20], [10, 20]], 'conf': 0.99},
        {'text': 'Tax: 150.00', 'bbox': [[10, 30], [200, 30], [200, 40], [10, 40]], 'conf': 0.99},
        {'text': 'Total: 1150.00', 'bbox': [[10, 50], [200, 50], [200, 60], [10, 60]], 'conf': 0.99},
    ]
    lines_4 = layout_analyzer.group_by_lines(mock_ocr_4)
    result_4 = parser.parse(lines_4)
    print(f"Case 4 (Total vs Tax): Total={result_4['total_amount']}, Tax={result_4['tax_amount']}")
    assert result_4['total_amount'] == 1150.0
    assert result_4['tax_amount'] == 150.0

    print("\nEdge case tests passed!")

if __name__ == "__main__":
    test_extraction_edge_cases()
