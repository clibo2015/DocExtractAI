class LayoutAnalyzer:
    def __init__(self, line_threshold=10):
        self.line_threshold = line_threshold

    def group_by_lines(self, ocr_results):
        """
        Groups OCR fragments into lines based on their y-coordinates.
        ocr_results: [{'text': str, 'bbox': list, 'conf': float}]
        """
        if not ocr_results:
            return []

        # Sort by top-y coordinate
        sorted_results = sorted(ocr_results, key=lambda x: x['bbox'][0][1])
        
        lines = []
        if not sorted_results:
            return lines

        current_line = [sorted_results[0]]
        for i in range(1, len(sorted_results)):
            prev_item = current_line[-1]
            curr_item = sorted_results[i]
            
            # If the y-difference is small, consider it same line
            # Using center y-difference might be better
            prev_y_center = (prev_item['bbox'][0][1] + prev_item['bbox'][2][1]) / 2
            curr_y_center = (curr_item['bbox'][0][1] + curr_item['bbox'][2][1]) / 2
            
            if abs(curr_y_center - prev_y_center) < self.line_threshold:
                current_line.append(curr_item)
            else:
                # Sort current line by x-coordinate before adding
                lines.append(sorted(current_line, key=lambda x: x['bbox'][0][0]))
                current_line = [curr_item]
        
        if current_line:
            lines.append(sorted(current_line, key=lambda x: x['bbox'][0][0]))
            
        return lines

    def get_full_text(self, lines):
        """Returns a single string of all text."""
        text_lines = []
        for line in lines:
            text_lines.append(" ".join([item['text'] for item in line]))
        return "\n".join(text_lines)
